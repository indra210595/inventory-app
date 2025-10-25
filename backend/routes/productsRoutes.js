import express from "express";
import { getAllProducts, getProductsById, createProducts, updateProducts, deleteProducts } from "../controllers/productsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getAllProducts);
router.get("/:id", verifyToken, getProductsById);
router.post("/", verifyToken, createProducts);
router.put("/:id", verifyToken, updateProducts);
router.delete("/:id", verifyToken, deleteProducts);

export default router;