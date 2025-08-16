import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useEffect, useState } from "react";
import "../style/Profile.css";

const ProfilePage = () =>{
    const [username, setUsername] = useState("");
    const [useremail, setUseremail] = useState("");
    const [userphone, setUserphone] = useState("");
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log(user);
        if (user) {
        setUsername(user.HoTen);
        setUseremail(user.Email);
        setUserphone(user.SoDienThoai);
        }
    }, []);

    return(
        <div className ="body">
            <Header/>
            <div className="profile-management">
                <div className="user-taskbar">
                    <Link to="/profile">User's information</Link>
                    <Link to="/profile/order-history">Order History</Link>
                </div>

                <div className="information-manage">
  
                    <div className="userName">
                        <h3>UserName:</h3>
                        <p> {username}</p>
                    </div>
                    <div className="gender">
                        <h3>Gender: </h3>
                        <input type="radio" name="genders" />
                        <label >Male</label>
                        <input type="radio" name="genders"/>
                        <label >Female</label>
                    </div>
                    <div className="phone">
                        <h3>Phone Number:</h3>
                        <p>{userphone || 'N/A'}</p>
                    </div>
                    <div className="email">
                        <h3>Email:</h3>
                        <p>{useremail || 'N/A'}</p>
                    </div>
                    <div className="save-btn"> 
                        <button className="save" type="submit">Save Change</button>
                    </div>
                </div>
            </div>  
            <Footer/>
        </div>
    )
}

export default ProfilePage;