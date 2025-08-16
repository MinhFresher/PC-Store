import { useNavigate } from "react-router-dom";
import "../style/Logout.css"
const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear token and user data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    navigate("/login"); 
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
       Logout
    </button>
  );
};

export default Logout;
