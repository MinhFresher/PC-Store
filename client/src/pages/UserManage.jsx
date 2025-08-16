import { useEffect, useState} from "react";
import "../style/Dashboard.css"
import { Link } from "react-router-dom";
import { getAllUsers, createUser, updateUser, deleteUser } from "../services/api";
import "../style/UserManage.css";

const UserManage = () => {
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

    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        HoTen: "",
        Email: "",
        MatKhau: "",
        SoDienThoai: "",
        DiaChi: "",
        VaiTro: "",
        NgayTao:""
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await getAllUsers();
            setUsers(data);
        } catch (error) {
            console.error("❌ Error fetching users:", error);
        }
    };

    // Handle Form Input Changes
    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateUser(editingId, formData);
                alert("✅ User updated successfully!");
            } else {
                await createUser(formData);
                alert("✅ User added successfully!");
            }
            setFormData({ HoTen: "", Email: "", MatKhau: "", SoDienThoai: "", DiaChi: "", VaiTro: "" });
            setEditingId(null);
            fetchUsers();
        } catch (error) {
            console.error("❌ Error adding/updating user:", error);
            alert("❌ Failed to save user.");
        }
    };

    const handleDelete = async (id) => {
        if (confirm("❗ Are you sure you want to delete this user?")) {
            try {
                await deleteUser(id);
                alert("✅ User deleted successfully!");
                fetchUsers();
            } catch (error) {
                console.error("❌ Error deleting user:", error);
                alert("❌ Failed to delete user.");
            }
        }
    };

    const handleEdit = (user) => {
        setFormData(user);
        setEditingId(user.MaNguoiDung);
    };

    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(10); 
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = users.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(users.length / productsPerPage);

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
                <h2>User Management</h2>
                
                <div className="ob-detail">
                    <div className="manage-detail">
                        <img src="/icon/user.png" />
                        <p> Total User</p>
                        <p className="bold"> 50</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/user.png" />
                        <p> New User </p>
                        <p className="bold"> 6</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/user.png" />
                        <p> User Lost</p>
                        <p className="bold">3</p>
                    </div>
                    
                </div>

                <form className="form-product" onSubmit={handleSubmit}>
                    <div className="info-input">
                        <input type="text" name="HoTen" placeholder="User Name" value={formData.HoTen} onChange={handleInputChange} required />
                        <input type="email" name="Email" placeholder="Email" value={formData.Email} onChange={handleInputChange} required />
                        <input type="password" name="MatKhau" placeholder="Password" value={formData.MatKhau} onChange={handleInputChange} required />
                        <input type="number" name="SoDienThoai" placeholder="Phone Number" value={formData.SoDienThoai} onChange={handleInputChange} required />
                        <input type="text" name="DiaChi" placeholder="Address" value={formData.DiaChi} onChange={handleInputChange} required />
                        <input type="text" name="VaiTro" placeholder="User Role" value={formData.VaiTro} onChange={handleInputChange} required />
                    </div>
                    <div className="interaction">
                        <button type="submit">{editingId ? "Update User" : "Add User"}</button>
                        {editingId && <button onClick={() => setEditingId(null)}>Cancel</button>}
                    </div>
                </form>

                <table className="user-table">
                    <thead>
                        <tr>
                            <th>Ho Ten</th>
                            <th>Email</th>
                            <th>So Dien Thoai</th>
                            <th>Dia Chi</th>
                            <th>Vai Tro</th>
                            <th>NgayTao</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentProducts.map((user) => (
                            <tr key={user.MaNguoiDung}>
                                <td>{user.HoTen}</td>
                                <td>{user.Email}</td>
                                <td>{user.SoDienThoai}</td>
                                <td>{user.DiaChi}</td>
                                <td>{user.VaiTro}</td>
                                <td>{user.NgayTao}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => handleEdit(user)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDelete(user.MaNguoiDung)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {totalPages > 1 && ( // Only show pagination if there's more than one page
                    <div className="pagination">
                        <button onClick={goToPrevPage} disabled={currentPage === 1}>
                            &laquo; Previous
                        </button>
                        {/* Optional: Render page number buttons */}
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index + 1}
                                onClick={() => paginate(index + 1)}
                                className={currentPage === index + 1 ? 'active' : ''} // Highlight active page
                            >
                                {index + 1}
                            </button>
                        ))}
                         {/* Simple Page Indicator: <span> Page {currentPage} of {totalPages} </span> */}
                        <button onClick={goToNextPage} disabled={currentPage === totalPages}>
                            Next &raquo;
                        </button>
                    </div>
                )}
            </div>

        </div>
    )
}

export default UserManage;