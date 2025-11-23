import request from "supertest";
import express from "express";
import router from "../../routes/subcategory";
import { MenuController } from "../../controllers/menuController";
import { Category, SpiceLevel } from "@prisma/client";

jest.mock("../../services/menuService", () => {
  class InMemory {
    private store: any[] = [];
    private id = 1;

    async addItem(body: any) {
      if (this.store.find((i) => i.name === body.name)) {
        const err: any = new Error("dup");
        err.code = "P2002";
        throw err;
      }
      const item = {
        item_id: this.id++,
        name: body.name,
        category: body.category,
        is_veg: body.isVeg,
        price: body.price,
        prep_time: body.prepTime,
        spice_level: body.spiceLevel,
        is_available: body.isAvailable ?? true,
        is_bestseller: body.isBestseller ?? false,
        addOns: [],
      };
      this.store.push(item);
      return item;
    }
    async getAllItems() { return this.store; }
    async getItem(id: number) { return this.store.find((i) => i.item_id === id) || null; }
    async updateItem(id: number, updates: any) {
      const i = await this.getItem(id); if (!i) return null;
      Object.assign(i, {
        name: updates.name ?? i.name,
        price: updates.price ?? i.price,
        prep_time: updates.prepTime ?? i.prep_time,
        category: updates.category ?? i.category,
        spice_level: updates.spiceLevel ?? i.spice_level,
        is_veg: typeof updates.isVeg === 'boolean' ? updates.isVeg : i.is_veg,
      });
      return i;
    }
    async removeItem(id: number) {
      const before = this.store.length;
      this.store = this.store.filter((x) => x.item_id !== id);
      return before !== this.store.length;
    }
    async addAddOn(id: number, addOn: any) {
      const i = await this.getItem(id); if (!i) return null;
      i.addOns.push({ name: addOn.name, price: addOn.price });
      return i;
    }
    async getVegItems() { return this.store.filter((i) => i.is_veg); }
    async toggleAvailability(id: number) {
      const i = await this.getItem(id); if (!i) return null;
      i.is_available = !i.is_available; return i;
    }
    async markBestseller(id: number) {
      const i = await this.getItem(id); if (!i) return null;
      if (!i.is_available) { const e: any = new Error("unavailable"); e.statusCode = 400; throw e; }
      i.is_bestseller = true; return i;
    }
  }
  return { MenuService: InMemory };
});

const MockMenuService = require("../../services/menuService").MenuService;

import { errorHandler } from "../../middleware/errorHandler";

const app = express();
app.use(express.json());
app.use("/menu", router);
app.use(errorHandler);

// Create a single mock instance to share data across calls
const mockServiceInstance = new MockMenuService();

// Override the static menuService getter to use the mock
Object.defineProperty(MenuController, 'menuService', {
  get: jest.fn(() => mockServiceInstance),
  configurable: true,
});

describe("E2E flow", () => {
  beforeEach(() => {
    // Clear the mock store before each test
    (mockServiceInstance as any).store = [];
    (mockServiceInstance as any).id = 1;
    jest.clearAllMocks();
  });

  test("happy path create→list→get→update→addon→delete", async () => {
    const body = {
      name: "Paneer",
      category: Category.STARTER,
      isVeg: true,
      price: 250,
      prepTime: 15,
      spiceLevel: SpiceLevel.MILD,
      isAvailable: true,
      isBestseller: false,
      addOns: [],
    };

    const created = await request(app).post("/menu/items").send(body);
    expect(created.status).toBe(201);
    const id = created.body.item_id;

    const list = await request(app).get("/menu/items");
    expect(list.status).toBe(200);
    expect(list.body.length).toBe(1);

    const one = await request(app).get(`/menu/items/${id}`);
    expect(one.status).toBe(200);

    const updated = await request(app).put(`/menu/items/${id}`).send({ price: 300 });
    expect(updated.status).toBe(200);
    expect(updated.body.price).toBe(300);

    const addon = await request(app).post(`/menu/items/${id}/addons`).send({ name: "Cheese", price: 20 });
    expect(addon.status).toBe(200);

    const del = await request(app).delete(`/menu/items/${id}`);
    expect(del.status).toBe(204);
  });
});