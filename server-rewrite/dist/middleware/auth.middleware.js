import { AppError } from './error.middleware.js';
export const authMiddleware = (req, _, next) => {
    const sessionToken = req.cookies['session'];
    if (!sessionToken) {
        return next(new AppError('Not authenticated', 401));
    }
    if (sessionToken !== process.env.SESSION_TOKEN) {
        return next(new AppError('Invalid session', 401));
    }
    next();
};
//# sourceMappingURL=auth.middleware.js.map