import { Link } from "react-router-dom";
import "../style/Footer.css";

const Footer = () => {
    return (
        <div className="Footer">
            <div className="box">
                <h3>Về DatStudio</h3>
                <Link to="/">Giới thiệu</Link> 
                <Link to="/">Tuyển dụng</Link> 
                <Link to="/">Liên hệ</Link>
            </div>
            <div className="box">
                <h3>Chính sách</h3>
                <Link to="/">Chính sách bảo hành</Link> 
                <Link to="/">Chính sách giao hàng</Link>
                <Link to="/">Chính sách bảo mật</Link> 
            </div>
            <div className="box">
                <h3>Thông tin</h3>
                <Link to="/">Hệ thống cửa hàng</Link> 
                <Link to="/">Hướng dẫn mua hàng</Link> 
                <Link to="/">Hướng dẫn thanh toán</Link> 
                <Link to="/">Dịch vụ vệ sinh miễn phí</Link> 
            </div>
            <div className="box">
                <h3>Hỗ trợ</h3>
                <Link to="/">1900.5301</Link>
                <Link to="/">1900.5302</Link> 
                <Link to="/">1900.5303</Link>
                <Link to="/">cskh@gmail.com</Link> 
            </div>
            <div className="information">
                <h3>Vận chuyển</h3>
                <div className="Delivery-method">
                    <img src="/logobrand/amazon.png" title="method"/>
                    <img src="/logobrand/shopee.png" title="method"/>
                    <img src="/logobrand/ghn.png" title="method"/>
                </div>
                <h3>Thanh toán</h3>
                <div className="payment-method">
                    <div className="cash"><img src="/logobrand/cash.png" title="method"/> Tiền mặt </div>
                    <img src="/logobrand/paypal.png" title="method"/>
                    <img src="/logobrand/visa.png" title="method"/>
                </div>
            </div>
        </div>
    )
}

export default Footer;