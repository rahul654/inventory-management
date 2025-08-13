import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { purchaseProduct, getProductTotal } from '../services/api';
import '../styles/common.css';

interface Props {
  products: Product[];
  onUpdate: () => void;
}

const PurchaseForm: React.FC<Props> = ({ products, onUpdate }) => {
  const [selectedId, setSelectedId] = useState<any>('1');
  const [qty, setQty] = useState(1);
  const [priceofProduct, setpriceofProduct] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handlePurchase = async () => {
    await purchaseProduct(selectedId, qty);
    setQty(1);
    setSelectedId('');
    onUpdate();
  };
  const getInitialValue = async () => {
    const res = await getProductTotal(selectedId, qty);
    console.log('res::: ', res);

    setpriceofProduct(res?.result?.pricePerProduct || 0);
    setTotalPrice(res?.result?.totalPrice || 0);
  };

  useEffect(() => {
    getInitialValue();
  }, [])

  const handleGetProductTotal = async () => {
    console.log('handleGetProductTotal::: ');
    const res = await getProductTotal(selectedId, qty);
    console.log('res::: ', res);

    setpriceofProduct(res?.result?.pricePerProduct || 0);
    setTotalPrice(res?.result?.totalPrice || 0);
  };

  return (
    <div className="section">
      <h3>Purchase Stock</h3>

      <div className="input-group">
        <label>Select Product</label>
        <select className="input" value={selectedId} onChange={(e) => {setSelectedId(e.target.value); handleGetProductTotal()} }>
          <option value="">Select</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
          {products.map((p) => (
            <>
              {p.id != selectedId ?
                <></> : 
                <>
                  <p>
                    Per Quantity Price: {priceofProduct}
                  </p>
                  <p>
                    Total Price : {totalPrice}
                  </p>
                </>
              }
            </>
          ))}
      </div>

      <div className="input-group">
        <label>Quantity</label>
        <input className="input" type="number" value={qty} onChange={(e) => {setQty(Number(e.target.value)); handleGetProductTotal()}} min={1} />
      </div>

      <button className="button" onClick={handlePurchase} disabled={!selectedId}>
        Purchase
      </button>
    </div>
  );
};

export default PurchaseForm;