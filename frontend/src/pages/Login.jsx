import { useNavigate } from "react-router-dom";
import AutoForm from "../components/AutoForm";
import { loginUser } from "../api/auth.js";

export default function Login(){
    const navigate = useNavigate();
    const handleLogin = async (form) => {
        try {
            const res = await loginUser({
                email : form.email,
                password : form.password
            });
            // simpan token ke localStorage dan redirect ke dashboard
            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Email atau password salah";
            toast.error(errorMessage);
        }
    };

    return <AutoForm type={"login"} onSubmit={handleLogin} />;
}
