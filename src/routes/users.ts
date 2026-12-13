import { Hono } from 'hono';
import { getByEmail, create } from '../controllers/userController';

const app = new Hono();

app.get('/by-email', getByEmail);
app.post('/', create);

export default app;
