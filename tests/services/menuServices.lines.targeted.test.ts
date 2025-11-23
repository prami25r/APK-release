import { PrismaClient } from "@prisma/client";
import { MenuService } from "../../services/menuService";

jest.mock("@prisma/client", () => {
  const m: any = {
    item: {
      findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn(),
    },
    addOn: { upsert: jest.fn(), create: jest.fn() },
    itemAddOn: { create: jest.fn(), deleteMany: jest.fn() },
  };
  return { PrismaClient: jest.fn(() => m) };
});

const prisma = new PrismaClient() as any;
const service = new MenuService();

describe("MenuService targeted lines", () => {
  beforeEach(() => jest.clearAllMocks());

  test("removeItem returns false when not found (lines 310-316)", async () => {
    prisma.item.findUnique.mockResolvedValue(null);
    const res = await service.removeItem(123);
    expect(res).toBe(false);
  });

  test("addAddOn uses upsert and returns existing when invalid (lines 329-333)", async () => {
    prisma.item.findUnique.mockResolvedValue({
      item_id: 1,
      name: "X",
      category: "STARTER",
      is_veg: true,
      price: 0,
      prep_time: 0,
      spice_level: "MILD",
      is_available: true,
      is_bestseller: false,
      itemAddOns: [],
    });
    const res = await service.addAddOn(1, { name: "", price: -1 });
    expect(res?.item_id).toBe(1);
    expect(prisma.addOn.upsert).not.toHaveBeenCalled();
  });

  test("addAddOn upsert path and refresh (lines 334-353)", async () => {
    prisma.item.findUnique.mockResolvedValueOnce({
      item_id: 1,
      name: "X",
      category: "STARTER",
      is_veg: true,
      price: 0,
      prep_time: 0,
      spice_level: "MILD",
      is_available: true,
      is_bestseller: false,
      itemAddOns: [],
    });
    prisma.addOn.upsert.mockResolvedValue({ addon_id: 2, name: "Cheese", price: 2 });
    prisma.itemAddOn.create.mockResolvedValue({});
    prisma.item.findUnique.mockResolvedValueOnce({
      item_id: 1,
      name: "X",
      category: "STARTER",
      is_veg: true,
      price: 0,
      prep_time: 0,
      spice_level: "MILD",
      is_available: true,
      is_bestseller: false,
      itemAddOns: [{ addon: { name: "Cheese", price: 2 } }],
    });
    const res = await service.addAddOn(1, { name: "Cheese", price: 2 });
    expect(res?.addOns[0].name).toBe("Cheese");
  });

  test("addItem boolean sanitization (line 55) and updateItem normalization call (line 361)", async () => {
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
    const created = await service.addItem({ name: 123 as any } as any);
    expect(created.is_veg).toBe(false);

    prisma.item.findUnique.mockResolvedValue({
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
    prisma.item.update.mockResolvedValue({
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
    const updated = await service.updateItem(1, {} as any);
    expect(updated?.item_id).toBe(1);
  });
});