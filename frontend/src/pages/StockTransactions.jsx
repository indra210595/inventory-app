import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, Typography, Paper, CircularProgress, Grid, TextField } from "@mui/material";
import {DataGrid} from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import StockTransactionsModal from "./StockTransactionsModal";

const StockTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    // modal
    const [openModal, setOpenModal] = useState(false);
    // filter & search
    const [filteredTransactions, setFilteredTransactions] = useState([]);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");

    const fetchTransactions = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/stockTransactions`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTransactions(res.data.data); // pastikan backend return { data: [...] }
        } catch (err) {
            toast.error("Gagal ambil data transaksi");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

     // handle search filter
    useEffect(() => {
        if (!search) {
            setFilteredTransactions(transactions);
        } else {
            const filtered = transactions.filter((p) =>
                p.product_name.toLowerCase().includes(search.toLowerCase())
            );
            setFilteredTransactions(filtered);
        }
    }, [search, transactions]);

    const columns = [
        { field: "id", headerName: "ID", width: 90 },
        { field: "product_name", headerName: "Produk", flex: 1 },
        { 
            field: "type", 
            headerName: "Tipe", 
            flex: 1,
            renderCell: (params) => (
                <Box
                    sx={{
                        bgcolor: params.value === "IN" ? "success.light" : "error.light",
                        color: "#fff",
                        px: 2,
                        py: 0.5,
                        textAlign: "center",
                        fontWeight: 600,
                        width: 60,
                    }}
                >
                {params.value}
                </Box>
            ),
        },
        { field: "quantity", headerName: "Jumlah", width: 120 },
        { field: "created_at", headerName: "Tanggal", flex: 1 },
        {
            field: "actions",
            headerName: "Aksi",
            width: 150,
            renderCell: (params) => (
                <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(params.row.id)}
                >
                Hapus
                </Button>
            ),
        },
    ];

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
                <CircularProgress />
            </Box>
        );
    }

    
    // Modal
    const handleOpenAdd = () => {
        setOpenModal(true);
    };

    const handleCloseModal = () => setOpenModal(false);

    const handleSubmitForm = async (formData) => {
        try {
            if (!formData.product_id || !formData.type || !formData.quantity)
                return toast.error("Lengkapi semua field");

            const url = `${import.meta.env.VITE_API_URL}/stockTransactions`;

            await axios.post(url, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            toast.success(
                "Transaksi berhasil ditambahkan"
            );

            handleCloseModal();
            fetchTransactions();
        } catch (err) {
            toast.error("Gagal menyimpan Transaksi");
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Yakin mau hapus transaksi ini?")) return;

        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/stockTransactions/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            toast.success("Transaksi berhasil dihapus");
            setTransactions((prev) => prev.filter((t) => t.id !== id)); // langsung update state
        } catch (err) {
            toast.error("Gagal hapus transaksi");
        }
    };

    return (
        <Box p={3}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">Transaksi Stok</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
                    Tambah Transaksi
                </Button>
            </Box>

            <Paper sx={{ p: 2 }}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Typography variant="body1">Total Transaksi: {transactions.length}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            label="Cari produk..."
                            variant="outlined"
                            size="small"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            sx={{ width: 250}}
                        />
                    </Grid>
                </Grid>
                <Grid size={{ xs: 12, md: 12 }}>
                    <DataGrid
                        rows={filteredTransactions}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[5, 10, 20]}
                        autoHeight
                        disableRowSelectionOnClick
                    />
                </Grid>
            </Paper>

            <StockTransactionsModal 
                open={openModal}
                handleClose={handleCloseModal}
                onSubmit={handleSubmitForm}
            />
        </Box>
    );
};

export default StockTransactions;