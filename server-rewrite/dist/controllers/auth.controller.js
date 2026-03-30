import { AppError } from "../middleware/error.middleware.js";
export class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async login(req, res, next) {
        const { password } = req.body;
        if (!password)
            return res.status(400).json({ error: "Password Required!" });
        try {
            const valid = await this.authService.login(password);
            console.log(valid);
            if (!valid)
                throw new AppError("Invalid password", 401);
            res.cookie("session", process.env.SESSION_TOKEN, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 1000 * 60 * 60 * 24 * 7,
            });
            res.status(200).json({ message: "logged in" });
        }
        catch (err) {
            next(err);
        }
    }
}
//# sourceMappingURL=auth.controller.js.map