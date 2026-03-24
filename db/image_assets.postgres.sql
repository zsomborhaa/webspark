CREATE TABLE IF NOT EXISTS image_assets (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    image_source VARCHAR(255) NOT NULL,
    extension_type VARCHAR(20) NOT NULL,
    CONSTRAINT uniq_image_assets_name UNIQUE (name)
);

INSERT INTO image_assets (name, image_source, extension_type) VALUES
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
ON CONFLICT (name) DO UPDATE
SET
    image_source = EXCLUDED.image_source,
    extension_type = EXCLUDED.extension_type;