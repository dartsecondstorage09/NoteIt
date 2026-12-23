import rateLimit from 'express-rate-limit';
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,          // how long to remember a client: 15 ____ in milliseconds
    limit: 10,                       // 10 attempts per window
    standardHeaders: 'draft-7',        // tell clients how many requests they have left
    legacyHeaders: false,
    skipSuccessfulRequests: true,      // only count FAILED logins, so your family isn't locked out for logging in normally
    message: { error: 'Too many login attempts. Try again in 15 minutes.' },
});
export const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many signup attempts.' }
});
export const apiLimiter = rateLimit({ 
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {error: 'Too many requests. Slow down.'}
});