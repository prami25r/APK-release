// src/tests/services/menuServices.test.ts

import { PrismaClient } from "@prisma/client";
import { MenuService } from "../../services/menuService";

jest.mock("@prisma/client", () => {
  const m: any = {
    item: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findFirst: jest.fn(),
    },
    addOn: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
    itemAddOn: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
      create: jest.fn(),
    },
    $transaction: jest.fn(),
  };
  return { PrismaClient: jest.fn(() => m) };
});

const prisma = new PrismaClient() as any;
const service = new MenuService();

const mockItem = {
  item_id: 1,
  name: "Pizza",
  category: "MAIN_COURSE",
  is_veg: false,
  price: 15,
  prep_time: 10,
  spice_level: "MEDIUM",
  is_available: true,
  is_bestseller: false,
  itemAddOns: [],
};

describe("MenuService", () => {
  beforeEach(() => jest.clearAllMocks());

  // addItem
  test("addItem → success", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.item_id).toBe(1);
  });

  // getAllItems
  test("getAllItems → returns array", async () => {
    prisma.item.findMany.mockResolvedValue([{ ...mockItem, itemAddOns: [] }]);
    const res = await service.getAllItems();
    expect(Array.isArray(res)).toBe(true);
  });

  // getItem
  test("getItem → found", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    const res = await service.getItem(1);
    expect(res?.item_id).toBe(1);
  });

  test("getItem → null", async () => {
    prisma.item.findUnique.mockResolvedValue(null);
    const res = await service.getItem(999);
    expect(res).toBeNull();
  });

  // updateItem
  test("updateItem → updated", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, price: 20, itemAddOns: [] });

    const res = await service.updateItem(1, { price: 20 });
    expect(res?.price).toBe(20);
  });

  // removeItem
  test("removeItem → removes", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.delete.mockResolvedValue({});

    const res = await service.removeItem(1);
    expect(res).toBe(true);
  });

  // getVegItems
  test("getVegItems → returns veg items", async () => {
    prisma.item.findMany.mockResolvedValue([{ ...mockItem, is_veg: true, itemAddOns: [] }]);
    const res = await service.getVegItems();
    expect(res.length).toBe(1);
    expect(res[0].is_veg).toBe(true);
  });

  // toggleAvailability
  test("toggleAvailability → toggles", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, is_available: false, itemAddOns: [] });

    const res = await service.toggleAvailability(1);
    expect(res?.is_available).toBe(false);
  });

  test("toggleAvailability → fails for bestseller unavailable", async () => {
    const bestseller = { ...mockItem, is_bestseller: true, is_available: false, itemAddOns: [] };
    prisma.item.findUnique.mockResolvedValue(bestseller);

    await expect(service.toggleAvailability(1)).rejects.toThrow("You cannot disable availability of a bestseller item");
  });

  // markBestseller
  test("markBestseller → marks", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, is_bestseller: true, itemAddOns: [] });

    const res = await service.markBestseller(1);
    expect(res?.is_bestseller).toBe(true);
  });

  test("markBestseller → fails for unavailable", async () => {
    const unavailable = { ...mockItem, is_available: false, itemAddOns: [] };
    prisma.item.findUnique.mockResolvedValue(unavailable);

    await expect(service.markBestseller(1)).rejects.toThrow("Cannot mark as bestseller when item is unavailable");
  });

  // addItem duplicate name
  test("addItem → duplicate name error", async () => {
    prisma.item.findFirst.mockResolvedValue(mockItem);

    await expect(service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    })).rejects.toThrow("Item name already exists");
  });

  // updateItem with addOns
  test("updateItem → with addOns", async () => {
    prisma.item.findUnique.mockResolvedValueOnce({ ...mockItem, itemAddOns: [] }); // for getItem
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.itemAddOn.deleteMany.mockResolvedValue({});
    prisma.addOn.create.mockResolvedValue({ addon_id: 1, name: "Cheese", price: 2 });
    prisma.itemAddOn.create.mockResolvedValue({});
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [{ addon: { name: "Cheese", price: 2 } }] }); // for refreshed

    const res = await service.updateItem(1, { addOns: [{ name: "Cheese", price: 2 }] });
    expect(res?.addOns.length).toBe(1);
  });

  // addAddOn max addOns
  test("addAddOn → max addOns error", async () => {
    const itemWith4AddOns = { ...mockItem, itemAddOns: [
      { addon: { name: "A", price: 1 } },
      { addon: { name: "B", price: 1 } },
      { addon: { name: "C", price: 1 } },
      { addon: { name: "D", price: 1 } }
    ] };
    prisma.item.findUnique.mockResolvedValue(itemWith4AddOns);

    await expect(service.addAddOn(1, { name: "E", price: 1 })).rejects.toThrow("Maximum of 4 add-ons allowed");
  });

  // sanitizeName with non-string
  test("addItem → sanitize name non-string", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, name: "Untitled Item", itemAddOns: [] });

    const res = await service.addItem({
      name: 123 as any,
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.name).toBe("Untitled Item");
  });

  // sanitizeCategory invalid
  test("addItem → sanitize category invalid", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, category: "STARTER", itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "INVALID" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.category).toBe("STARTER");
  });

  // sanitizeSpiceLevel invalid
  test("addItem → sanitize spiceLevel invalid", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, spice_level: "MILD", itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "INVALID" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.spice_level).toBe("MILD");
  });

  // sanitizeBoolean invalid
  test("addItem → sanitize isVeg invalid", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, is_veg: false, itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: "yes" as any,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.is_veg).toBe(false);
  });

  // sanitizeNumber invalid
  test("addItem → sanitize price invalid", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, price: 0, itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: "ten" as any,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    });

    expect(res.price).toBe(0);
  });

  // sanitizeAddOns invalid
  test("addItem → sanitize addOns invalid", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.addItem({
      name: "Pizza",
      category: "MAIN_COURSE" as any,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: "MEDIUM" as any,
      isAvailable: true,
      isBestseller: false,
      addOns: [1, "invalid"] as any,
    });

    expect(res.addOns).toEqual([]);
  });

  // updateItem with invalid category
  test("updateItem → invalid category", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { category: "INVALID" as any });
    expect(res?.category).toBe("MAIN_COURSE"); // unchanged
  });

  // updateItem with invalid spiceLevel
  test("updateItem → invalid spiceLevel", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { spiceLevel: "INVALID" as any });
    expect(res?.spice_level).toBe("MEDIUM"); // unchanged
  });

  // updateItem with invalid isVeg
  test("updateItem → invalid isVeg", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { isVeg: "string" as any });
    expect(res?.is_veg).toBe(false); // unchanged
  });

  // updateItem with invalid price
  test("updateItem → invalid price", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { price: "ten" as any });
    expect(res?.price).toBe(15); // unchanged
  });

  // updateItem with invalid prepTime
  test("updateItem → invalid prepTime", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { prepTime: "ten" as any });
    expect(res?.prep_time).toBe(10); // unchanged
  });

  // updateItem with invalid isAvailable
  test("updateItem → invalid isAvailable", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { isAvailable: "yes" as any } as any);
    expect(res?.is_available).toBe(true); // unchanged
  });

  // updateItem with invalid isBestseller
  test("updateItem → invalid isBestseller", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.updateItem(1, { isBestseller: "yes" as any } as any);
    expect(res?.is_bestseller).toBe(false); // unchanged
  });

  // updateItem with invalid addOns
  test("updateItem → invalid addOns", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.item.update.mockResolvedValue({ ...mockItem, itemAddOns: [] });
    prisma.itemAddOn.deleteMany.mockResolvedValue({});
    // No create since invalid

    const res = await service.updateItem(1, { addOns: [{}] as any });
    expect(res?.addOns).toEqual([]);
  });

  // addAddOn with invalid addOn
  test("addAddOn → invalid addOn", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...mockItem, itemAddOns: [] });

    const res = await service.addAddOn(1, { name: "", price: -1 });
    expect(res).toEqual({
      item_id: 1,
      name: "Pizza",
      category: "MAIN_COURSE",
      is_veg: false,
      price: 15,
      prep_time: 10,
      spice_level: "MEDIUM",
      is_available: true,
      is_bestseller: false,
      addOns: [],
    });
  });
});
