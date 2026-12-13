import { db } from '../utils/db';
import listProducts from '../models/queries/list_products.sql';
import getProduct from '../models/queries/get_product.sql';
import createProduct from '../models/queries/create_product.sql';

export const productService = {
  async list() {
    return listProducts.run(db, {});
  },
  async get(id: number) {
    const [product] = await getProduct.run(db, { id });
    return product;
  },
  async create(data: { name: string; description?: string; price: number; stock: number }) {
    const [product] = await createProduct.run(db, data);
    return product;
  },
};
