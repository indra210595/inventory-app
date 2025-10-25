import pool from "../config/db.js";
import { stockTransactionSchema } from "../validations/stockTransactionValidations.js";

export const getStockTransactionByUser = async (req, res) => {
    try {
        const id = req.user.id;
        const result = await pool.query(
            `SELECT st.*, p.name AS product_name 
            FROM stock_transactions st
            JOIN products p ON st.product_id = p.id
            WHERE st.user_id = $1
            ORDER BY st.created_at DESC`,
            [id]
        );
        // console.log(id);
        return res.json({
            data : result.rows
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

export const createStockTransaction = async(req,res) => {
    const {error} = stockTransactionSchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const userId = req.user.id;
    const {product_id, type, quantity} = req.body;
    try {
        // cek produk
        const product = await pool.query(
            "select * from products where id = $1",
            [product_id]
        );
        if(product.rows.length === 0){
            return res.status(400).json({
                message : "Product not found"
            })
        };   
        // cek stok
        if (type === 'OUT' && product.rows[0].stock < quantity) {
            return res.status(400).json({ message: 'Not enough stock' });
        }

        const result = await pool.query(
            "insert into stock_transactions (product_id, type, quantity, user_id) values ($1, $2, $3, $4) returning *",
            [product_id, type, quantity, userId]
        );

        // upadate stok
        let newStock = product.rows[0].stock;
        if (type === 'IN') newStock += quantity;
        else if (type === 'OUT') newStock -= quantity;
        await pool.query('UPDATE products SET stock = $1 WHERE id = $2', [newStock, product_id]);

        return res.json({
            message : "Transaction recorded successfully",
            data : result.rows[0],
            new_stock: newStock
        })
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

export const deleteStockTransaction = async (req, res) => {
    const { id } = req.params;
    const client = await pool.connect();
    try {
        await client.query("BEGIN");

        const tx = await client.query('SELECT * FROM stock_transactions WHERE id = $1', [id]);
        // kalo transaksi gak ada
        if (tx.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ message: 'Transaction not found' });
        }
        // product
        const t = tx.rows[0];
        const product = await client.query('SELECT * FROM products WHERE id = $1', [t.product_id]);
        // get stock
        let newStock = product.rows[0].stock;
        if (t.type === 'IN') newStock -= t.quantity;
        else if (t.type === 'OUT') newStock += t.quantity;

        await client.query('UPDATE products SET stock = $1 WHERE id = $2', [newStock, t.product_id]);
        await client.query('DELETE FROM stock_transactions WHERE id = $1', [id]);

        await client.query('COMMIT');
        res.json({ message: 'Transaction deleted', new_stock: newStock });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ message: err.message });
    } finally {
        client.release();
    }
};