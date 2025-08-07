import { Request, Response } from 'express';
import { products } from '../data/productData';
import { calculateSalePrice } from '../utils/pricingUtils';

const DEFAULT_MARKUP_PERCENT = 20;

export const checkoutSale = (req: Request, res: Response) => {
  const { productId, quantity, discount = 10 } = req.body;

  const product = products.find(p => p.id === productId);

  if (!product) return res.status(404).json({ error: 'No Product found' });

  const qty = parseInt(quantity);
  if (isNaN(qty) || qty <= 0) {
    return res.status(400).json({ error: 'Invalid quantity' });
  }

  if (qty > product.stock) {
    return res.status(400).json({ error: 'Not enough stock' });
  }

  const finalPrice = calculateSalePrice(product.price, qty, DEFAULT_MARKUP_PERCENT, discount);

  product.stock -= qty;

  res.json({
    message: 'Sale completed',
    productId: product.id,
    quantity: qty,
    discountApplied: discount,
    finalPrice,
    updatedStock: product.stock,
  });
};