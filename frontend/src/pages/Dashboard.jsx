import React, { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
} from "@mui/material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import axios from "axios";

export default function Dashboard(){
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalSuppliers: 0,
        totalTransactions: 0,
    });
    const [transactionSummary, setTransactionSummary] = useState([]);
    const [lowStock, setLowStock] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                const [ productRes, supplierRes, transactionRes ] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_API_URL}/products`,{headers: { Authorization: `Bearer ${token}` }}),
                    axios.get(`${import.meta.env.VITE_API_URL}/suppliers`,{headers: { Authorization: `Bearer ${token}` }}),
                    axios.get(`${import.meta.env.VITE_API_URL}/stockTransactions`,{headers: { Authorization: `Bearer ${token}` }}),
                ]);

                const products = productRes.data.data;
                const suppliers = supplierRes.data.data;
                const transactions = transactionRes.data.data;
                
                // Buat cards
                setStats({
                    totalProducts: products.length,
                    totalSuppliers: suppliers.length,
                    totalTransactions: transactions.length
                });

                // Ringkasan transaksi IN/OUT
                const summary = [
                    { type: "IN", count: transactions.filter(t => t.type === "IN").length },
                    { type: "OUT", count: transactions.filter(t => t.type === "OUT").length },
                ];
                setTransactionSummary(summary);

                // Produk stok rendah (misal < 10)
                const low = products.filter(p => p.stock < 10);
                setLowStock(low);
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, []);

    return(
        <Grid container spacing={3}>
            {/* CARDS */}
            <DashboardCard 
                title="Total Produk"
                bgColor="#1976d2"
                total={stats.totalProducts}
            />
            <DashboardCard 
                title="Total Supplier"
                bgColor="#2e7d32"
                total={stats.totalSuppliers}
            />
             <DashboardCard 
                title="Total Transaksi"
                bgColor="#ed6c02"
                total={stats.totalTransactions}
            />

            {/* GRAFIK & TABEL */}
            <Grid size={{ xs: 12, md: 8 }}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Grafik Transaksi IN vs OUT
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={transactionSummary}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="type" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#1976d2" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Produk Stok Rendah
                        </Typography>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nama Produk</TableCell>
                                    <TableCell>Stok</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {lowStock.map((p) => (
                                    <TableRow key={p.id}>
                                        <TableCell>{p.name}</TableCell>
                                        <TableCell>{p.stock}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}