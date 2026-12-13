/// <reference types="bun-types" />
import { Hono } from 'hono';
import { serve } from 'bun';
import { logger } from './middlewares/logger';
import { errorHandler } from './middlewares/errorHandler';
import userRoutes from './routes/users';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';

const app = new Hono();

app.use('*', logger);
app.use('*', errorHandler);

app.route('/users', userRoutes);
app.route('/products', productRoutes);
app.route('/orders', orderRoutes);

app.get('/', (c) => c.json({ message: 'Ecommerce API', version: '1.0.0' }));

const port = Number(Bun.env.PORT) || 3000;
serve({
  fetch: app.fetch,
  port,
  hostname: '0.0.0.0',
});
console.log(`Ecommerce API running on http://0.0.0.0:${port}`);
