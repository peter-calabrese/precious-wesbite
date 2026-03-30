import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { AuthService } from '../services/auth.service.js';
const router = Router();
const authService = new AuthService();
const authController = new AuthController(authService);
router.post('/login', (req, res, next) => authController.login(req, res, next));
router.post("/logout", (req, res) => authController.logout(req, res));
router.get("/session", (req, res) => authController.session(req, res));
export default router;
//# sourceMappingURL=auth.routes.js.map