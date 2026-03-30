import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { ImagesController } from "../controllers/images.controller.js";
import { ImageService } from "../services/images.service.js";
const router = Router();
const imageService = new ImageService();
const imagesController = new ImagesController(imageService);
router.get('/', authMiddleware, (req, res) => imagesController.getImageData(req, res));
router.get("/presigned-url/:id", authMiddleware, (req, res) => imagesController.getUrl(req, res));
export default router;
//# sourceMappingURL=images.routes.js.map