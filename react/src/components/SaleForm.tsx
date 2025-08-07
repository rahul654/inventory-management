import React, { useState } from 'react';
import { Product } from '../types/Product';
import { checkoutSale } from '../services/api';
import '../styles/common.css';

interface Props {
  products: Product[];
  onUpdate: () => void;
}

const SaleForm: React.FC<Props> = ({ products, onUpdate }) => {
  const [selectedId, setSelectedId] = useState('');
  const [qty, setQty] = useState(1);
  const [discount, setDiscount] = useState(10);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    try {
      const data = await checkoutSale(selectedId, qty, discount);
      setResult(data);
      setError(null);
      onUpdate();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="section">
      <h3>Sale Checkout</h3>

      <div className="input-group">
        <label>Select Product</label>
        <select className="input" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          <option value="">-- Select --</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label>Quantity</label>
        <input className="input" type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} min={1} />
      </div>

      <div className="input-group">
        <label>Discount (%)</label>
        <input
          className="input"
          type="number"
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          min={0}
          max={100}
        />
      </div>

      <button className="button" onClick={handleCheckout} disabled={!selectedId}>
        Checkout
      </button>

      {result && (
        <div className="result-box">
          <p><strong>Sale Completed</strong></p>
          <p>Final Price: Rs {result.finalPrice.toFixed(2)}</p>
          <p>Discount Applied: {result.discountApplied}%</p>
          <p>Updated Stock: {result.updatedStock}</p>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default SaleForm;