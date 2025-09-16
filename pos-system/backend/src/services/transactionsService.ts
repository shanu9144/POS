import { sequelize } from '../config/db';
import { Inventory, Product, Transaction as Tx, TransactionItem } from '../models';
import { v4 as uuidv4 } from 'uuid';
import { logAudit } from './auditService';

type CheckoutItem = { product_id: number; qty: number; unit_price?: number };

export async function getTransaction(id: number) {
  return Tx.findByPk(id, { include: [{ model: TransactionItem }] });
}

export async function checkout(cashierId: number, items: CheckoutItem[], payment_method: string) {
  return await sequelize.transaction(async (t) => {
    let total = 0;
    // lock inventory rows to avoid oversell
    for (const it of items) {
      const product = await Product.findByPk(it.product_id, { transaction: t });
      if (!product) throw new Error('Product not found');
      const inv: any = await Inventory.findOne({ where: { product_id: it.product_id }, transaction: t, lock: t.LOCK.UPDATE });
      if (!inv) throw new Error('Inventory not found');
      if (inv.quantity_on_hand < it.qty) throw new Error('Insufficient stock');
      const price = it.unit_price ?? Number((product as any).price);
      total += price * it.qty;
      inv.quantity_on_hand = inv.quantity_on_hand - it.qty;
      await inv.save({ transaction: t });
    }
    const tx = await Tx.create({ cashier_id: cashierId, transaction_uuid: uuidv4(), total_amount: total.toFixed(2), tax_amount: (total*0.05).toFixed(2), payment_method, status: 'paid' }, { transaction: t });
    for (const it of items) {
      const product = await Product.findByPk(it.product_id, { transaction: t });
      const price = it.unit_price ?? Number((product as any).price);
      await TransactionItem.create({ transaction_id: (tx as any).id, product_id: it.product_id, batch_id: null, qty: it.qty, unit_price: price, discount: 0 }, { transaction: t });
    }
    return tx;
  });
}

export async function refund(transactionId: number, actorId?: number) {
  return await sequelize.transaction(async (t) => {
    const tx: any = await Tx.findByPk(transactionId, { include: [{ model: TransactionItem }], transaction: t, lock: t.LOCK.UPDATE });
    if (!tx) throw new Error('Transaction not found');
    if (tx.status === 'refunded') return tx;
    for (const it of tx.TransactionItems) {
      const inv: any = await Inventory.findOne({ where: { product_id: it.product_id }, transaction: t, lock: t.LOCK.UPDATE });
      inv.quantity_on_hand = inv.quantity_on_hand + Number(it.qty);
      await inv.save({ transaction: t });
    }
    tx.status = 'refunded';
    await tx.save({ transaction: t });
    if (actorId) await logAudit(actorId, 'transaction.refund', { transactionId });
    return tx;
  });
}


