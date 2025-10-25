import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AutoForm";
import { registerUser } from "../api/auth";

export default function Register(){
    const navigate = useNavigate();
    const handleRegister = async (form) => {
        try {
            const res = await registerUser({
                name: form.name,
                email: form.email,
                password: form.password
            });
            navigate("/login");
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Terjadi kesalahan. Coba lagi.";
            toast.error(errorMessage);
        }
    };

    return <AuthForm type="register" onSubmit={handleRegister} />;
}