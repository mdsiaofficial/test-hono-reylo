import type { Context } from 'hono';
import * as productService from '../services/productService';
import { sendJson } from '../utils/response';
import { AppError } from '../utils/error';

export const list = async (c: Context) => {
  const products = await productService.list();
  return sendJson(c, products);
};

export const get = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const product = await productService.get(id);
  if (!product) throw new AppError('Product not found', 404);
  return sendJson(c, product);
};

export const create = async (c: Context) => {
  const body = await c.req.json<{ name: string; description?: string; price: number; stock: number }>();
  const product = await productService.create(body);
  return sendJson(c, product, 201);
};
