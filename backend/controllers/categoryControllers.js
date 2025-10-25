import pool from "../config/db.js";
import { categorySchema } from "../validations/categoryValidation.js";

// get all categories
export const getCategories = async (req, res) => {
    try {
        const result = await pool.query("select * from categories order by name asc");
        return res.json({
            data : result.rows
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

// get by id category
export const getCategoryById = async (req, res) => {
    const {id} = req.params;
    try {
        const result = await pool.query("select * from categories where id = $1", [id]);
        if (result.rows.length === 0){
            return res.status(404).json({
                message : "Data tidak ada!"
            });
        };

        res.json({
            data : result.rows[0]
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

// create category
export const createCategory = async (req, res) => {
    const {error} = categorySchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {name} = req.body;
    try {
        const result = await pool.query(
            "insert into categories (name) values ($1) returning *",
            [name]
        );
        res.json({
            message : "Data berhasil disimpan!",
            data : result.rows[0]
        });
    } catch (err) {
        res.status(500).json({
            message : err.message
        });
    }
};

// update category
export const updateCategory = async (req, res) => {
    const {error} = categorySchema.validate(req.body);
    if(error){
        return res.status(400).json({
            message : error.details[0].message
        });
    };
    const {id} = req.params;
    const {name} = req.body;
    try {
        const result = await pool.query(
            "update categories set name = $1 where id = $2 returning *",
            [name, id]
        );
        if(result.rows.length === 0){
            return res.status(404).json({
                message : "Data tidak ada!"
            });
        };

        res.json({
            message : "Data berhasil diubah!",
            data : result.rows[0]
        })
    } catch (err) {
        res.status(500).json({
            message : err.message
        })
    }
};

// delete category
export const deleteCategory = async (req, res) => {
    const {id} = req.params;
    try {
        const result = await pool.query(
            "delete from categories where id = $1 returning *",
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