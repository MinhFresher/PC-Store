import { useEffect, useState} from "react";
import "../style/Dashboard.css"
import { Link } from "react-router-dom";
import { getAllOrders,createAdOrder, updateOrder,deleteOrder } from "../services/api";
import "../style/ProductManage.css"

const OrderManage = () => {
    const [userRole, setUserRole] = useState("");
    const [username, setUsername] = useState("");
    
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log(user);
        if (user) {
        setUserRole(user.VaiTro);
        setUsername(user.HoTen);
        }
    }, []);

    const [orders, setOrders] = useState([]);
    const [formData, setFormData] = useState({
        DiaChi: "",
        TongTien: "",
        TrangThai: "",
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const data = await getAllOrders();
            setOrders(data);
        } catch (error) {
            console.error("❌ Error fetching orders:", error);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateOrder(editingId, formData);
                alert("✅Order updated successfully!");
            } else {
                await createAdOrder(formData);
                alert("✅Order added successfully!");
            }
            setFormData({ DiaChi: "", TongTien: "", TrangThai: ""});
            setEditingId(null);
            fetchOrders();
        } catch (error) {
            console.error("❌ Error adding/updating order:", error);
            alert("❌ Failed to save order.");
        }
    };

    const handleDelete = async (id) => {
        if (confirm("❗Are you sure you want to delete this order?")) {
            try {
                await deleteOrder(id);
                alert("✅ Order deleted successfully!");
                fetchOrders();
            } catch (error) {
                console.error("❌ Error deleting order:", error);
                alert("❌ Failed to delete order.");
            }
        }
    };

    const handleEdit = (order) => {
        setFormData(order);
        setEditingId(order.MaDonHang);
    };
    const formatPriceWithDot = (price) => {
        return price
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(10); 
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = orders.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(orders.length / productsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const goToPrevPage = () => {
        setCurrentPage(prev => (prev > 1 ? prev - 1 : prev));
    };

    const goToNextPage = () => {
        setCurrentPage(prev => (prev < totalPages ? prev + 1 : prev));
    };
    return(
        <div className="body">

            <div className="Header">
                <div className="logo">
                    <Link to="/"><img src="/DatStudio.png" /></Link>
                    <p>DAT STUDIO</p>
                </div>

                <div className="profile-image">
                    <img src="/icon/profile.png" />
                    <div className="user-info1">
                        <div className="nameUser">
                            <p >Welcome,</p>
                            <p className='name-log'>{username}</p>
                        </div>
                        <p className="Role">Role: {userRole} </p>
                    </div>
                </div>
            </div>

            <div className="side-bar">
                <div className="item-bar">
                    <img src="/icon/dashboard.png" />
                    <Link to="/dashboard">Dashboard</Link>
                </div>

                <div className="item-bar">
                    <img src="/icon/product.png" />
                    <Link to="/product-manage">Product</Link>
                </div>  

                <div className="item-bar">
                    <img src="/icon/Categories.png" />
                    <Link to="/categories">Categories</Link>
                </div>

                <div className="item-bar">
                    <img src="/icon/order.png"/>
                    <Link to="/order-manage">Order</Link>
                </div>

                <div className="item-bar">
                    <img src="/icon/user.png"/>
                    <Link to="/user-manage">User</Link>
                </div>
                
                <div className="item-bar">
                    <img src="/icon/report.png"/>
                    <Link to="/report">Report</Link>
                </div>
            </div>

            <div className="p-container">
                <h2>Order Management</h2>

                <form className="form-product" onSubmit={handleSubmit}>
                    <div className="info-input">
                        <input 
                            type="text" 
                            name="DiaChi" 
                            placeholder="Dia Chi" 
                            value={formData.DiaChi} 
                            onChange={handleInputChange} 
                            required 
                        />

                        {!editingId && (
                            <>
                                <input 
                                    type="number" 
                                    name="TongTien" 
                                    placeholder="Tong Tien" 
                                    value={formData.TongTien} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </>
                        )}
                        <select  name="TrangThai"  value={formData.TrangThai}  onChange={handleInputChange}  required >
                            <option value="">Trang Thai</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Pending">Pending</option>
                            <option value="Canceled">Canceled</option>
                        </select>
                    </div>

                    <div className="interaction">
                        <button type="submit">{editingId ? "Update Order" : "Add Order"}</button>
                        {editingId && <button type="button" onClick={() => {
                            setEditingId(null);
                            setFormData({ DiaChi: "", TongTien: "", TrangThai: "" });
                        }}>Cancel</button>}
                    </div>
                </form>


                <table className="product-table">
                    <thead>
                        <tr>
                            <th>Dia Chi</th>
                            <th>Tong Tien</th>
                            <th>Trang Thai</th>
                            <th>Loai Don Hang</th>
                            <th>NgayTao</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentProducts.map((order) => (
                            <tr key={order.MaDonHang}>
                                <td>{order.DiaChi}</td>
                                <td>{formatPriceWithDot(order.TongTien)}đ</td>
                                <td>{order.TrangThai}</td>
                                <td>{order.LoaiDonHang}</td>
                                <td>{order.NgayTao}</td>
                                <td className="config-button">
                                    <button className="edit-btn" onClick={() => handleEdit(order)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDelete(order.MaDonHang)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button onClick={goToPrevPage} disabled={currentPage === 1}>
                            &laquo; Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index + 1}
                                onClick={() => paginate(index + 1)}
                                className={currentPage === index + 1 ? 'active' : ''} 
                            >
                                {index + 1}
                            </button>
                        ))}
                        
                        <button onClick={goToNextPage} disabled={currentPage === totalPages}>
                            Next &raquo;
                        </button>
                    </div>
                )}
            </div>

        </div>
    )
}

export default OrderManage;