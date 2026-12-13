import { db } from '../utils/db';
import createOrder from '../models/queries/create_order.sql';
import listOrders from '../models/queries/list_orders.sql';
import getOrder from '../models/queries/get_order.sql';

export const orderService = {
  async create(data: { user_id: number; total: number }) {
    const [order] = await createOrder.run(db, data);
    return order;
  },
  async list() {
    return listOrders.run(db, {});
  },
  async get(id: number) {
    const [order] = await getOrder.run(db, { id });
    return order;
  },
};
