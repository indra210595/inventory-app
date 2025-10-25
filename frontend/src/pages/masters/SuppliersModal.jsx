import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField
} from "@mui/material";

const SuppliersModal = ({ open, handleClose, onSubmit, editData }) => {
    const [form, setForm] = useState({ 
        name: "" ,
        contact: "",
        address: ""
    });

    // Edit data
    useEffect(() => {
        if (editData) {
            setForm({ 
                name: editData.name || "",
                contact: editData.contact || "",
                address: editData.address || ""
            });
        }else{
            setForm({ 
                name: "",
                contact: "",
                address: ""
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value
        });
    };

    const handleSubmit = () => {
        onSubmit(form);
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>
                {editData ? "Edit Supplier" : "Tambah Supplier"}
            </DialogTitle>

             <DialogContent>
                <TextField
                    label="Nama Supplier"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />
                <TextField
                    label="Email Supplier"
                    name="contact"
                    type="email"
                    value={form.contact}
                    onChange={handleChange}
                    fullWidth
                    margin="dense"
                />
                <TextField
                    label="Alamat Supplier"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    rows={4}
                    margin="dense"
                />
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

export default SuppliersModal;