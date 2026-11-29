import { Router } from "express";
import { createProduct, getProducts, updateProduct } from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.patch("/", updateProduct);


export default router
