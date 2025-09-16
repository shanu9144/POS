import { Router } from 'express';
import { requireAuth, requireRole } from '../middlewares/auth';
import * as ctrl from '../controllers/inventoryController';

const router = Router();
router.get('/', requireAuth, requireRole('admin', 'manager'), ctrl.list);
router.post('/recount', requireAuth, requireRole('admin', 'manager'), ctrl.doRecount);

export default router;


