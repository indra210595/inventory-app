import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, Typography, Paper, CircularProgress, TextField, Grid, autocompleteClasses } from "@mui/material";
import {DataGrid} from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import ProductModal from "./ProductModal";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    // modal
    const [openModal, setOpenModal] = useState(false);
    const [editData, setEditData] = useState(null);
    // filter & search
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");

    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setProducts(res.data.data);
        } catch (err) {
            toast.error(`Gagal ambil data produk: `, err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // handle search filter
    useEffect(() => {
        if (!search) {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter((p) =>
                p.name.toLowerCase().includes(search.toLowerCase())
            );
            setFilteredProducts(filtered);
        }
    }, [search, products]);

    const columns = [
        { field: "id", headerName: "ID", width: 90 },
        { field: "name", headerName: "Nama Produk", flex: 1 },
        { field: "price", headerName: "Harga", flex: 1 },
        { field: "stock", headerName: "Stok", flex: 1 },
        {
            field: "actions",
            headerName: "Aksi",
            width: 150,
            renderCell: (params) => (
                <Button 
                    variant="outlined" 
                    color="primary" 
                    size="small" 
                    onClick={() => handleEdit(params.row)}
                >
                    Edit
                </Button>
            ),
        },
    ];

    if (loading) {
        return(
            <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
                <CircularProgress />
            </Box>
        );
    }

    // Modal
    const handleOpenAdd = () => {
        setEditData(null);
        setOpenModal(true);
    };

    const handleEdit = (row) => {
        setEditData(row);
        setOpenModal(true);
    };

    const handleCloseModal = () => setOpenModal(false);

    const handleSubmitForm = async (formData) => {
        try {
            const url = editData
            ? `${import.meta.env.VITE_API_URL}/products/${editData.id}`
            : `${import.meta.env.VITE_API_URL}/products`;

            const method = editData ? "put" : "post";

            await axios[method](url, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            toast.success(
                editData ? "Produk berhasil diperbarui" : "Produk berhasil ditambahkan"
            );

            handleCloseModal();
            fetchProducts();
        } catch (err) {
            toast.error("Gagal menyimpan produk");
            console.error(err);
        }
    };

    return (
        <Box p={3}>
            <Box display="flex" justifyContent={"space-between"} alignItems={"center"} mb={2}>
                <Typography variant="h5" >Master Produk</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
                    Tambah Produk
                </Button>
            </Box>

             <Paper sx={{ p: 2 }}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Typography variant="body1">Total Produk: {products.length}</Typography>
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
                    <Grid size={{ xs: 12, md: 12 }}>
                        <DataGrid
                            rows={filteredProducts}
                            columns={columns}
                            pageSize={10}
                            rowsPerPageOptions={[5, 10, 20]}
                            autoHeight
                            disableRowSelectionOnClick
                            loading={loading}
                        />
                    </Grid>
                </Grid>
            </Paper>

            <ProductModal
                open={openModal}
                handleClose={handleCloseModal}
                onSubmit={handleSubmitForm}
                editData={editData}
            />
        </Box>
    );
};

export default Products;