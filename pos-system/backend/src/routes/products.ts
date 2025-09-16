import { Router } from 'express';
import { requireAuth, requireRole } from '../middlewares/auth';
import * as ctrl from '../controllers/productController';

const router = Router();

router.get('/', requireAuth, ctrl.list);
router.get('/search', requireAuth, ctrl.list);
router.post('/', requireAuth, requireRole('admin', 'manager'), ctrl.create);
router.put('/:id', requireAuth, requireRole('admin', 'manager'), ctrl.update);
router.delete('/:id', requireAuth, requireRole('admin'), ctrl.remove);

export default router;


