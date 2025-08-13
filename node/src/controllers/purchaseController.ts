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

export const getProductTotal = (req: Request, res: Response) => {
  const { productId, quantity } = req.body;
  console.log('productId, quantity::: ', productId, quantity);

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ error: "No Product found" });

  const qty = parseInt(quantity);
  if (isNaN(qty) || qty <= 0) {
    return res.status(400).json({ error: "Invalid quantity" });
  }

  res.json({
    result: {
      pricePerProduct: product.price,
      totalPrice: product.price * quantity,
    },
  });
};

export const getProductTotalMultiple = (req: Request, res: Response) => {
  const { items } = req.body; // items: [{ productId, quantity }]

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Items array is required' });
  }

  let grandTotal = 0;
  const productTotals: any[] = [];

  for (const { productId, quantity } of items) {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: `No product found for ID: ${productId}` });
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({ error: `Invalid quantity for product ID: ${productId}` });
    }

    const totalPrice = product.price * qty;
    grandTotal += totalPrice;

    productTotals.push({
      productId: product.id,
      pricePerProduct: product.price,
      quantity: qty,
      totalPrice
    });
  }

  res.json({
    result: {
      grandTotal,
      products: productTotals
    }
  });
};
