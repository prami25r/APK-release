import request from "supertest";
import express from "express";
import router from "../../routes/subcategory";
import { MenuService } from "../../services/menuService";
import { MenuController } from "../../controllers/menuController";
import { errorHandler } from "../../middleware/errorHandler";
import { CustomError } from "../../errors/customError";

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

describe("CustomError propagation", () => {
  beforeEach(() => jest.clearAllMocks());

  test("POST /menu/items/:id/addons → 409 CustomError", async () => {
    mockMenuService.addAddOn.mockRejectedValue(new CustomError("Maximum of 4 add-ons allowed", 409));
    const res = await request(app).post("/menu/items/1/addons").send({ name: "Cheese", price: 2 });
    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/add-ons/);
  });

  test("PUT /menu/items/:id → maps CustomError to 409", async () => {
    mockMenuService.updateItem.mockRejectedValue(new CustomError("Item name already exists", 409));
    const res = await request(app).put("/menu/items/1").send({ name: "Pizza" });
    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/exists/);
  });
});