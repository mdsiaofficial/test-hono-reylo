import { db } from '../utils/db';
import getUserByEmail from '../models/queries/get_user_by_email.sql';
import createUser from '../models/queries/create_user.sql';

export const userService = {
  async getByEmail(email: string) {
    const [user] = await getUserByEmail.run(db, { email });
    return user;
  },
  async create(data: { name: string; email: string; password_hash: string; role?: string }) {
    const [user] = await createUser.run(db, {
      ...data,
      role: data.role ?? 'customer',
    });
    return user;
  },
};
