import express from 'express';
import cors from 'cors';
import morgan from "morgan";
import logger from "./utils/logger";
import { getProducts } from './controllers/productController';
import { purchaseProduct } from './controllers/purchaseController';
import { checkoutSale } from './controllers/saleController';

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
router.post('/api/sales/checkout', checkoutSale);

app.use('/', router);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});