import type { NextFunction, Request, Response } from "express";
import type { AuthService } from "../services/auth.service.js";
import { AppError } from "../middleware/error.middleware.js";

export class AuthController {
  constructor(private authService: AuthService) {}

  async login(req: Request, res: Response, next: NextFunction) {
    console.log(req.body);
    const { password } = req.body;
    if (!password) return res.status(400).json({ error: "Password Required!" });
    try {
      const valid = await this.authService.login(password);
      console.log(valid);
      if (!valid) throw new AppError("Invalid password", 401);
      res.cookie("session", process.env.SESSION_TOKEN!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
      });
      res.status(200).json({ message: "logged in" });
    } catch (err) {
      next(err);
    }
  }
  async logout(req: Request, res: Response) {
    res.clearCookie("session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    res.sendStatus(200);
  }
  async session(req: Request, res: Response) {
    const sessionCookie = req.cookies?.session;
    if (sessionCookie === process.env.SESSION_TOKEN) {
      return res.sendStatus(200);
    }
    return res.sendStatus(401);
  }
}
