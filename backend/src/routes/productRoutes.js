import express from "express";
import { searchProducts } from "../controllers/productController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/search", authMiddleware, searchProducts);

export default router;
