import express from "express";
import { getAllSuppliers, getSuppliersById, createSuppliers, updateSuppliers, deleteSuppliers } from "../controllers/suppliersControllers.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getAllSuppliers);
router.get("/:id", verifyToken, getSuppliersById);
router.post("/", verifyToken, createSuppliers);
router.put("/:id", verifyToken, updateSuppliers);
router.delete("/:id", verifyToken, deleteSuppliers);

export default router;