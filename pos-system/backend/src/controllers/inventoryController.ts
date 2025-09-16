import { Request, Response } from 'express';
import * as svc from '../services/inventoryService';

export async function list(_req: Request, res: Response) {
  const rows = await svc.listInventory();
  res.json(rows);
}

export async function doRecount(req: Request, res: Response) {
  const { productId, quantity } = req.body || {};
  const row = await svc.recount(Number(productId), Number(quantity));
  res.json(row);
}


