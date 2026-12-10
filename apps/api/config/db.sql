
CREATE TABLE users(
   id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   email VARCHAR(50) NOT NULL,
   password VARCHAR(50) NOT NULL,
   role VARCHAR(50) NOT NULL,
   status VARCHAR(50) NOT NULL,
   created_at DATE NOT NULL,
   update_at DATE NOT NULL,
   PRIMARY KEY(id)
);

CREATE TABLE categories(
   id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   description VARCHAR(100) NOT NULL,
   PRIMARY KEY(id)
);

CREATE TABLE posts(
   id INT AUTO_INCREMENT,
   title VARCHAR(50) NOT NULL,
   content VARCHAR(50) NOT NULL,
   cover_image VARCHAR(50),
   status VARCHAR(50) NOT NULL,
   published_at DATETIME,
   created_at DATETIME,
   updated_at DATETIME,
   category_id INT NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(id),
   FOREIGN KEY(category_id) REFERENCES categories(id),
   FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE comments(
   id INT AUTO_INCREMENT,
   visitor_name VARCHAR(50) NOT NULL,
   visitor_email VARCHAR(50) NOT NULL,
   content VARCHAR(50) NOT NULL,
   status VARCHAR(50) NOT NULL,
   created_at DATETIME,
   updated_at DATETIME,
   user_id INT,
   post_id INT NOT NULL,
   PRIMARY KEY(id),
   FOREIGN KEY(user_id) REFERENCES users(id),
   FOREIGN KEY(post_id) REFERENCES posts(id)
);