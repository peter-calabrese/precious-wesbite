// Custom error class to attach a status code to errors
export class AppError extends Error {
    message;
    statusCode;
    isOperational;
    constructor(message, statusCode = 500, isOperational = true) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}
// Error middleware — must have exactly 4 params
export const errorMiddleware = (err, req, res, _) => {
    // Default to 500 if no status code
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const isOperational = err instanceof AppError ? err.isOperational : false;
    // Log the error
    console.error({
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
        statusCode,
        path: req.path,
        method: req.method,
    });
    // Send response
    res.status(statusCode).json({
        success: false,
        message: isOperational ? err.message : 'Something went wrong',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
};
//# sourceMappingURL=error.middleware.js.map