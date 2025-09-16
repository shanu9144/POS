import { Router } from 'express';
import { requireAuth, requireRole } from '../middlewares/auth';
import * as ctrl from '../controllers/transactionsController';

const router = Router();
router.post('/', requireAuth, requireRole('admin', 'manager', 'cashier'), ctrl.create);
router.get('/:id', requireAuth, ctrl.getById);
router.post('/:id/refund', requireAuth, requireRole('admin', 'manager'), ctrl.doRefund);

export default router;


