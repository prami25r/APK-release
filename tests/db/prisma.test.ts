describe("db/prisma client init", () => {
  test("constructs PrismaClient with log options", async () => {
    jest.resetModules();
    const captured: any[] = [];
    jest.mock("@prisma/client", () => {
      return {
        PrismaClient: jest.fn().mockImplementation((opts: any) => {
          captured.push(opts);
          return {} as any;
        }),
      };
    });
    const prisma = (await import("../../db/prisma")).default;
    expect(prisma).toBeDefined();
    expect(captured[0].log).toEqual(["query", "info", "warn", "error"]);
  });
});