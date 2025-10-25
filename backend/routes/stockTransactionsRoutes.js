import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { getStockTransactionByUser, createStockTransaction, deleteStockTransaction } from "../controllers/stockTransactionController.js";

const router = express.Router();

router.get("/", verifyToken, getStockTransactionByUser);
router.post("/", verifyToken, createStockTransaction);
router.delete("/:id", verifyToken, deleteStockTransaction);

export default router;