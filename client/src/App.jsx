import { Routes, Route } from "react-router-dom";
import MainStore from "./pages/MainStore.jsx"
import PcPage from "./pages/PcPage.jsx";
import LaptopPage from "./pages/LaptopPage.jsx";
import CpuPage from "./pages/CpuPage.jsx";
import RamPage from "./pages/RamPage.jsx";
import VgaPage from "./pages/VgaPage.jsx";
import MainBPage from "./pages/MainBPage.jsx";
import ScreenPage from "./pages/ScreenPage.jsx";
import CoolerPage from "./pages/CoolerPage.jsx";
import GearPage from "./pages/GearPage.jsx";
import ProfilePage from "./pages/Profile.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import Checkout from "./pages/Checkout.jsx";
import Register from "./pages/Register";
import Login from "./pages/Login"; 
import OrderHistory from "./pages/OrderHistory.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ProductManage from "./pages/ProductManage.jsx";
import Categories from "./pages/Categories.jsx";
import OrderManage from "./pages/OrderManage.jsx";
import UserManage from "./pages/UserManage.jsx";
import Report from "./pages/Report.jsx";
import {Link} from "react-router-dom";

const App =() => {
    return ( 
        <>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/main" element={<MainStore/>} />
                <Route path="/cart" element={<Cart/>} />
                <Route path="/checkout" element ={<Checkout/>} />
                <Route path="/pc" element={<PcPage/>} />
                <Route path="/laptop" element={<LaptopPage/>} />
                <Route path="/cpu" element={<CpuPage/>} />
                <Route path="/ram" element={<RamPage/>} />
                <Route path="/vga" element={<VgaPage/>} />
                <Route path="/motherboard" element={<MainBPage/>} />
                <Route path="/screen" element={<ScreenPage/>} />
                <Route path="/cooler" element={<CoolerPage/>} />
                <Route path="/gear" element={<GearPage/>} />
                <Route path="/profile" element={<ProfilePage/>} />
                <Route path="/search" element={<SearchPage/>} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/dashboard" element={<AdminDashboard/>} />
                <Route path="/product-manage" element ={<ProductManage/>} />
                <Route path="/categories" element={<Categories/>} />
                <Route path="/order-manage" element={<OrderManage/>} />
                <Route path="/user-manage" element={<UserManage/>} />
                <Route path="/report" element={<Report/>} />
                <Route path="/register" element={<Register/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/profile/order-history" element={<OrderHistory/>} />
            </Routes>
        </>
    )
}

import "./style/Home.css"
import { useEffect, useState} from "react";
import Footer from "./components/Footer.jsx";
import Logout from "./components/Logout.jsx"
const Home = () => {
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
    useEffect(() => {
        // Set background gradient for the body with no-repeat
        document.body.style.background = "radial-gradient(rgb(112, 67, 207), #2D1863, #19083D) no-repeat";
        
        // Add to ensure full coverage
        document.body.style.backgroundAttachment = "fixed";
        document.body.style.backgroundSize = "cover";
        
        // Clean up by removing the background when the component unmounts
        return () => {
          document.body.style.background = '';
          document.body.style.backgroundAttachment = '';
          document.body.style.backgroundSize = '';
        };
    }, []);
    return (
        <div className="homepage">
            <div className="Navigation">
                <div className="logo-home">
                    <Link to="/"> <img src="/DatStudio.png" title="Logo"/> </Link>
                    <h2>DAT STUDIO</h2>
                </div>

                <div className="home-task">
                    <Link to="/main">Store</Link> 
                    <a href="#about"> About </a>
                    <a href="#brand">Brands</a>
                    {userRole === "QuanTri" && <Link to="/dashboard"> Store Management</Link>}
                </div>

                <div className="profile-home">
                    <Link to="/profile">
                        <img src="/icon/profile-home.png" title="profile"/>
                    </Link>
                  
                    <h2>
                        {username ? `Welcome, ${username}` : "Account"}
                    </h2> 
                    {userRole && <span> Role: {userRole}</span>} 
                    {userRole ? (
                        <Logout/>
                        ) : (
                        <Link className="register" to="/Register"> Register</Link>
                    )}
                </div>     
            </div> 
            <div className="main-contents">
                <div className="introduc">
                    <p className="Bold-text"> Welcome to Dat Studio</p>
                    <p> Where your desires are right before your eyes</p>
                    <Link className="button" to="/main">Let's explore!</Link>
                </div>
                <img src="/Home-image.png"  />
            </div>

            <div className="Home-detail" id="about">
                <div className="TotalProduct">
                    <img src="/advertisment/home1.png" />
                    <p>Over 5000+ Products</p>
                </div>
            </div>
            <div className="hot-product">
                <div className="Brand-quote">
                    <p>Well known for high quality products, services</p>
                    <img src="/advertisment/home2.png"  />
                </div>

                <div className="trends">
                    <div>
                        <img src="/productImage/CPU5.png" />
                        <img src="/productImage/CPU6.png" />
                    </div>
                    <p>Trends</p>
                </div>
            </div>

            <h1>Dat Studio Cam kết</h1>
            <div className="Claim">
                <div className="point">
                    <img src="/icon/quality.png"  />
                    <p>Chất lượng đảm bảo</p>
                </div>
                <div className="point">
                    <img src="/icon/fast-delivery.png"  />
                    <p>Giao hàng nhanh chóng</p>
                </div>
                <div className="point">
                    <img src="/icon/24-hours-support.png"  />
                    <p>Hỗ trợ khách hàng 24/7</p>
                </div>         
            </div>
            
            <h1 id="brand">Những thương hiệu đồng hành cùng chúng tôi!</h1>
            <div className="brand-logo">
                <img src="/logobrand/acer.png"  />
                <img src="/logobrand/asus.png"  />
                <img src="/logobrand/msi.png"  />
                <img src="/logobrand/lenonvo.png"  />
            </div>
            <Footer/>
        </div>
    );
}

export default App;
