import pool from "../config/db.js";
import { SupplierSchema } from "../validations/supplierValidations.js";

export const getAllSuppliers = async (req, res) => {
    try {
        const result = await pool.query(
            "select * from suppliers order by name asc"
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

export const getSuppliersById = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await pool.query(
            "select * from suppliers where id = $1",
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

export const createSuppliers = async(req,res) => {
    const {error} = SupplierSchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {name, contact, address} = req.body;
    try {
        const result = await pool.query(
            "insert into suppliers (name, contact, address) values ($1, $2, $3) returning *",
            [name, contact, address]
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

export const updateSuppliers = async (req, res) => {
    const {error} = SupplierSchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {id} = req.params;
    const {name, contact, address} = req.body;
    try {
        const result = await pool.query(
            "update suppliers set name = $1, contact = $2, address = $3 where id = $4 returning *",
            [name,contact,address,id]
        );
         if(result.rows.length === 0){
            return res.status(404).json({
                message : "Data tidak ada!"
            });
        };

        return res.json({
            messge : "Data berhasil diubah!",
            data : result.rows[0]
        });
    } catch (err) {
         res.status(500).json({
            messge : err.messge
        });
    }
};

export const deleteSuppliers = async (req, res) => {
    const {id} = req.params;
    try {
        const result = await pool.query(
            "delete from suppliers where id = $1 returning *",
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
            messge : err.messge
        });
    }
};