import { Inventory, Product } from '../models';

export function listInventory() {
  return Inventory.findAll({ include: [{ model: Product }] });
}

export async function recount(productId: number, quantity: number) {
  await Inventory.update({ quantity_on_hand: quantity }, { where: { product_id: productId } });
  return Inventory.findOne({ where: { product_id: productId } });
}


