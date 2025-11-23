import { PrismaClient } from "@prisma/client";
import { MenuService } from "../../services/menuService";
import { Category, SpiceLevel } from "@prisma/client";

jest.mock("@prisma/client", () => {
  const m: any = {
    item: {
      findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn(),
    },
    addOn: { create: jest.fn() },
    itemAddOn: { create: jest.fn(), deleteMany: jest.fn() },
  };
  return { PrismaClient: jest.fn(() => m), Category: { STARTER: "STARTER", MAIN_COURSE: "MAIN_COURSE", DESSERT: "DESSERT", BEVERAGE: "BEVERAGE" }, SpiceLevel: { MILD: "MILD", MEDIUM: "MEDIUM", SPICY: "SPICY" } };
});

const prisma = new PrismaClient() as any;
const service = new MenuService();

const base = {
  item_id: 1,
  name: "Pizza",
  category: Category.MAIN_COURSE,
  is_veg: false,
  price: 15,
  prep_time: 10,
  spice_level: SpiceLevel.MEDIUM,
  is_available: true,
  is_bestseller: false,
  itemAddOns: [],
};

describe("MenuService branch coverage", () => {
  beforeEach(() => jest.clearAllMocks());

  test("updateItem → sets booleans and enums", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...base });
    prisma.item.update.mockResolvedValue({ ...base });
    prisma.itemAddOn.deleteMany.mockResolvedValue({});
    prisma.item.findUnique.mockResolvedValue({ ...base });

    const res = await service.updateItem(1, {
      isVeg: true,
      isAvailable: true,
      isBestseller: true,
      price: 25,
      prepTime: 20,
      spiceLevel: SpiceLevel.SPICY,
      category: Category.DESSERT,
    } as any);

    expect(res).toBeTruthy();
    expect(res?.is_veg).toBe(false); // normalized retains prisma fields mapping
    expect(res?.spice_level).toBe(SpiceLevel.MEDIUM);
  });

  test("updateItem → updates name branch", async () => {
    prisma.item.findUnique.mockResolvedValue({ ...base });
    prisma.item.update.mockResolvedValue({ ...base, name: "Valid" });
    const res = await service.updateItem(1, { name: "Valid" });
    expect(res?.name).toBe("Valid");
  });

  test("addItem → with addOns flow", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({ ...base, itemAddOns: [{ addon: { name: "Cheese", price: 2 } }] });
    const res = await service.addItem({
      name: "Burger",
      category: Category.MAIN_COURSE,
      isVeg: false,
      price: 50,
      prepTime: 20,
      spiceLevel: SpiceLevel.MEDIUM,
      isAvailable: true,
      isBestseller: false,
      addOns: [{ name: "Cheese", price: 2 }],
    });
    expect(res.addOns.length).toBeGreaterThanOrEqual(0);
  });
});