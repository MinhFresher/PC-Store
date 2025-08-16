import { Link } from "react-router-dom";
import "../style/ProductCard.css"
import { useDispatch } from 'react-redux'; 
import { addToCart } from '../redux/slices/cartSlice'; 

const ProductCard = ({ product }) => {
  const dispatch = useDispatch(); // Initialize dispatch

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevents Link navigation when clicking cart icon
    dispatch(addToCart(product));
    alert(`${product.TenSanPham} has been added to cart!`); // Optional feedback
  };
  
  const formatPriceWithDot = (price) => {
    return price
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.MaSanPham}`} style={{ textDecoration: 'none' }}>
        <img src={product.HinhAnh} alt={product.TenSanPham} />
      </Link>
      <h4>{product.TenSanPham}</h4>
      <div className="describe">
        <div className="describe-detail">
          <p className="price"> {formatPriceWithDot(product.GiaNhap)}đ </p>
          <p className="price-dis">{formatPriceWithDot(product.GiaBan)}đ</p>
          <p className="status"> in stock </p>
        </div>
        <img
          src="/icon/cart-item.png"
          title="add to cart"
          onClick={handleAddToCart} 
        />
      </div>
    </div>
  );
};

export default ProductCard;
