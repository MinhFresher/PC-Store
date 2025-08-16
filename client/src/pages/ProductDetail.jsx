import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { fetchDetail } from "../services/api.js";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import NavBar from "../components/NavBar.jsx";
import "../style/ProductDetail.css";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const randomViews = Math.floor(Math.random() * 100) + 1;
const randomComment = Math.floor(Math.random() * 100) + 1;

const formatPriceWithDot = (price) => {
  return price
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "."); 
};

const ProductDetail = () => {
  const [detailProducts, setDetailProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleAddToCart = () => {
    if (!product) {
      alert("Product data is not available!");
      return;
    }
    if (product.SoLuongTon <= 0) {
      alert("This product is out of stock!");
      return;
    }
    console.log("Adding to Cart:", product); 
    dispatch(addToCart(product));
    alert(`${product.TenSanPham} has been added to cart!`); 
  };

  // Fetch product details
  useEffect(() => {
    setLoadingProduct(true);
    axios
      .get(`${API_URL}/products/${id}`)
      .then((response) => {
        setProduct(response.data);
        setLoadingProduct(false);
      })
      .catch((error) => {
        setError(error);
        setLoadingProduct(false);
      });
  }, [id]);

  useEffect(() => {
    setLoadingDetails(true);
    fetchDetail()
      .then((data) => {
        setDetailProducts(data);
        setLoadingDetails(false);
      })
      .catch((error) => {
        setError(error);
        setLoadingDetails(false);
      });
  }, []);

  if (loadingProduct || loadingDetails) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading data: {error.message}</p>;
  }

  if (!product) {
    return <p>No product data available.</p>;
  }

  return (
    <div className="body">
      <Header />
      <NavBar />
      
      <div className="product-information">
        <div className="product-image">
          <img className="main-image" src={product.HinhAnh} alt={product.TenSanPham} />
          ----------------------------------
          <div className="small-image">
            <img src={product.HinhAnh} alt={product.TenSanPham} />
            <img src={product.HinhAnh} alt={product.TenSanPham} />
            <img src={product.HinhAnh} alt={product.TenSanPham} />
          </div>
        </div>

        <div className="detail-menu">
          <h1>{product.TenSanPham}</h1>
          <p className="details">
            Lượt xem: {randomViews} | Lượt đánh giá: {randomComment} | Thương hiệu: {product.MaThuongHieu} 
          </p>
          <p className="price">Giá gốc: {formatPriceWithDot(product.GiaBan)}đ</p>
          <p className="price-dis">Giá khuyến mại: {formatPriceWithDot(product.GiaNhap)}đ</p>
          <div className="btn-group">
            <button onClick={handleAddToCart}>Add To Cart</button>
            <button className="order-btn" onClick={handleAddToCart}>Order</button>
          </div>
          <div className="special">
            <h2>🎁Khuyến mại</h2>
            <p>🎁Tặng ngay balo trị giá 2.000.000đ</p>
            <p>🎁Tặng phiếu bảo dưỡng, vệ sinh laptop & PC miễn phí và chọn đời</p>
            <p>🎁Tặng phiếu giảm giá 20% khi mua thêm ssd hoặc ram</p>
          </div>
        </div>

        <div className="voucher">
          <div className="discount">
            <img src="/advertisment/ad1.png" />
          </div>
          <div className="discount">
            <img src="/advertisment/ad2.png" />
          </div>
        </div>
      </div>

      <div className="technical-info">
        <div className="introduce">
          <h1>Mô tả sản phẩm</h1>
          <p className="nameProduct">{product.MoTa}</p>
          <p>
            Đánh giá chi tiết cấu hình PC GVN Intel i9-14900K/ VGA RTX 4080 Super
            Mainboard MSI MEG Z790 ACE DDR5...
          </p>
          <img src={product.HinhAnh} />
          <p>
            RAM Corsair Dominator Platinum 64GB (2x32GB) RGB 6000 DDR5...
          </p>
          <img className="finalAd" src="/advertisment/ad3.png" />
        </div>

        <div className="tech-table">
          <table>
            <thead>
              <tr>
                <th>Thông số</th>
                <th>Giá trị</th>
              </tr>
            </thead>
            <tbody>
              {detailProducts.map((product, index) => (
                <tr key={index}>
                  <td>{product.ThongSo}</td>
                  <td>{product.GiaTri}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;