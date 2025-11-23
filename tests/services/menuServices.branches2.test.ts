import { PrismaClient } from "@prisma/client";
import { MenuService } from "../../services/menuService";

jest.mock("@prisma/client", () => {
  const m: any = {
    item: {
      findUnique: jest.fn(), update: jest.fn(), findMany: jest.fn(), create: jest.fn(), delete: jest.fn(), findFirst: jest.fn(),
    },
    addOn: { create: jest.fn() },
    itemAddOn: { create: jest.fn(), deleteMany: jest.fn() },
  };
  return { PrismaClient: jest.fn(() => m) };
});

const prisma = new PrismaClient() as any;
const service = new MenuService();

describe("MenuService edge branches", () => {
  beforeEach(() => jest.clearAllMocks());

  test("toggleAvailability returns null when not found", async () => {
    prisma.item.findUnique.mockResolvedValue(null);
    const res = await service.toggleAvailability(1);
    expect(res).toBeNull();
  });

  test("markBestseller returns null when not found", async () => {
    prisma.item.findUnique.mockResolvedValue(null);
    const res = await service.markBestseller(1);
    expect(res).toBeNull();
  });

  test("addItem defaults isVeg and addOns", async () => {
    prisma.item.findFirst.mockResolvedValue(null);
    prisma.item.create.mockResolvedValue({
      item_id: 1,
      name: "Untitled Item",
      category: "STARTER",
      is_veg: false,
      price: 0,
      prep_time: 0,
      spice_level: "MILD",
      is_available: true,
      is_bestseller: false,
      itemAddOns: [],
    });
    const res = await service.addItem({} as any);
    expect(res.is_veg).toBe(false);
    expect(res.addOns.length).toBe(0);
  });
});