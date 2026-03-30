import { Router } from 'express'
import authRoutes from './auth.routes.js'
import imagesRoutes from './images.routes.js'
const router: Router = Router()

router.use('/auth', authRoutes)
router.use("/images", imagesRoutes);
export default router