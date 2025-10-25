import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, Typography, Paper, CircularProgress  } from "@mui/material";
import {DataGrid} from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import SuppliersModal from "./SuppliersModal";

const Suppliers = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
     // modal
    const [openModal, setOpenModal] = useState(false);
    const [editData, setEditData] = useState(null);

    const token = localStorage.getItem("token");
    
    const fetchSuppliers = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/suppliers`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setSuppliers(res.data.data);
        } catch (err) {
            toast.error(`Gagal ambil data suppliers: `, err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const columns = [
        { field: "id", headerName: "ID", width: 90 },
        { field: "name", headerName: "Nama Supplier", flex: 1 },
        { field: "contact", headerName: "Email Supplier", flex: 1 },
        { field: "address", headerName: "Alamat Supplier", flex: 1 },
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
            ? `${import.meta.env.VITE_API_URL}/suppliers/${editData.id}`
            : `${import.meta.env.VITE_API_URL}/suppliers`;

            const method = editData ? "put" : "post";

            await axios[method](url, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            toast.success(
                editData ? "Supplier berhasil diperbarui" : "Supplier berhasil ditambahkan"
            );

            handleCloseModal();
            fetchSuppliers();
        } catch (err) {
            toast.error("Gagal menyimpan Supplier");
            console.error(err);
        }
    };

    return (
        <Box p={3}>
            <Box display="flex" justifyContent={"space-between"} alignItems={"center"} mb={2}>
                <Typography variant="h5" >Master Supplier</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
                    Tambah Supplier
                </Button>
            </Box>

             <Paper sx={{ height: 500, p: 2 }}>
                <Typography variant="body1">Total Supplier: {suppliers.length}</Typography>
                <DataGrid
                    rows={suppliers}
                    columns={columns}
                    pageSize={10}
                    getRowId={(row) => row.id}
                />
            </Paper>

            <SuppliersModal  
                open={openModal}
                handleClose={handleCloseModal}
                onSubmit={handleSubmitForm}
                editData={editData}
            />
        </Box>
    );
};

export default Suppliers;