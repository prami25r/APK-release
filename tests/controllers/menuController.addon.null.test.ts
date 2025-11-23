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

describe("MenuController addAddOn null → 404", () => {
  test("POST /menu/items/:id/addons returns 404 when service returns null", async () => {
    mockMenuService.addAddOn.mockResolvedValue(null);
    const res = await request(app)
      .post("/menu/items/1/addons")
      .send({ name: "Cheese", price: 2 });
    expect(res.status).toBe(404);
  });
});