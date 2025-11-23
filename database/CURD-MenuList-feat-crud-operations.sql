CREATE DATABASE menulist;
USE menulist;
CREATE TABLE Category (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL
);
CREATE TABLE SubCategory (
    subcategory_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    price DECIMAL(8,2) NOT NULL,
    is_veg BOOLEAN NOT NULL,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    is_bestseller BOOLEAN NOT NULL DEFAULT FALSE,

    categoryId INT NOT NULL,

    CONSTRAINT fk_subcategory_category
        FOREIGN KEY (categoryId)
        REFERENCES Category(category_id)
        ON DELETE CASCADE,

    CONSTRAINT chk_bestseller_available
        CHECK (is_available = TRUE OR is_bestseller = FALSE)
);
CREATE TABLE AddOn (
    addon_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    price DECIMAL(8,2) NOT NULL,

    subcategoryId INT NOT NULL,

    CONSTRAINT fk_addon_subcategory
        FOREIGN KEY (subcategoryId)
        REFERENCES SubCategory(subcategory_id)
        ON DELETE CASCADE
);