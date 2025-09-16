import { Op, Transaction as SequelizeTx } from 'sequelize';
import { Product, Inventory, ProductBatch } from '../models';
import { logAudit } from './auditService';

export async function listProducts(q?: string) {
  const where = q ? { [Op.or]: [{ name: { [Op.like]: `%${q}%` } }, { sku: { [Op.like]: `%${q}%` } }, { barcode: { [Op.like]: `%${q}%` } }] } : {};
  return Product.findAll({ where, limit: 100, order: [['id', 'DESC']] });
}

export async function createProduct(payload: any) {
  const p = await Product.create(payload);
  await Inventory.create({ product_id: (p as any).id, quantity_on_hand: 0, reserved_quantity: 0, reorder_level: 0 });
  return p;
}

export async function updateProduct(id: number, payload: any, actorId?: number) {
  const before = await Product.findByPk(id);
  await Product.update(payload, { where: { id } });
  const after = await Product.findByPk(id);
  if (actorId && before && after && (before as any).price !== (after as any).price) {
    await logAudit(actorId, 'product.price_change', { id, from: (before as any).price, to: (after as any).price });
  }
  return after;
}

export async function deleteProduct(id: number) {
  await Product.destroy({ where: { id } });
}

export async function getProductBatches(productId: number) {
  return ProductBatch.findAll({ where: { product_id: productId } });
}


