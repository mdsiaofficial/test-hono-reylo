import { Hono } from 'hono';
import { list, get, create } from '../controllers/productController';

const app = new Hono();

app.get('/', list);
app.get('/:id', get);
app.post('/', create);

export default app;
