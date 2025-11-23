// src/tests/middleware/errorHandlers.test.ts

import request from 'supertest';
import express, { Request, Response, NextFunction } from 'express';
import { errorHandler } from '../../middleware/errorHandler';
import { NotFoundError, BadRequestError, ConflictError, AppError } from '../../errors';

// Helper function to create an Express app for testing middleware
const createMockApp = (errorToThrow: Error) => {
    const app = express();

    // A mock route that throws the specified error
    app.get('/test-error', (req: Request, res: Response, next: NextFunction) => {
        next(errorToThrow);
    });

    // The error handler middleware
    app.use(errorHandler);

    return app;
};

describe('ErrorHandler Middleware', () => {

    test('should handle NotFoundError and return 404', async () => {
        const app = createMockApp(new NotFoundError('Resource not found'));
        const response = await request(app).get('/test-error');

        expect(response.statusCode).toBe(404);
        expect(response.body.status).toBe('fail');
        expect(response.body.message).toBe('Resource not found');
    });

    test('should handle BadRequestError and return 400', async () => {
        const app = createMockApp(new BadRequestError('Invalid input field'));
        const response = await request(app).get('/test-error');

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe('Invalid input field');
    });

    test('should handle ConflictError and return 409', async () => {
        const app = createMockApp(new ConflictError('Item already exists'));
        const response = await request(app).get('/test-error');

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe('Item already exists');
    });

    test('should handle a generic AppError and return its status code (403)', async () => {
        const app = createMockApp(new AppError('Forbidden action', 403));
        const response = await request(app).get('/test-error');

        expect(response.statusCode).toBe(403);
        expect(response.body.message).toBe('Forbidden action');
    });

  test('should handle an unknown Error and return 500', async () => {
    const app = createMockApp(new Error('Unexpected system failure'));
    const response = await request(app).get('/test-error');

    expect(response.statusCode).toBe(500);
    expect(response.body.status).toBe('fail');
    expect(response.body.message).toBe('Internal Server Error');
  });

  test('should handle URIError and return 400', async () => {
    const app = createMockApp(new URIError('bad uri'));
    const response = await request(app).get('/test-error');
    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe('Invalid request URI');
  });

  test('includes stack in development mode', async () => {
    const prev = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    const app = createMockApp(new Error('dev stack'));
    const response = await request(app).get('/test-error');
    expect(response.statusCode).toBe(500);
    expect(response.body.stack).toBeDefined();
    process.env.NODE_ENV = prev;
  });

});
// filename corrected
