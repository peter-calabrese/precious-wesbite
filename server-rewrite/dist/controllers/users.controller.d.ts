import type { NextFunction, Request, Response } from "express";
import type { UserService } from "../services/user.service.js";
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    helloWorld(_: Request, res: Response, __: NextFunction): void;
}
//# sourceMappingURL=users.controller.d.ts.map