import type { Request, Response, NextFunction } from 'express';
export declare class AppError extends Error {
    message: string;
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode?: number, isOperational?: boolean);
}
export declare const errorMiddleware: (err: Error | AppError, req: Request, res: Response, _: NextFunction) => void;
//# sourceMappingURL=error.middleware.d.ts.map