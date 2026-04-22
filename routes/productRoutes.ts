import express from "express";
import {
  createProduct,
  deleteProduct,
  updateProduct,
  getProducts,
  getOneProduct,
} from "../controllers/productController";
import { protect, admin } from "../middleware/authMiddleware";

const productRouter = express.Router();

productRouter.post("/createproduct", protect, admin, createProduct);
productRouter.post("/deleteproduct/:id", protect, admin, deleteProduct);
productRouter.put("/updateproduct/:id", protect, admin, updateProduct);
productRouter.get("/getproducts/", getProducts);
productRouter.get("/getoneproduct/:id", getOneProduct);

export default productRouter;
