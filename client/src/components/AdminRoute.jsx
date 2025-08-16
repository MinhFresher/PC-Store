import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return user?.VaiTro === "QuanTri" ? children : <Navigate to="/" replace />;
};

export default AdminRoute;
