create table if not exists users (
  id serial primary key,
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text default 'customer',
  created_at timestamptz default now()
);

create table if not exists products (
  id serial primary key,
  name text not null,
  description text,
  price numeric(12,2) not null check (price >= 0),
  stock integer not null default 0,
  created_at timestamptz default now()
);

create table if not exists orders (
  id bigserial primary key,
  user_id integer not null references users(id),
  total numeric(12,2) not null,
  status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists order_items (
  id serial primary key,
  order_id bigint not null references orders(id),
  product_id integer not null references products(id),
  quantity integer not null,
  price numeric(12,2) not null
);
