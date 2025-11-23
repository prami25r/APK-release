import { Router } from "express";
import { prisma } from "../db/prisma";
import { object, string, number, boolean } from "valibot";

const router = Router();

const schema = object({
  name: string(),
  price: number(),
  is_veg: boolean(),
  is_available: boolean(),
  is_bestseller: boolean(),
  categoryId: number()
});

router.post("/", async (req, res) => {
  try {
    const result = schema._parse(req.body);
    if (result.issues) {
      res.status(400).json({ message: "invalid input", issues: result.issues });
      return;
    }

    const data = result.output as {
      name: string;
      price: number;
      is_veg: boolean;
      is_available: boolean;
      is_bestseller: boolean;
      categoryId: number;
    };

    const r = await prisma.subCategory.create({ data });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.get("/", async (req, res) => {
  const categoryIdParam = req.query.categoryId;

  const r = await prisma.subCategory.findMany({
    where: categoryIdParam ? { categoryId: Number(categoryIdParam) } : {},
    include: { addOns: true }
  });

  res.json(r);
});


router.put("/:id", async (req, res) => {
  try {
    const result = schema._parse(req.body);
    if (result.issues) {
      res.status(400).json({ message: "invalid input", issues: result.issues });
      return;
    }

    const data = result.output;

    const r = await prisma.subCategory.update({
      where: { subcategory_id: Number(req.params.id) },
      data
    });

    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const r = await prisma.subCategory.delete({
      where: { subcategory_id: Number(req.params.id) }
    });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

export default router;
