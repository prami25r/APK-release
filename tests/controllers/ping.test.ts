import request from "supertest";
import app from "../../app";

describe("Health Check", () => {
  test("GET /ping → 200 pong", async () => {
    const res = await request(app).get("/ping");
    expect(res.status).toBe(200);
    expect(res.text).toBe("pong");
  });
});