insert into products (name, description, price, stock) values (:name, :description, :price::numeric, :stock::int) returning *
