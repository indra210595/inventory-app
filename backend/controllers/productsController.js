import pool from "../config/db.js";
import { productSchema } from "../validations/productValidations.js";

export const getAllProducts = async (req, res) => {
    try {
        const result = await pool.query(
            "select * from products order by id desc"
        );
        return res.json({
            data : result.rows
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

export const getProductsById = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await pool.query(
            "select * from products where id = $1",
            [id]
        );
        return res.json({
            data : result.rows[0]
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

export const createProducts = async(req,res) => {
    const {error} = productSchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {name, category_id, supplier_id, stock, price} = req.body;
    try {
        // cek nama produk
        const existing = await pool.query(
            "select * from products where name = $1 and category_id = $2",
            [name, category_id]
        );
        if(existing.rows.length > 0){
            return res.status(400).json({
                message : "Product is already exist"
            });
        };
        // cek kategori
        const category = await pool.query(
            "select * from categories where id = $1",
            [category_id]
        );
        if(category.rows.length === 0){
            return res.status(400).json({
                message : "Category not found"
            });
        };
        // validasi stok & harga
        if(price < 0 || stock < 0){
            return res.status(400).json({
                message : "Price and stock must be non-negative"
            });
        };

        const result = await pool.query(
            "insert into products (name, category_id, supplier_id, stock, price) values ($1, $2, $3, $4, $5) returning *",
            [name, category_id, supplier_id, stock, price]
        );
        return res.json({
            message : "Data berhasil disimpan!",
            data : result.rows[0]
        })
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

export const updateProducts = async (req, res) => {
    const {error} = productSchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {id} = req.params;
    const {name, category_id, supplier_id, stock, price} = req.body;
    try {
        // cek nama produk
        const existing = await pool.query(
            "select * from products where name = $1 and category_id = $2",
            [name, category_id]
        );
        if(existing.rows.length > 0){
            return res.status(400).json({
                message : "Product is already exist"
            });
        };
        // cek kategori
        const category = await pool.query(
            "select * from categories where id = $1",
            [category_id]
        );
        if(category.rows.length === 0){
            return res.status(400).json({
                message : "Category not found"
            });
        };
        // validasi stok & harga
        if(price < 0 || stock < 0){
            return res.status(400).json({
                message : "Price and stock must be non-negative"
            });
        };

        const result = await pool.query(
            "update products set name = $1, category_id = $2, supplier_id = $3, stock = $4, price = $5 where id = $6 returning *",
            [name,category_id,supplier_id,stock,price,id]
        );
         if(result.rows.length === 0){
            return res.status(404).json({
                message : "Data tidak ada!"
            });
        };

        return res.json({
            message : "Data berhasil diubah!",
            data : result.rows[0]
        });
    } catch (err) {
         res.status(500).json({
            message : err.message
        });
    }
};

export const deleteProducts = async (req, res) => {
    const {id} = req.params;
    try {
        const result = await pool.query(
            "delete from products where id = $1 returning *",
            [id]
        );
        if (result.rows.length === 0){
            return res.status(404).json({
                message : "Data tidak ada!"
            });
        };

        res.json({
            message : "Data berhasil dihapus"
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};