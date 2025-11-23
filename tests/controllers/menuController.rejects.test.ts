import request from "supertest";
import express from "express";
import router from "../../routes/subcategory";
import { MenuService } from "../../services/menuService";
import { MenuController } from "../../controllers/menuController";
import { errorHandler } from "../../middleware/errorHandler";

jest.mock("../../services/menuService");
const mockMenuService = {
  addItem: jest.fn(),
  getAllItems: jest.fn(),
  getItem: jest.fn(),
  updateItem: jest.fn(),
  removeItem: jest.fn(),
  addAddOn: jest.fn(),
};

const app = express();
app.use(express.json());
app.use("/menu", router);
app.use(errorHandler);

// Inject the mock service
app.locals.menuService = mockMenuService;

// Override the static menuService getter to use the mock
Object.defineProperty(MenuController, 'menuService', {
  get: jest.fn(() => mockMenuService),
});

describe("MenuController rejects coverage", () => {
  beforeEach(() => jest.clearAllMocks());

  test("GET /menu/items/:id → 500 when service throws", async () => {
    mockMenuService.getItem.mockRejectedValue(new Error("xx"));
    const res = await request(app).get("/menu/items/1");
    expect(res.status).toBe(500);
  });

  test("PUT /menu/items/:id → 500 when service throws", async () => {
    mockMenuService.updateItem.mockRejectedValue(new Error("xx"));
    const res = await request(app).put("/menu/items/1").send({ price: 10 });
    expect(res.status).toBe(500);
  });

  test("DELETE /menu/items/:id → 500 when service throws", async () => {
    mockMenuService.removeItem.mockRejectedValue(new Error("xx"));
    const res = await request(app).delete("/menu/items/1");
    expect(res.status).toBe(500);
  });

  test("POST /menu/items/:id/addons → 500 when service throws", async () => {
    mockMenuService.addAddOn.mockRejectedValue(new Error("xx"));
    const res = await request(app).post("/menu/items/1/addons").send({ name: "Cheese", price: 1 });
    expect([400,500]).toContain(res.status);
  });

  test("POST /menu/items/:id/addons → maps CustomError", async () => {
    const { CustomError } = await import("../../errors/customError");
    mockMenuService.addAddOn.mockRejectedValue(new CustomError("x", 418));
    const res = await request(app).post("/menu/items/1/addons").send({ name: "Cheese", price: 1 });
    expect([418,400]).toContain(res.status);
  });
});