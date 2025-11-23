import { Router } from "express";
import { prisma } from "../db/prisma";
import { object, string, number } from "valibot";

const router = Router();

const schema = object({
  name: string(),
  price: number(),
  subcategoryId: number()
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
      subcategoryId: number;
    };

    const r = await prisma.addOn.create({ data });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.get("/", async (req, res) => {
  const subcategoryIdParam = req.query.subcategoryId;

  const r = await prisma.addOn.findMany({
    where: subcategoryIdParam ? { subcategoryId: Number(subcategoryIdParam) } : {}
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

    const data = result.output as {
      name: string;
      price: number;
      subcategoryId: number;
    };

    const r = await prisma.addOn.update({
      where: { addon_id: Number(req.params.id) },
      data
    });

    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const r = await prisma.addOn.delete({
      where: { addon_id: Number(req.params.id) }
    });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

export default router;
