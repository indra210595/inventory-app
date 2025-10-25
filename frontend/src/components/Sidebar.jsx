import { Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
    const location = useLocation();
    const menu = [
        { text: "Dashboard", path: "/dashboard"},
        { text: "Master Kategori", path: "/master/categories"},
        { text: "Master Supplier", path: "/master/suppliers"},
        { text: "Master Barang", path: "/master/products"},
        { text: "Transaksi", path: "/stock_transactions"}
    ];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 220,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: 220,
                    boxSizing: "border-box",
                    bgcolor: "#1e272e",
                    color: "#fff",
                },
            }}
        >
            <Toolbar>
                <Typography variant="h6" noWrap sx={{ mx: "auto", fontWeight: "bold" }}>
                    Inventory
                </Typography>
            </Toolbar>
            <List>
                {menu.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton
                            component={Link}
                            to={item.path}
                            selected={location.pathname === item.path}
                            sx={{
                                color: "#fff",
                                "&.Mui-selected": {
                                    bgcolor: "#0fbcf9",
                                },
                                "&:hover": {
                                    bgcolor: "#0fbcf9",
                                },
                            }}
                        >
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

export default Sidebar;