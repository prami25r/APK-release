import request from "supertest";
import express from "express";
import router from "../../routes/subcategory";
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

describe("MenuController – Conflicts", () => {
  beforeEach(() => jest.clearAllMocks());

  test("POST /menu/items duplicate name → 409", async () => {
    mockMenuService.addItem.mockRejectedValue({ code: "P2002" });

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

    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/duplicate/i);
  });
});