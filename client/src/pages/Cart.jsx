import { useSelector, useDispatch } from "react-redux";
import Header from "../components/Header.jsx";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../redux/slices/cartSlice";
import "../style/Cart.css"; 
import { Link } from "react-router-dom";


const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const formatPriceWithDot = (price) => {
    return price
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  return (
    <div className="body">
      <Header/>
      <NavBar/>
      <div className="cart-container">
        <h1>🛒 Your Cart</h1>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <table className="cart-table">
            <thead>
              <tr>  
                <th>Product Image</th>      
                <th>Name</th>    
                <th>Price</th>      
                <th>Quanity</th>   
                <th>Total</th>      
                <th></th>     
              </tr>
            </thead>
            
            <tbody>
              {cartItems.map((item) => ( 
                <tr key={item.MaSanPham}>
                  <td>
                    <img 
                      src={item.HinhAnh} 
                      alt={item.TenSanPham}  
                    />
                  </td>
                  <td>{item.TenSanPham}</td>
                  <td>{formatPriceWithDot(item.GiaBan)}d</td>
                  <td>
                    <button className="addminus" onClick={() => dispatch(decreaseQuantity(item.MaSanPham))}>➖</button>
                    <span className="quantity">{item.quantity}</span>
                    <button className="addminus" onClick={() => dispatch(increaseQuantity(item.MaSanPham))}>➕</button>
                  </td>
                  <td>{formatPriceWithDot((item.GiaBan * item.quantity).toFixed(2))}d</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeFromCart(item.MaSanPham))}
                    >
                      <img src="/icon/bin.png" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {cartItems.length > 0 && (
          <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
        )}
      </div>

      <Footer/>
    </div>
  );
};

export default Cart;
