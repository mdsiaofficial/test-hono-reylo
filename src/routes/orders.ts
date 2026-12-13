import { Hono } from 'hono';
import { list, get, create } from '../controllers/orderController';

const app = new Hono();

app.get('/', list);
app.get('/:id', get);
app.post('/', create);

export default app;
