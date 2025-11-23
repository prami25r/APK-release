import logger from "../../utils/logger";

describe("utils/logger", () => {
  test("log messages without throwing", () => {
    expect(() => logger.info("info")) .not.toThrow();
    expect(() => logger.error("error")) .not.toThrow();
  });
});