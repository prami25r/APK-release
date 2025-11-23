-- CreateTable
CREATE TABLE `Category` (
    `category_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(120) NOT NULL,

    PRIMARY KEY (`category_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SubCategory` (
    `subcategory_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(120) NOT NULL,
    `price` DECIMAL(8, 2) NOT NULL,
    `is_veg` BOOLEAN NOT NULL,
    `is_available` BOOLEAN NOT NULL DEFAULT true,
    `is_bestseller` BOOLEAN NOT NULL DEFAULT false,
    `categoryId` INTEGER NOT NULL,

    INDEX `SubCategory_categoryId_idx`(`categoryId`),
    PRIMARY KEY (`subcategory_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AddOn` (
    `addon_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(120) NOT NULL,
    `price` DECIMAL(8, 2) NOT NULL,
    `subcategoryId` INTEGER NOT NULL,

    INDEX `AddOn_subcategoryId_idx`(`subcategoryId`),
    PRIMARY KEY (`addon_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `SubCategory` ADD CONSTRAINT `SubCategory_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`category_id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AddOn` ADD CONSTRAINT `AddOn_subcategoryId_fkey` FOREIGN KEY (`subcategoryId`) REFERENCES `SubCategory`(`subcategory_id`) ON DELETE CASCADE ON UPDATE CASCADE;
