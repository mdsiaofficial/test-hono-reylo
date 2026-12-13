insert into orders (user_id, total) values (:user_id::int, :total::numeric) returning *
