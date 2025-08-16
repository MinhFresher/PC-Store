import { useSelector, useDispatch } from 'react-redux';
import { createOrder } from "../services/api.js";
import { removeFromCart } from '../redux/slices/cartSlice';
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import "../style/Checkout.css";

const Checkout = () => {
    const formatPriceWithDot = (price) => {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    
    const [userId, setUserId] = useState(null);
    useEffect(() => {
        const storedUserId = localStorage.getItem("userId");

        console.log("🔍 Retrieved userId in Checkout:", storedUserId);

        if (storedUserId) {
            setUserId(storedUserId);  
        } else {
            console.warn("❗ No userId found in localStorage.");
        }
    }, []);

    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        email: "",
        address: "",
    });

    const totalAmount = cartItems.reduce((total, item) => total + item.GiaBan * item.quantity, 0);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;

        setCustomerInfo((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handlePlaceOrder = async () => {
        if (!customerInfo.name || !customerInfo.email || !customerInfo.address) {
            alert("❗Please fill in all details.");
            return;
        }

        const orderData = {
          MaNguoiDung: userId, 
          DiaChi: customerInfo.address.trim(),
          TenKhachHang: customerInfo.name,
          Email: customerInfo.email,
          items: cartItems.map((item) => ({
              MaSanPham: item.MaSanPham,
              SoLuong: item.quantity,
              Gia: item.GiaBan,
          })),
          totalAmount,
        };

        console.log("✅ Sending order request:", orderData);

        try {
            const response = await createOrder(orderData);
            alert("🎉 Order placed successfully!");
            cartItems.forEach((item) => dispatch(removeFromCart(item.MaSanPham)));
            console.log("✅ Order response:", response);
        } catch (error) {
            console.error("❌ Error creating order:", {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
            });
            alert("❌ Order failed! Please try again.");
        }
    };

    if (!cartItems) {
        console.error("❌ Cart Items are undefined!");
        return <p>Error: No cart items found!</p>;
    }

    if (cartItems.length === 0) {
        console.warn("⚠️ Cart is empty!");
        return <p>Your cart is empty</p>;
    }

    return (
        <div className="body">
            <Header />

            <h1>Checkout</h1>
            <div className="checkout-content">
                <div className="customer-info">
                    <div className="checkout-details">
                        <h2>Người đặt hàng</h2>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={customerInfo.name}
                            onChange={handleInputChange}
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={customerInfo.email}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="deliver-info">
                        <div className="deliver">
                            <input 
                                type="radio" 
                            />
                            <label htmlFor="delivery"> Giao hàng tận nơi</label>

                            <input 
                                type="radio" 
                            />
                            <label htmlFor="pickup"> Nhận tại cửa hàng</label>
                        </div>

                        <input
                            className="address"
                            type="text"
                            name="address"
                            placeholder="Shipping Address"
                            value={customerInfo.address}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="tax">
                        <h2>Xuất hóa đơn</h2>
                        <input 
                            type="checkbox" 
                        />
                    </div>

                    <div className="payment-method">
                        <select name="paymentMethod">
                            <option value="method1">VISA</option>
                            <option value="method1">Online Banking</option>
                        </select>
                    </div>
                </div>

                <div className="checkout-form">
                    <div className="summary">
                        <h2>Order Summary</h2>
                        {cartItems.map((item) => (
                            <p key={item.MaSanPham}>
                                {item.TenSanPham} x {item.quantity} = {formatPriceWithDot(item.GiaBan * item.quantity)} đ
                            </p>
                        ))}
                        <h3>Total: {formatPriceWithDot(totalAmount)}đ</h3>

                        <button className="place-order-btn" onClick={handlePlaceOrder}>
                            Check out
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Checkout;
