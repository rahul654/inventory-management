export const calculateSalePrice = (
  basePrice: number,
  quantity: number,
  markupPercent: number,
  discountPercent: number
): number => {
  const markupPrice = basePrice + (basePrice * markupPercent) / 100;
  const priceAfterDiscount = markupPrice - (markupPrice *  discountPercent / 100);
  return priceAfterDiscount * quantity;
};