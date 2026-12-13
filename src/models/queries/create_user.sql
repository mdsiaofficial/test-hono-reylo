insert into users (name, email, password_hash, role) values (:name, :email, :password_hash, :role) returning *
