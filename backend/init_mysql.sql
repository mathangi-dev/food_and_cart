-- ZestCart MySQL Database Initialization Script
-- Run this in MySQL Workbench or MySQL CLI before running Django migrations:
--   mysql -u root -p < init_mysql.sql

CREATE DATABASE IF NOT EXISTS `food_and_cart_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `food_and_cart_db`;

-- Django migrations will automatically create all tables:
--   auth_user, authtoken_token,
--   accounts_userprofile,
--   categories_category,
--   products_restaurant, products_product,
--   cart_cart, cart_cartitem,
--   orders_order, orders_orderitem
