import type { Context } from 'hono';
import * as userService from '../services/userService';
import { sendJson, sendError } from '../utils/response';
import { AppError } from '../utils/error';

export const getByEmail = async (c: Context) => {
  const email = c.req.query('email');
  if (!email) throw new AppError('email query param is required', 400);
  const user = await userService.getByEmail(email);
  if (!user) throw new AppError('User not found', 404);
  return sendJson(c, user);
};

export const create = async (c: Context) => {
  const body = await c.req.json<{ name: string; email: string; password_hash: string; role?: string }>();
  const user = await userService.create(body);
  return sendJson(c, user, 201);
};
