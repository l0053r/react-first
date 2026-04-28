import { useEffect, useState } from "react"
import apiClient from "../api/axiosInstance";
import './Login.css';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin =  async (e) => {
        e.preventDefault();
        const data = {username, password};
        try{
            const response = await apiClient.post("/auth/login",data);
            login(response.data.accessToken);
            navigate("/dashboard")
        } catch (err){
            alert("Invalid Credentials")
        }        
    }

    return(
        <>
            <div className="login-container">
                <div className="login-card">
                    <h2>Login</h2>
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>User name</label>
                            <input type="text" placeholder="Enter User name" value={username} onChange={(e) => setUsername(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <button type="submit" className="login-button">Sign In</button>
                    </form>
                </div>
            </div>
        </>
    )
}
export default Login;