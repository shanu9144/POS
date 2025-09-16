import { Router } from 'express';
import auth from './auth';
import products from './products';
import inventory from './inventory';
import transactions from './transactions';
import docs from './docs';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ message: 'POS API v1' });
});

router.use('/auth', auth);
router.use('/products', products);
router.use('/inventory', inventory);
router.use('/transactions', transactions);
router.use('/docs', docs);

export default router;


