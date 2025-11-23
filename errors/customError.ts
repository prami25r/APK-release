export class CustomError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class InvalidCategoryError extends CustomError {
  constructor(category: string) {
    super('Invalid category: ' + category, 400);
  }
}

export class InvalidSpiceLevelError extends CustomError {
  constructor(spiceLevel: string) {
    super('Invalid spice level: ' + spiceLevel, 400);
  }
}

export class DuplicateMenuItemError extends CustomError {
  constructor(itemName: string) {
    super('Duplicate menu item: ' + itemName, 409);
  }
}

export class MenuItemNotFoundError extends CustomError {
  constructor(itemId: number) {
    super('Menu item not found: ' + itemId, 404);
  }
}

export class InvalidAddOnError extends CustomError {
  constructor(addonName: string) {
    super('Invalid addon: ' + addonName, 400);
  }
}

export class UnavailableMenuItemError extends CustomError {
  constructor(itemName: string) {
    super('Menu item unavailable: ' + itemName, 410);
  }
}
