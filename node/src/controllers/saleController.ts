import { Request, Response } from "express";
import { products } from "../data/productData";
import { calculateSalePrice } from "../utils/pricingUtils";

const DEFAULT_MARKUP_PERCENT = 20;

export const checkoutSale = (req: Request, res: Response) => {
  const { productId, quantity, discount = 10 } = req.body;

  const product = products.find((p) => p.id === productId);

  if (!product) return res.status(404).json({ error: "No Product found" });

  const qty = parseInt(quantity);
  if (isNaN(qty) || qty <= 0) {
    return res.status(400).json({ error: "Invalid quantity" });
  }

  if (qty > product.stock) {
    return res.status(400).json({ error: "Not enough stock" });
  }

  const finalPrice = calculateSalePrice(
    product.price,
    qty,
    DEFAULT_MARKUP_PERCENT,
    discount
  );

  product.stock -= qty;

  res.json({
    message: "Sale completed",
    productId: product.id,
    quantity: qty,
    discountApplied: discount,
    finalPrice,
    updatedStock: product.stock,
  });
};

export const checkoutSaleMultipleProduct = (req: Request, res: Response) => {
  const { items, discount = 10 } = req.body; // items: [{ productId, quantity }]

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Items array is required" });
  }

  let totalPrice = 0;
  const saleDetails: any[] = [];

  for (const { productId, quantity } of items) {
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return res
        .status(404)
        .json({ error: `No product found for ID: ${productId}` });
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      return res
        .status(400)
        .json({ error: `Invalid quantity for product ID: ${productId}` });
    }

    if (qty > product.stock) {
      return res
        .status(400)
        .json({ error: `Not enough stock for product ID: ${productId}` });
    }

    const finalPrice = calculateSalePrice(
      product.price,
      qty,
      DEFAULT_MARKUP_PERCENT,
      discount
    );
    product.stock -= qty;
    totalPrice += finalPrice;

    saleDetails.push({
      productId: product.id,
      quantity: qty,
      discountApplied: discount,
      finalPrice,
      updatedStock: product.stock,
    });
  }

  res.json({
    message: "Sale completed",
    totalPrice,
    discountApplied: discount,
    items: saleDetails,
  });
};
