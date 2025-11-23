import { isValidName, isValidPrice, isValidPrepTime } from "../../utils/validation";

describe("utils/validation", () => {
  test("isValidName boundaries", () => {
    expect(isValidName("A")).toBe(false);
    expect(isValidName("AB")).toBe(true);
    expect(isValidName("A".repeat(41))).toBe(false);
  });

  test("isValidPrice boundaries", () => {
    expect(isValidPrice(0)).toBe(false);
    expect(isValidPrice(1)).toBe(true);
    expect(isValidPrice(9999)).toBe(true);
    expect(isValidPrice(10000)).toBe(false);
  });

  test("isValidPrepTime boundaries", () => {
    expect(isValidPrepTime(1)).toBe(false);
    expect(isValidPrepTime(2)).toBe(true);
    expect(isValidPrepTime(120)).toBe(true);
    expect(isValidPrepTime(121)).toBe(false);
  });
});