import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './users.routes.js';
const router = Router();
router.use('/auth', authRoutes);
router.use('/hello', userRoutes);
export default router;
//# sourceMappingURL=index.js.map