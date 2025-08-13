import express from 'express';
import cors from 'cors';
import morgan from "morgan";
import logger from "./utils/logger";
import { getProducts } from './controllers/productController';
import { purchaseProduct, getProductTotal, getProductTotalMultiple } from './controllers/purchaseController';
import { checkoutSale, checkoutSaleMultipleProduct } from './controllers/saleController';

const app = express();

app.use(cors());
app.use(
  morgan("common", {
    stream: {
      write: (message) => logger.http(message),
    },
  })
);
app.use(express.json());

const router = express.Router();

router.get('/api/products', getProducts);
router.post('/api/purchase', purchaseProduct);
router.post('/api/get-product-total', getProductTotal);
router.post('/api/get-product-total-multiple', getProductTotalMultiple);
router.post('/api/sales/checkout', checkoutSale);
router.post('/api/sales/checkout-multiple', checkoutSaleMultipleProduct);

app.use('/', router);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});