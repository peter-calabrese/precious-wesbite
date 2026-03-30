import { Router } from "express";
import { UserService } from "../services/user.service.js";
import { UserController } from "../controllers/users.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
const router = Router();
const userService = new UserService();
const userController = new UserController(userService);
router.get('/', authMiddleware, (req, res, next) => userController.helloWorld(req, res, next));
export default router;
//# sourceMappingURL=users.routes.js.map