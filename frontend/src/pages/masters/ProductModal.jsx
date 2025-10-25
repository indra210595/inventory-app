import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem
} from "@mui/material";
import axios from "axios";

const ProductModal = ({ open, handleClose, onSubmit, editData }) => {
    const [form, setForm] = useState({
        name: "",
        stock: "",
        price: "",
        category_id: "",
        supplier_id: "",
    });

    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const [catRes, supRes] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_API_URL}/categories`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                    axios.get(`${import.meta.env.VITE_API_URL}/suppliers`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                ]);
                setCategories(catRes.data.data);
                setSuppliers(supRes.data.data);
            } catch (err) {
                console.error("Gagal ambil kategori/supplier", err);
            }
        };
        fetchDropdownData();
    }, []);

    // Edit data
    useEffect(() => {
        if (editData) {
            setForm({
                name: editData.name || "",
                price: editData.price || "",
                stock: editData.stock || "",
                category_id: editData.category_id || "",
                supplier_id: editData.supplier_id || "",
            });
        } else {
            setForm({ name: "", price: "", stock: "", category_id: "", supplier_id: "" });
        }
    }, [editData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        onSubmit(form);
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>
                {editData ? "Edit Produk" : "Tambah Produk"}
            </DialogTitle>

             <DialogContent>
                <TextField
                    label="Nama Produk"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />
                <TextField
                    label="Harga"
                    name="price"
                    type="number"
                    value={form.price}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />
                <TextField
                    label="Stok"
                    name="stock"
                    type="number"
                    value={form.stock}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />

                <TextField
                    select
                    label="Kategori"
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                >
                    {categories.map((cat) => (
                        <MenuItem key={cat.id} value={cat.id}>
                            {cat.name}
                        </MenuItem>
                    ))}
                </TextField>

                <TextField
                    select
                    label="Supplier"
                    name="supplier_id"
                    value={form.supplier_id}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                >
                    {suppliers.map((sup) => (
                        <MenuItem key={sup.id} value={sup.id}>
                            {sup.name}
                        </MenuItem>
                    ))}
                </TextField>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} color="secondary">Batal</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    {editData ? "Simpan Perubahan" : "Tambah"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ProductModal;