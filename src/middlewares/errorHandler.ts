import type { Context } from 'hono';
import { AppError } from '../utils/error';
import { sendError } from '../utils/response';

export const errorHandler = async (c: Context, next: () => Promise<unknown>) => {
  try {
    await next();
  } catch (error) {
    if (error instanceof AppError) {
      return sendError(c, error.message, error.statusCode);
    }
    console.error(error);
    return sendError(c, 'Internal Server Error', 500);
  }
};
