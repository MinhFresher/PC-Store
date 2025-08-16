import { useState } from "react";
import axios from "axios";
import "../style/Register.css"; // Optional for styling
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const API_URL = "http://localhost:5000/api/auth/register";

const Register = () => {
  const [formData, setFormData] = useState({
    HoTen: "",
    Email: "",
    SoDienThoai: "",
    MatKhau: "",
  });
  const navigate = useNavigate();
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(API_URL, formData);
      alert("🎉 Registration successful!.")
      navigate("/login");
    } catch (error) {
      console.error("❌ Registration Error:", error.response?.data || error.message);
      alert("❌ Registration failed. Try again.");
    }
  };

  return (
    <div className="body-register">
      <div className="register-container">
        <h1>📝 Register</h1>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="HoTen"
            placeholder="Full Name"
            value={formData.HoTen}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="Email"
            placeholder="Email"
            value={formData.Email}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="SoDienThoai"
            placeholder="So Dien Thoai"
            value={formData.SoDienThoai}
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
          <div className="Submit-btn">
            <button type="submit">Register</button>
            <p className="login-path"> Already have account:<Link to="/login"> Login </Link> </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
