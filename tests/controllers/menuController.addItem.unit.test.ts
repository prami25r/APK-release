import { MenuController } from "../../controllers/menuController";
import { MenuService } from "../../services/menuService";

describe("MenuController.addItem payload normalization", () => {
  test("sets addOns to [] when missing", async () => {
    const req: any = { body: { name: "X" } };
    const res: any = { status: jest.fn(() => res), json: jest.fn(() => res) };
    const spy = jest.spyOn(MenuService.prototype, "addItem").mockResolvedValue({ item_id: 1 } as any);

    await MenuController.addItem(req as any, res as any);
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ addOns: [] }));
  });

  test("sets addOns to [] when not array", async () => {
    const req: any = { body: { name: "X", addOns: "wrong" } };
    const res: any = { status: jest.fn(() => res), json: jest.fn(() => res) };
    const spy = jest.spyOn(MenuService.prototype, "addItem").mockResolvedValue({ item_id: 1 } as any);

    await MenuController.addItem(req as any, res as any);
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ addOns: [] }));
  });

  test("handles undefined body via nullish coalescing", async () => {
    const req: any = {};
    const res: any = { status: jest.fn(() => res), json: jest.fn(() => res) };
    const spy = jest.spyOn(MenuService.prototype, "addItem").mockResolvedValue({ item_id: 1 } as any);

    await MenuController.addItem(req as any, res as any);
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ addOns: [] }));
  });
});