import { Router } from "express";
import { prisma } from "../db/prisma";
import { object, string } from "valibot";

const router = Router();
const schema = object({
  name: string()
});

router.post("/", async (req, res) => {
  try {
    const result = schema._parse(req.body);
    if (result.issues) {
      
      res.status(400).json({ message: "invalid input", issues: result.issues });
      return;
    }

    const data = result.output as { name: string };
    const r = await prisma.category.upsert({
      where: { category_id: 0 },
      update: {},
      create: { name: data.name }
    });

    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.get("/", async (_, res) => {
  const r = await prisma.category.findMany();
  res.json(r);
});
router.put("/:id", async (req, res) => {
  try {
    const result = schema._parse(req.body);
    if (result.issues) {
      res.status(400).json({ message: "invalid input", issues: result.issues });
      return;
    }
    const data = result.output as { name: string };
    const r = await prisma.category.update({
      where: { category_id: Number(req.params.id) },
      data: { name: data.name }
    });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const r = await prisma.category.delete({
      where: { category_id: Number(req.params.id) }
    });
    res.json(r);
  } catch (e) {
    res.status(400).json(e);
  }
});

export default router;
