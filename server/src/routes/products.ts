import { Router } from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

// List active products
router.get("/", async (req, res) => {
  const products = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    include: { variants: true },
    orderBy: { createdAt: "desc" },
  });

  res.json({ products });
});

// Get one product
router.get("/:id", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: { variants: true },
  });

  if (!product || product.status !== "ACTIVE") {
    return res.status(404).json({ error: "Product not found" });
  }

  return res.json({ product });
});

// Create product
router.post("/", authMiddleware, async (req, res) => {
  const schema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    variants: z
      .array(
        z.object({
          sku: z.string().min(1),
          name: z.string().min(1),
          price: z.number().int().positive(),
          attributes: z.record(z.string(), z.any()).optional(),
        }),
      )
      .min(1),
  });

  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ error: result.error.flatten() });
  }

  const product = await prisma.product.create({
    data: {
      name: result.data.name,
      description: result.data.description,
      variants: {
        create: result.data.variants,
      },
    },
    include: { variants: true },
  });

  return res.status(201).json({ product });
});

// Update product
router.put("/:id", authMiddleware, async (req, res) => {
  const schema = z.object({
    name: z.string().min(2).optional(),
    description: z.string().nullable().optional(),
    status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).optional(),
  });

  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ error: result.error.flatten() });
  }

  try {
    const product = await prisma.product.update({
      where: { id: String(req.params.id) },
      data: result.data,
      include: { variants: true },
    });

    return res.json({ product });
  } catch {
    return res.status(404).json({ error: "Product not found" });
  }
});

// Archive product
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const product = await prisma.product.update({
      where: { id: String(req.params.id) },
      data: { status: "ARCHIVED" },
    });

    return res.json({
      message: "Product archived",
      product,
    });
  } catch {
    return res.status(404).json({ error: "Product not found" });
  }
});

export default router;
