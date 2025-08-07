import axios from 'axios';
import { Product } from '../types/Product';

const API_URL = 'http://localhost:3001/api';

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get(`${API_URL}/products`);
  return res.data;
};

export const purchaseProduct = async (productId: string, quantity: number) => {
  const res = await axios.post(`${API_URL}/purchase`, { productId, quantity });
  return res.data;
};

export const checkoutSale = async (productId: string, quantity: number, discount: number) => {
  const res = await axios.post(`${API_URL}/sales/checkout`, { productId, quantity, discount });
  return res.data;
};