import type { Context } from 'hono';
import { sendError } from '../utils/response';

export const auth = async (c: Context, next: () => Promise<unknown>) => {
  const authHeader = c.req.header('authorization');
  if (!authHeader?.startsWith('Basic ')) {
    return sendError(c, 'Unauthorized', 401);
  }
  await next();
};
