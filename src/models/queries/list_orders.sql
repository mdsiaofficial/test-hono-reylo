select o.*, u.name as customer_name from orders o join users u on u.id = o.user_id order by o.created_at desc
