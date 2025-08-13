import axios from 'axios';
import { Product } from '../types/Product';

const API_URL = 'http://localhost:3001/api';

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get(`${API_URL}/products`);
  return res.data;
};

export const purchaseProduct = async (productId: any, quantity: number) => {
  const res = await axios.post(`${API_URL}/purchase`, { productId, quantity });
  return res.data;
};
export const getProductTotal = async (productId: any, quantity: number) => {
  const res = await axios.post(`${API_URL}/get-product-total`, { productId, quantity });
  return res.data;
};
export const getProductTotalMultiple = async (data: any) => {
  console.log('data::: ', data);
  const res = await axios.post(`${API_URL}/get-product-total-multiple`, { items: data });
  return res.data;
};

export const checkoutSale = async (data: any, discount: number) => {
  const res = await axios.post(`${API_URL}/sales/checkout-multiple`, { items: data, discount });
  return res.data;
};