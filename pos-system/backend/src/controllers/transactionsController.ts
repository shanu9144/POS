import { Request, Response } from 'express';
import * as svc from '../services/transactionsService';

export async function create(req: Request, res: Response) {
  const user = (req as any).user;
  const { items, payment_method } = req.body || {};
  try {
    const tx = await svc.checkout(user.id, items || [], payment_method || 'cash');
    res.status(201).json(tx);
  } catch (e: any) {
    res.status(400).json({ error: { message: e.message } });
  }
}

export async function getById(req: Request, res: Response) {
  const id = Number(req.params.id);
  const tx = await svc.getTransaction(id);
  if (!tx) return res.status(404).json({ error: { message: 'Not found' } });
  res.json(tx);
}

export async function doRefund(req: Request, res: Response) {
  const id = Number(req.params.id);
  try {
    const user = (req as any).user;
    const tx = await svc.refund(id, user?.id);
    res.json(tx);
  } catch (e: any) {
    res.status(400).json({ error: { message: e.message } });
  }
}


