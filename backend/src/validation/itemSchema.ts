import { object, string, number, boolean } from "valibot";

export const itemSchema = object({
name: string(),
price: number(),
is_veg: boolean(),
is_available: boolean(),
is_bestseller: boolean(),
categoryId: number()
});