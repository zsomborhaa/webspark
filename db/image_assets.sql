CREATE DATABASE IF NOT EXISTS `webspark_week_2025`
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE `webspark_week_2025`;

CREATE TABLE IF NOT EXISTS `image_assets` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `image_source` VARCHAR(255) NOT NULL,
    `extension_type` VARCHAR(20) NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_image_assets_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `image_assets` (`name`, `image_source`, `extension_type`) VALUES
    ('header', 'assets/header.jpg', 'jpg'),
    ('about', 'assets/about.png', 'png'),
    ('product-1', 'assets/product-1.png', 'png'),
    ('product-2', 'assets/product-2.png', 'png'),
    ('product-3', 'assets/product-3.png', 'png'),
    ('product-4', 'assets/product-4.png', 'png'),
    ('product-5', 'assets/product-5.png', 'png'),
    ('product-6', 'assets/product-6.png', 'png'),
    ('user-1', 'assets/user-1.jpg', 'jpg'),
    ('user-2', 'assets/user-2.jpg', 'jpg'),
    ('user-3', 'assets/user-3.jpg', 'jpg')
ON DUPLICATE KEY UPDATE
    `image_source` = VALUES(`image_source`),
    `extension_type` = VALUES(`extension_type`);