// src/errors/appError.ts

/**
 * Base class for all custom application errors.
 * Use this for known operational errors (e.g., failed validation, not found).
 */
export class appError extends Error {
    public status: string;
    public statusCode: number;
    public isOperational: boolean;

    constructor(message: string, statusCode: number = 500) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        // Capture stack trace only if available (for debugging)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}