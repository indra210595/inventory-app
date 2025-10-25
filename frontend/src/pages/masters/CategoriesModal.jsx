import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField
} from "@mui/material";

const CategoryModal = ({ open, handleClose, onSubmit, editData }) => {
    const [form, setForm] = useState({ name: "" });

    // Edit data
    useEffect(() => {
        if (editData) {
            setForm({ name: editData.name || "" })
        }else{
            setForm({ name: "" });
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
                {editData ? "Edit Kategori" : "Tambah Kategori"}
            </DialogTitle>

             <DialogContent>
                <TextField
                    label="Nama Kategori"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    fullWidth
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

export default CategoryModal;