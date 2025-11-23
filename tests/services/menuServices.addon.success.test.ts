import { PrismaClient } from "@prisma/client";
import { MenuService } from "../../services/menuService";

jest.mock("@prisma/client", () => {
  const m: any = {
    item: {
      findUnique: jest.fn(), update: jest.fn(), findMany: jest.fn(), create: jest.fn(), delete: jest.fn(), findFirst: jest.fn(),
    },
    addOn: { upsert: jest.fn() },
    itemAddOn: { create: jest.fn(), deleteMany: jest.fn() },
  };
  return { PrismaClient: jest.fn(() => m) };
});

const prisma = new PrismaClient() as any;
const service = new MenuService();

describe("MenuService addAddOn success path", () => {
  beforeEach(() => jest.clearAllMocks());

  test("creates addOn and itemAddOn and refreshes item", async () => {
    const base = {
      item_id: 1,
      name: "N",
      category: "STARTER",
      is_veg: true,
      price: 10,
      prep_time: 5,
      spice_level: "MILD",
      is_available: true,
      is_bestseller: false,
      itemAddOns: [],
    };
    prisma.item.findUnique.mockResolvedValueOnce({ ...base });
    prisma.addOn.upsert.mockResolvedValue({ addon_id: 2, name: "Cheese", price: 2 });
    prisma.itemAddOn.create.mockResolvedValue({});
    prisma.item.findUnique.mockResolvedValueOnce({ ...base, itemAddOns: [{ addon: { name: "Cheese", price: 2 } }] });

    const res = await service.addAddOn(1, { name: "Cheese", price: 2 });
    expect(res?.addOns[0].name).toBe("Cheese");
  });
});