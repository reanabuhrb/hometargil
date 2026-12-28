CREATE DATABASE shopping_db CHARACTER SET utf8mb4;
USE shopping_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('regular', 'vip') NOT NULL DEFAULT 'regular'
);

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    CHECK (price > 0),
    CHECK (stock >= 0)
);

INSERT INTO users (username, password, full_name, role)
VALUES
    ('david',
     '$2b$10$jtOSbSDKMjkijY82auj45OSzZq8qimM9qkscPxJeQYVzLbSZvV8Ty',
     'David Cohen', 'regular'),
    ('dana',
     '$2b$10$YBN/bpFd.xGXtV6ZEqvYFuAak1nBPWGfevFCDVpLaH3Q.gH0EyZjW',
     'Dana Levi', 'vip'),
    ('michael',
     '$2b$10$R9FduJfUtFYljxNqlCSAkua6tlJ1jRJvt1SXS5x8CI4zzylrTVtTS',
     'Michael Katz', 'regular'),
    ('anna',
     '$2b$10$w.w3hIIUhxxwWAK7y41KTuafwoFRUaHg8ZZFL2GikRMdM71foesHO',
     'Anna Green', 'vip'),
    ('ron',
     '$2b$10$DXfveDkSwp/O6I7DVRIPaOVkgulqyzDAzz9GyyDjzEjqRn3Oj9HT6',
     'Ron Shalom', 'regular');

INSERT INTO products (name, category, price, stock)
VALUES
    ('Wireless Mouse', 'Computers', 89.90, 25),
    ('Keyboard', 'Computers', 129.90, 15),
    ('USB Cable', 'Accessories', 29.90, 50),
    ('Headphones', 'Audio', 199.90, 12),
    ('Webcam', 'Computers', 159.90, 8),
    ('USB Hub', 'Accessories', 79.90, 20),
    ('Monitor', 'Computers', 699.90, 5),
    ('Bluetooth Speaker', 'Audio', 149.90, 10),
    ('Laptop Stand', 'Accessories', 119.90, 18),
    ('Microphone', 'Audio', 249.90, 0);
