import { useEffect, useState} from "react";
import "../style/Dashboard.css"
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const AdminDashboard = () => {
    const [userRole, setUserRole] = useState("");
    const [username, setUsername] = useState("");
    
    const MostBoughtData = [
        { name: "PC", value: 40 },
        { name: "Laptop", value: 30 },
        { name: "CPU", value: 20 },
        { name: "Mouse", value: 10 },
        { name: "Keyboard", value: 5 }
      ];
      
    const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#d68cf3"];
    
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log(user);
        if (user) {
        setUserRole(user.VaiTro);
        setUsername(user.HoTen);
        }
    }, []);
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

            <div className="observation">

                <div className="ob-detail">
                    <div className="manage-detail">
                        <img src="/icon/product.png" />
                        <p> Total Product</p>
                        <p className="bold"> 281</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/user.png" />
                        <p> Total User </p>
                        <p className="bold"> 50</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/order.png" />
                        <p> Total Order</p>
                        <p className="bold">30</p>
                    </div>
                    <div className="manage-detail">
                        <img src="/icon/revenue.png" />
                        <p> Total Revenue</p>
                        <p className="bold">30000$</p>
                    </div>
                </div>

                <div className="chart-section">
                    <h3>Most Bought Products</h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart >
                        <Pie
                            data={MostBoughtData}
                            cx="50%"
                            cy="50%"
                            outerRadius={150}
                            dataKey="value"
                            label
                        >
                            {MostBoughtData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="watchover">
                    <div className="Salary">
                        <p className="head-name">Total Earning</p>
                        <div className="salary-detail">
                            <img src="/icon/revenue.png" />
                            <p>Revenue today</p>
                            <p>2000$</p>
                        </div>
                        <div className="salary-detail">
                            <p className="revenue-image">💰</p>
                            <p>Revenue Month</p>
                            <p>10500$</p>
                        </div>
                    </div>

                    <div className="Famous">
                        <p className="head-name">Top 3 Contributor</p>
                        <div className="list-contribute">
                            <div className="list-user" >
                                <img src="/Customer.png"/>
                                <p>newguuyy</p>
                            </div>
                            <div className="list-user" >
                                <img src="/Customer.png"/>
                                <p>amanako</p>
                            </div>
                            <div className="list-user" >
                                <img src="/Customer.png"/>
                                <p>Danbane</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default AdminDashboard;