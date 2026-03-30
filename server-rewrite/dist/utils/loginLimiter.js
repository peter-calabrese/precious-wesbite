import rateLimit from "express-rate-limit";
export const loginLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 15 minutes
    max: 10, // 10 attempts per window
    message: { success: false, message: "Too many attempts, try again later" },
});
//# sourceMappingURL=loginLimiter.js.map