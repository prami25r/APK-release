import { AppError, NotFoundError, BadRequestError, ConflictError } from "../../errors";

describe("errors/index hierarchy", () => {
  test("AppError defaults", () => {
    const e = new AppError("boom");
    expect(e.statusCode).toBe(500);
    expect(e.message).toBe("boom");
  });

  test("NotFoundError", () => {
    const e = new NotFoundError();
    expect(e.statusCode).toBe(404);
  });

  test("BadRequestError", () => {
    const e = new BadRequestError();
    expect(e.statusCode).toBe(400);
  });

  test("ConflictError", () => {
    const e = new ConflictError();
    expect(e.statusCode).toBe(409);
  });
});