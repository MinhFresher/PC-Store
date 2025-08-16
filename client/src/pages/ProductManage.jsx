import { useEffect, useState} from "react";
import "../style/Dashboard.css"
import { Link } from "react-router-dom";
import { getAllProducts, createProduct, updateProduct, deleteProduct } from "../services/api";
import "../style/ProductManage.css"
import "../style/Pagination.css"
const ProductManage = () => {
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

    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        TenSanPham: "",
        MoTa: "",
        GiaNhap: "",
        GiaBan: "",
        SoLuongKho: "",
        HinhAnh: "",
        NgayTao:""
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getAllProducts();
            setProducts(data);
        } catch (error) {
            console.error("❌ Error fetching products:", error);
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
                await updateProduct(editingId, formData);
                alert("✅ Product updated successfully!");
            } else {
                await createProduct(formData);
                alert("✅ Product added successfully!");
            }
            setFormData({ TenSanPham: "", MoTa: "", GiaNhap: "", GiaBan: "", SoLuongKho: "", HinhAnh: "" });
            setEditingId(null);
            fetchProducts();
        } catch (error) {
            console.error("❌ Error adding/updating product:", error);
            alert("❌ Failed to save product.");
        }
    };

    const handleDelete = async (id) => {
        if (confirm("❗ Are you sure you want to delete this product?")) {
            try {
                await deleteProduct(id);
                alert("✅ Product deleted successfully!");
                fetchProducts();
            } catch (error) {
                console.error("❌ Error deleting product:", error);
                alert("❌ Failed to delete product.");
            }
        }
    };

    const handleEdit = (product) => {
        setFormData(product);
        setEditingId(product.MaSanPham);
    };
    const formatPriceWithDot = (price) => {
        return price
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };
    
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(10); // Show 10 products per page
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    // Get products for the current page
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(products.length / productsPerPage);

    // --- Change Page Handler ---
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
                <h2>Product Management</h2>

                <div className="ob-detail">
                    <div className="manage-detail">
                        <img src="/icon/product.png" />
                        <p> Total Product</p>
                        <p className="bold"> 281</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/product.png" />
                        <p> New Product </p>
                        <p className="bold"> 10</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/revenue.png" />
                        <p> Highest Price</p>
                        <p className="bold">5000$</p>
                    </div>
                </div>

                <form className="form-product" onSubmit={handleSubmit}>
                    <div className="info-input">
                        <input type="text" name="TenSanPham" placeholder="Product Name" value={formData.TenSanPham} onChange={handleInputChange} required />
                        <input type="text" name="MoTa" placeholder="Description" value={formData.MoTa} onChange={handleInputChange} required />
                        <input type="number" name="GiaNhap" placeholder="Price" value={formData.GiaNhap} onChange={handleInputChange} required />
                        <input type="number" name="GiaBan" placeholder="Sell Price" value={formData.GiaBan} onChange={handleInputChange} required />
                        <input type="number" name="SoLuongKho" placeholder="Stock Quantity" value={formData.SoLuongKho} onChange={handleInputChange} required />
                        <input type="text" name="HinhAnh" placeholder="Image URL" value={formData.HinhAnh} onChange={handleInputChange} required />
                    </div>
                    <div className="interaction">
                        <button type="submit">{editingId ? "Update Product" : "Add Product"}</button>
                        {editingId && <button onClick={() => setEditingId(null)}>Cancel</button>}
                    </div>
                </form>

                <table className="product-table">
                    <thead>
                        
                        <tr>
                            <th>Hinh Anh</th>
                            <th>Ten San Pham</th>
                            <th>Mo Ta</th>
                            <th>Gia Nhap</th>
                            <th>Gia Ban</th>
                            <th>So Luong Kho</th>
                            <th>NgayTao</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        
                        {currentProducts.map((product) => (
                            <tr key={product.MaSanPham}>
                                <td>
                                    <img src={product.HinhAnh || "/default.jpg"} alt="Product" width="50" />
                                </td>
                                <td>{product.TenSanPham}</td>
                                <td>{product.MoTa}</td>
                                <td>{formatPriceWithDot(product.GiaNhap)}đ</td>
                                <td>{formatPriceWithDot(product.GiaBan)} đ</td>
                                <td>{product.SoLuongKho}</td>
                                <td>{product.NgayTao}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => handleEdit(product)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDelete(product.MaSanPham)}>Delete</button>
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

export default ProductManage;