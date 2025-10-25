import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <AppBar
            position="static"
            sx={{
                boxShadow: "none", px: 3, bgcolor: "#1976d2"
            }}
        >
            <Toolbar
                sx={{
                    display:"flex", justifyContent:"space-between"
                }}
            >
                <Typography variant="h6" fontWeight={500}>
                    {/* Inventory Dashboard */}
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleLogout}
                        sx={{ fontWeight: "bold" }}
                    >
                        Logout
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;