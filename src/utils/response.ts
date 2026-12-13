import type { Context, ContentfulStatusCode } from 'hono';

export const sendJson = (c: Context, data: unknown, status: ContentfulStatusCode = 200) => {
  return c.json(data as never, status);
};

export const sendError = (c: Context, message: string, status: ContentfulStatusCode = 500) => {
  return c.json({ error: message }, status);
};
