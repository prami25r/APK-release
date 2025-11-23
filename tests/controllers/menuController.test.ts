import request from "supertest";
import express from "express";
import MenuRoutes from "../../routes/subcategory";
import { MenuService } from "../../services/menuService";
import { MenuController } from "../../controllers/menuController";
import { errorHandler } from "../../middleware/errorHandler";
import { Category, SpiceLevel } from "@prisma/client";

jest.mock("../../services/menuService");
const mockMenuService = {
  addItem: jest.fn(),
  getAllItems: jest.fn(),
  getItem: jest.fn(),
  updateItem: jest.fn(),
  removeItem: jest.fn(),
  addAddOn: jest.fn(),
};

// -------------------------
// SETUP EXPRESS WITH INJECTED SERVICE
// -------------------------
const app = express();
app.use(express.json());
app.use("/menu", MenuRoutes);
app.use(errorHandler);

// Inject the mock service
app.locals.menuService = mockMenuService;

// Override the static menuService getter to use the mock
Object.defineProperty(MenuController, 'menuService', {
  get: jest.fn(() => mockMenuService),
});

// -------------------------
// VALID MENU ITEM FOR TESTS
// -------------------------
const mockItem = {
  item_id: 1,
  name: "Pizza",
  category: Category.MAIN_COURSE,
  is_veg: false,
  price: 15,
  prep_time: 10,
  spice_level: SpiceLevel.MEDIUM,
  is_available: true,
  is_bestseller: false,
  addOns: [],
};

// -------------------------
// TEST SUITE
// -------------------------
describe("MenuController", () => {
  beforeEach(() => jest.clearAllMocks());

  // GET /menu/items
  test("GET /menu/items → 200 list", async () => {
    mockMenuService.getAllItems.mockResolvedValue([mockItem]);

    const res = await request(app).get("/menu/items");

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe("Pizza");
  });

  // GET /menu/items/:id
  test("GET /menu/items/:id → 200 item", async () => {
    mockMenuService.getItem.mockResolvedValue(mockItem);

    const res = await request(app).get("/menu/items/1");

    expect(res.status).toBe(200);
    expect(res.body.item_id).toBe(1);
  });

  test("GET /menu/items/:id → 404 not found", async () => {
    mockMenuService.getItem.mockResolvedValue(null);

    const res = await request(app).get("/menu/items/999");

    expect(res.status).toBe(404);
  });

  // POST /menu/items
  test("POST /menu/items → 201 created", async () => {
    mockMenuService.addItem.mockResolvedValue(mockItem);

    const res = await request(app)
      .post("/menu/items")
      .send({
        name: "Pizza",
        category: Category.MAIN_COURSE,
        isVeg: false,
        price: 15,
        prepTime: 10,
        spiceLevel: SpiceLevel.MEDIUM,
        isAvailable: true,
        isBestseller: false,
        addOns: [],
      });

    expect(res.status).toBe(201);
    expect(res.body.item_id).toBe(1);
  });

  // PUT /menu/items/:id
  test("PUT /menu/items/:id → 200 updated", async () => {
    mockMenuService.updateItem.mockResolvedValue({
      ...mockItem,
      price: 20,
    });

    const res = await request(app)
      .put("/menu/items/1")
      .send({ price: 20 });

    expect(res.status).toBe(200);
    expect(res.body.price).toBe(20);
  });

  test("PUT /menu/items/:id → 404", async () => {
    mockMenuService.updateItem.mockResolvedValue(null);

    const res = await request(app)
      .put("/menu/items/999")
      .send({ price: 20 });

    expect(res.status).toBe(404);
  });

  // DELETE /menu/items/:id
  test("DELETE /menu/items/:id → 204", async () => {
    mockMenuService.removeItem.mockResolvedValue(true);

    const res = await request(app).delete("/menu/items/1");

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
  });

  test("DELETE /menu/items/:id → 404", async () => {
    mockMenuService.removeItem.mockResolvedValue(false);

    const res = await request(app).delete("/menu/items/999");

    expect(res.status).toBe(404);
  });

  // POST /menu/items/:id/addons
  test("POST /menu/items/:id/addons → 200 add-ons", async () => {
    mockMenuService.addAddOn.mockResolvedValue(mockItem);

    const res = await request(app)
      .post("/menu/items/1/addons")
      .send({ name: "Cheese", price: 2 });

    expect(res.status).toBe(200);
    expect(res.body.item_id).toBe(1);
  });
});
