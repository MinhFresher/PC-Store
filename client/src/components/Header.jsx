import {Link} from "react-router-dom";
import { useEffect, useState} from "react";
import { useSelector } from "react-redux";

import "../style/Header.css"

const Header = () =>{
    const cartItems = useSelector((state) => state.cart.items);
    const [username, setUsername] = useState("");
    const [userRole, setUserRole] = useState("");
    
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log(user);
        if (user) {
           setUsername(user.HoTen);
           setUserRole(user.VaiTro);
        }
    }, []);

    return (
        <nav>
            <div className="logo">
                <Link to="/"> <img src="/DatStudio.png" title="Logo"/> </Link>
                <h1>DAT STUDIO</h1>
            </div>
            <div className="search-bar">
                <Link to="/search"><input type="text" placeholder="Search... " /></Link>
                <button type="submit"> <img src="/icon/Search.png" title=""/> </button>
            </div>
            <div className="user-task">
                <div className="profile">
                    <img src="/icon/profile.png" title="profile" />
                    {username ? (
                        <Link to="/profile">Welcome, {username}</Link>
                    ) : (
                        <span>Account</span>
                    )}
                </div>
                <div className="Cart">
                    <img src="/icon/cart.png" title="Cart" />
                    {username ? (
                        <Link to="/cart">Your Cart ({cartItems.length})</Link>
                    ) : (
                        <span>Your Cart</span>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Header;