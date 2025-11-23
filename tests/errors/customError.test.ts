import { CustomError } from "../../errors/customError";

describe("CustomError", () => {
  test("stores message and statusCode", () => {
    const error = new CustomError("boom", 418);

    expect(error.message).toBe("boom");
    expect(error.statusCode).toBe(418);
  });

  test("behaves like a native Error", () => {
    const error = new CustomError("failure", 500);

    expect(error).toBeInstanceOf(CustomError);
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toContain("Error");
    expect(error.stack).toContain("failure");
    expect(() => {
      throw error;
    }).toThrow(CustomError);
  });
});

