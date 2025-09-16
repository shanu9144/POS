import { Request, Response } from 'express';
import * as svc from '../services/productService';

export async function list(req: Request, res: Response) {
  const q = (req.query.q as string) || undefined;
  const rows = await svc.listProducts(q);
  res.json(rows);
}

export async function create(req: Request, res: Response) {
  const row = await svc.createProduct(req.body);
  res.status(201).json(row);
}

export async function update(req: Request, res: Response) {
  const id = Number(req.params.id);
  const user = (req as any).user;
  const row = await svc.updateProduct(id, req.body, user?.id);
  res.json(row);
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);
  await svc.deleteProduct(id);
  res.status(204).send();
}


