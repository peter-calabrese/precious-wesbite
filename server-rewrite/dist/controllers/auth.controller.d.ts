import type { NextFunction, Request, Response } from "express";
import type { AuthService } from "../services/auth.service.js";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=auth.controller.d.ts.map