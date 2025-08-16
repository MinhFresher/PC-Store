import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useEffect, useState } from "react";
import { getOrderHistory } from "../services/api.js"; 
import "../style/Profile.css";

const OrderHistoryPage = () => {
    const [orderHistory, setOrderHistory] = useState([]);
    const [userId, setUserId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleCancelOrder = (orderId) => {
        setOrderHistory((prevHistory) =>
            prevHistory.map((order) =>
                order.MaDonHang === orderId
                    ? { ...order, TrangThai: "Canceled" }
                    : order
            )
        );
        //deleted :)
    };

    useEffect(() => {
        const storedUserId = localStorage.getItem("userId");
        console.log("🔍 Retrieved userId in Order History:", storedUserId);

        if (storedUserId) {
            setUserId(Number(storedUserId));
        } else {
            console.warn("❗ No userId found in localStorage.");
        }
    }, []);

    useEffect(() => {
        if (userId) {
            console.log("✅ Fetching order history for userId:", userId);
            const fetchOrderHistory = async () => {
                setLoading(true);
                try {
                    const orders = await getOrderHistory(userId);
                    console.log("✅ Fetched orders:", orders);
                    setOrderHistory(orders);
                } catch (error) {
                    console.error("❌ Error fetching order history:", error);
                    setError("There is no order");
                } finally {
                    setLoading(false);
                }
            };
            fetchOrderHistory();
        }
    }, [userId]);

    return (
        <div className="body">
            <Header />
            <div className="profile-management">
                <div className="user-taskbar">
                    <Link to="/profile">User's Information</Link>
                    <Link to="/profile/order-history">Order History</Link>
                </div>

                <div className="order-history-container">
                    <h1>📜 Order History</h1>

                    {loading && <p>Loading...</p>}
                    {error && <p className="error-message">{error}</p>}

                    {!loading && !error && orderHistory.length === 0 && <p>No orders found.</p>}

                    {!loading && orderHistory.length > 0 && (
                        <table className="order-table">
                            <thead>
                                <tr>
                                    <th>Order Date</th>
                                    <th>Address</th>
                                    <th>Status</th>
                                    <th>Total Amount</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {orderHistory.map((order) => (
                                    <tr key={order.MaDonHang}>
                                        <td>{new Date(order.NgayTao).toLocaleDateString()}</td>
                                        <td>{order.DiaChi || "N/A"}</td>
                                        <td>{order.TrangThai}</td>
                                        <td>{order.TongTien.toLocaleString()}đ</td>
                                        <td>
                                            {order.TrangThai !== "Canceled" ? (
                                                <button onClick={() => handleCancelOrder(order.MaDonHang)}>
                                                    Cancel
                                                </button>
                                            ) : (
                                                <span style={{ color: "red" }}>Canceled</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default OrderHistoryPage;
