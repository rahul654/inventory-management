import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { fetchProducts } from '../services/api';
import ProductList from '../components/ProductList';
import PurchaseForm from '../components/PurchaseForm';
import SaleForm from '../components/SaleForm';

const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="dashboard-wrapper">
      <div className="inventory-container">
        <h1>Inventory Dashboard</h1>
        <ProductList products={products} />
        <hr />
        <PurchaseForm products={products} onUpdate={loadProducts} />
        <hr />
        <SaleForm products={products} onUpdate={loadProducts} />
      </div>
    </div>
  );
};

export default Dashboard;
