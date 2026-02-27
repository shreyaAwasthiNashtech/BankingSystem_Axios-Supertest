import React, { useState } from "react";
import { login } from "../services/bankingService";

const LoginPage = () => {
  const [username, setUsername] = useState("john");
  const [password, setPassword] = useState("1234");
  const [loading, setLoading] = useState(false);


  const handleLogin = async () => {
    try {
        setLoading(true);
        const data = await login(username, password);

      localStorage.setItem("token", data.token);
      alert("Login successful!");

      window.location.reload();
    } catch {
      alert("Login failed");
    }
    finally {
      setLoading(false);
    }
  };

return (
    <div className="container">
      <h2>🏦 Smart Banking Login</h2>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="primary-btn" onClick={handleLogin}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p style={{ fontSize: "12px", marginTop: "15px" }}>
        Base URL: {import.meta.env.VITE_API_BASE_URL}
      </p>
    </div>
  );
};


export default LoginPage;