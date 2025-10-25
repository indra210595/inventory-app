// Kalau gak ada token → langsung diarahkan ke halaman login.
import { Navigate } from "react-router-dom";
import {jwtDecode }from "jwt-decode";
import { toast } from "react-toastify";

export default function ProtectRoute({children}){
    const token = localStorage.getItem("token");
    // kalo gak ada token
    if(!token){
        return <Navigate to="/login" replace />;
    }

    try {
        // decode token
        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000; // waktu sekarang / detik

        // kalo token expired
        if (decoded.exp < currentTime){
            toast.error("Sesi login telah berakhir!");
            localStorage.removeItem("token"); // hapus token
            return <Navigate to="/login" replace />; // balik ke halaman login
        }
    } catch (err) {
        // kalo token invalid / rusak
        localStorage.removeItem("token");
        return <Navigate to="/login" replace />;
    }

    // kalau aman
    return children;
}