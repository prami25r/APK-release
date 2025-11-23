import express from "express";
import router from "../../routes/subcategory";

const makeRes = () => {
  const res: any = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
};

describe("Route validators", () => {
  test("validateId rejects non-integer", async () => {
    const req: any = { params: { id: "1.5" } };
    const res = makeRes();
    const next = jest.fn();
    const handler: any = (router as any).stack.find((l: any) => l.route && l.route.path === "/items/:id").route.stack[0].handle;
    await handler(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("validateId allows zero when configured", async () => {
    const req: any = { params: { id: "0" } };
    const res = makeRes();
    const next = jest.fn();
    const validateId = (router as any).stack.find((l: any) => l.route && l.route.path === "/items/:id").route.stack[0].handle;
    await validateId(req, res, next);
    // our router uses allowZero for GET by id → expect next called
    expect(next).toHaveBeenCalled();
  });

  test("validateId rejects zero when disallowed", async () => {
    const app = express();
    app.use(express.json());
    app.use("/menu", router);
    const res = await import("supertest").then(({ default: req }) => req(app).put("/menu/items/0").send({ price: 10 }));
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid ID");
  });

  test("validate responds with details on schema error", async () => {
    const app = express();
    app.use(express.json());
    app.use("/menu", router);
    const res = await import("supertest").then(({ default: req }) => req(app).post("/menu/items").send({ name: "A", price: -1 }));
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("details");
  });
});