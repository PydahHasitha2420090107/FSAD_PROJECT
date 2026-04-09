import { useState } from "react";
import axios from "axios";

function Login() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleLogin = () => {

        if (!name || !email) {
            alert("Enter all fields");
            return;
        }

        axios.post(
            "http://localhost:8081/api/auth/login",
            { name, email },
            { withCredentials: true }
        )
        .then(() => {
            window.location.href = "/dashboard";
        })
        .catch(() => alert("Login failed"));
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    onChange={e => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    onChange={e => setEmail(e.target.value)}
                />

                <button onClick={handleLogin}>
                    Login
                </button>

            </div>

        </div>
    );
}

export default Login;