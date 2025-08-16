import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../style/Login.css"; 

const API_URL = "http://localhost:5000/api/auth/login";

const Login = () => {
  const [formData, setFormData] = useState({
    Email: "",
    MatKhau: "",
  });

  const navigate = useNavigate(); 

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(API_URL, formData);
      const { token, user, userId } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem('userId', userId);
      console.log("Logged in user:", user);
    } catch (error) {
      console.error(" Login Error:", error.response?.data || error.message);
      alert("Login failed. Check your credentials.");
    }
    navigate('/');
  };

  return (
    <div className="body">
      <div className="login-container">
        <h1>🔒 Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="Email"
            placeholder="Email"
            value={formData.Email}
            onChange={handleInputChange}
            required
          />
          <input
            type="password"
            name="MatKhau"
            placeholder="Password"
            value={formData.MatKhau}
            onChange={handleInputChange}
            required
          />
          <button className="login" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
