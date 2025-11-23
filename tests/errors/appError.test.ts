import { appError } from "../../errors/appError";

describe("errors/appError", () => {
  test("sets status and code", () => {
    const e = new appError("fail", 403);
    expect(e.statusCode).toBe(403);
    expect(e.status).toBe("fail");
    expect(e.isOperational).toBe(true);
  });

  test("handles when captureStackTrace is unavailable", () => {
    const orig = (Error as any).captureStackTrace;
    (Error as any).captureStackTrace = undefined;
    const e = new appError("x", 500);
    expect(e.statusCode).toBe(500);
    (Error as any).captureStackTrace = orig;
  });
});