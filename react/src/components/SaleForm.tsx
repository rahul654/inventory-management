import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { checkoutSale, getProductTotalMultiple } from '../services/api';
import '../styles/common.css';

interface Props {
  products: Product[];
  onUpdate: () => void;
}

const SaleForm: React.FC<Props> = ({ products, onUpdate }) => {
  const [selectedId, setSelectedId] = useState('');
  const [qty, setQty] = useState(1);
  const [discount, setDiscount] = useState(10);
  const [productSelected, setproductSelected] = useState({});
  const [productSelectedIds, setproductSelectedIds] = useState<any>([]);
  const [productSelectedIdsToSend, setproductSelectedIdsToSend] = useState<any>([]);
  const [dataOfTotalItem, setDataOfTotalItem] = useState<any>([]);
  console.log('productSelectedIdsToSend::: ', productSelectedIdsToSend);
  console.log('productSelectedIds::: ', productSelectedIds);
  console.log('productSelected::: ', productSelected);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    try {
      const data = await checkoutSale(productSelectedIdsToSend, discount);
      setResult(data);
      setError(null);
      onUpdate();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  useEffect(() => {
    let data:any = [];
    Object.keys(productSelectedIds).forEach(val => {
      data.push({
        productId: val,
        quantity: productSelectedIds[val]
      });
    })
    setproductSelectedIdsToSend(data);
  }, [productSelectedIds])

  const handlegetProductTotalMultiple = async () => {
    const res = await getProductTotalMultiple(productSelectedIdsToSend);
    setDataOfTotalItem(res);
  }

  useEffect(() => {
    handlegetProductTotalMultiple();
  }, [productSelectedIdsToSend])

  

  const handleSelectProduct = async () => {
    console.log('handleSelectProduct::: ');
    try {
      let selectedProduct: any = 1;
      products.forEach(val => {
        if(val.id == selectedId){
          selectedProduct = val.name;
        }
      })

      let dataSelected: any = {
        [`${selectedProduct}`]: qty,
      }
      let dataSelectedId: any = {
        [`${selectedId}`]: qty,
      }

      console.log('dataSelected::: ', dataSelected);

      setproductSelected((prevproductSelected) => {
        return {
          ...prevproductSelected,
          ...dataSelected
        }
      });
      setproductSelectedIds((prevproductSelected: any) => {
        return {
          ...prevproductSelected,
          ...dataSelectedId
        }
      });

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

        {
          Object.keys(productSelected).length ?
      <div style={{margin: 10}}>
        {JSON.stringify(productSelected)}
      </div>: <></>

        }
        {
          Object.keys(productSelected).length ?
      <div style={{margin: 10}}>
        {JSON.stringify(dataOfTotalItem)}
      </div>: <></>

        }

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

      <button className="button" onClick={handleSelectProduct}>
        Select Product
      </button>
      <button className="button" onClick={handleCheckout} disabled={!selectedId}>
        Checkout
      </button>

      {result && (
        <div className="result-box">
          <p><strong>Sale Completed</strong></p>
          {JSON.stringify(result)}
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default SaleForm;