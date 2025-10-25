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

const StockTransactionsModal = ({open, handleClose, onSubmit}) => {
    const [form, setForm] = useState({
        product_id: "",
        type: "",
        quantity: ""
    });

    const [products, setProducts] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const productsRes = await axios.get(`${import.meta.env.VITE_API_URL}/products`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setProducts(productsRes.data.data);
                // console.log(productsRes.data.data);
            } catch (err) {
                console.error("Gagal ambil Products", err);
            }
        };
        fetchDropdownData();
    },[]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        onSubmit(form);
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>
                Tambah Transaksi
            </DialogTitle>

             <DialogContent>
                <TextField
                    select
                    label="Nama Produk"
                    name="product_id"
                    value={form.product_id}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                >
                    {products.map((p) => (
                        <MenuItem key={p.id} value={p.id}>
                            {p.name}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    select
                    label="Tipe Transaksi"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                >
                    <MenuItem value="IN">IN (Masuk)</MenuItem>
                    <MenuItem value="OUT">OUT (Keluar)</MenuItem>
                </TextField>
                <TextField
                    label="Jumlah (Qty)"
                    name="quantity"
                    type="number"
                    value={form.quantity}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} color="secondary">Batal</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    Simpan
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default StockTransactionsModal;