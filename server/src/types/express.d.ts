// Teaches TypeScript that requireAuth adds req.userId to the request.
declare global {
    namespace Express {
        interface Request {
            // Optional: it is missing until a request passes through requireAuth.
            userId?: number;
        }
    }
}
// Makes this file a module, which `declare global` requires.
export {};