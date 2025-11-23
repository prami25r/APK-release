import { safeParse } from "valibot";
import { addItemSchema, updateItemSchema, addOnSchema } from "../../validation/itemSchema";
import { Category, SpiceLevel } from "@prisma/client";

describe("Valibot item schemas", () => {
  test("addItemSchema valid", () => {
    const res = safeParse(addItemSchema, {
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
    expect(res.success).toBe(true);
  });

  test("addItemSchema invalid negative price", () => {
    const res = safeParse(addItemSchema, {
      name: "A",
      category: Category.MAIN_COURSE,
      isVeg: false,
      price: -1,
      prepTime: 10,
      spiceLevel: SpiceLevel.MEDIUM,
    } as any);
    expect(res.success).toBe(false);
  });

  test("addOnSchema invalid > 4 addOns", () => {
    const addOns = new Array(5).fill({ name: "X", price: 1 });
    const res = safeParse(addItemSchema, {
      name: "Pizza",
      category: Category.MAIN_COURSE,
      isVeg: false,
      price: 15,
      prepTime: 10,
      spiceLevel: SpiceLevel.MEDIUM,
      addOns,
    } as any);
    expect(res.success).toBe(false);
  });

  test("updateItemSchema invalid spiceLevel", () => {
    const res = safeParse(updateItemSchema, { spiceLevel: "HOT" } as any);
    expect(res.success).toBe(false);
  });

  test("addOnSchema valid", () => {
    const res = safeParse(addOnSchema, { name: "Cheese", price: 2 });
    expect(res.success).toBe(true);
  });
});