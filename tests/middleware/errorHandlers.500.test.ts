import request from 'supertest';
import express, { Request, Response, NextFunction } from 'express';
import { errorHandler } from '../../middleware/errorHandler';
import { AppError } from '../../errors';

describe('ErrorHandler 500 AppError status branch', () => {
  test('AppError 500 sets status to error', async () => {
    const app = express();
    app.get('/test-error', (req: Request, res: Response, next: NextFunction) => {
      next(new AppError('Server crash', 500));
    });
    app.use(errorHandler);

    const response = await request(app).get('/test-error');
    expect(response.statusCode).toBe(500);
    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Server crash');
  });
});