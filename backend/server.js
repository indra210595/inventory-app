import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from 'morgan';
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import suppliersRoutes from "./routes/suppliersRoutes.js";
import productsRoutes from "./routes/productsRoutes.js";
import stockTransactionRoutes from "./routes/stockTransactionsRoutes.js";

dotenv.config();
const app = express();

app.use(express.json()); // pake json
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// auth routes
app.use("/api/auth", authRoutes);
// category routes
app.use("/api/categories", categoryRoutes);
// suppliers routes
app.use("/api/suppliers", suppliersRoutes);
// products routes
app.use("/api/products", productsRoutes);
// stock transactions routes
app.use("/api/stockTransactions", stockTransactionRoutes);

// test server
app.get('/', async(req, res) => {
    try {
        const result = await pool.query("select now()");
        res.json({
            message : "success",
            data : result.rows[0].now
        });
    } catch (err) {
        res.status(500).json({
            message : "error",
            error : err.message
        })
    }
});

const PORT = process.env.SERVER_PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));