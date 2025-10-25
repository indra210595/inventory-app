import { useState } from "react";
import { TextField, Button, Typography, Box, Link, CircularProgress } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { toast } from "react-toastify";

export default function AutoForm({ type, onSubmit }){
    const isLogin = type === "login";
    const [form, setForm] = useState({name: "", email: "", password: ""});
    // loading
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        toast.dismiss(); // hapus toast sebelumnya
        try {
             const payload = isLogin 
                ? { email: form.email, password: form.password } // login: kirim cuma ini
                : form; // register: kirim semua
            await onSubmit(payload);
            toast.success(`${isLogin ? "Login" : "Register"} berhasil!`);
        } catch (err) {
            const errorMessage = err.response?.data?.message;
            toast.error(errorMessage || isLogin ? "Email atau Password salah!" : "Terjadi kesalahan!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box 
            component="form"
            onSubmit={handleSubmit}
            sx={{ // custom style
                width: 360,
                mx: "auto",
                mt: 10,
                p: 4,
                boxShadow: 3,
                borderRadius: 2,
                backgroundColor: "white"
            }}
        >
            <Typography variant="h5" textAlign="center" mb={3} color="black">
                {isLogin ? "Login" : "Register"}
            </Typography>

            { !isLogin && ( // kalo register
                <TextField 
                    label="Name"
                    name="name"
                    fullWidth
                    margin="normal"
                    onChange={handleChange}
                    disabled={loading}
                />
            )}

            <TextField 
                label="Email"
                name="email"
                fullWidth
                margin="normal"
                onChange={handleChange}
                disabled={loading}
            />

            <TextField 
                label="Password"
                name="password"
                type="password"
                fullWidth
                margin="normal"
                onChange={handleChange}
                disabled={loading}
            />

            <Button 
                type="submit" 
                variant="contained" 
                fullWidth 
                sx={{ mt: 2 }}
                disabled={loading}
            >
                {loading ? <CircularProgress size={24} color="inherit" /> : isLogin ? "Login" : "Register"}
                {/* {isLogin ? "Login" : "Register"} */}
            </Button>

            <Typography variant="body2" mt={2} textAlign={"center"}>
                {isLogin ? (
                    <>
                        <Link component={RouterLink} to={"/register"}>
                            Register
                        </Link>
                    </>
                ) : (
                    <>
                        <Link component={RouterLink} to={"/login"}>
                            Login
                        </Link>
                    </>
                )}
            </Typography>
        </Box>
    );
};