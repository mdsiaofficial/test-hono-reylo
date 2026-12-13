import type { Context } from 'hono';
import * as orderService from '../services/orderService';
import { sendJson } from '../utils/response';
import { AppError } from '../utils/error';

export const list = async (c: Context) => {
  const orders = await orderService.list();
  return sendJson(c, orders);
};

export const get = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const order = await orderService.get(id);
  if (!order) throw new AppError('Order not found', 404);
  return sendJson(c, order);
};

export const create = async (c: Context) => {
  const body = await c.req.json<{ user_id: number; total: number }>();
  const order = await orderService.create(body);
  return sendJson(c, order, 201);
};
