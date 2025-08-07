import { Request, Response } from "express";
import { products } from "../data/productData";

export const purchaseProduct = (req: Request, res: Response) => {
  const { productId, quantity } = req.body;

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ error: "No Product found" });

  const qty = parseInt(quantity);
  if (isNaN(qty) || qty <= 0) {
    return res.status(400).json({ error: "Invalid quantity" });
  }

  product.stock += qty;

  res.json({
    message: "Purchase successful",
    updatedProduct: product,
  });
};