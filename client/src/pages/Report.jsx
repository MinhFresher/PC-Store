import { useEffect, useState} from "react";
import "../style/Dashboard.css"
import { Link } from "react-router-dom";
import "../style/Report.css"
import { BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Report = () => {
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

    const [userData] = useState([
        { week: "Tuan 1", users: 10 },
        { week: "Tuan 2", users: 15 },
        { week: "Tuan 3", users: 8 },
        { week: "Tuan 4", users: 20 },
        { week: "Tuan 5", users: 12 },
    ]);

    const [productData] = useState([
        { week: "Tuan 1", products: 10 },
        { week: "Tuan 2", products: 25 },
        { week: "Tuan 3", products:5 },
        { week: "Tuan 4", products: 1 },
        { week: "Tuan 5", products: 17 },
    ]);
    
    const [orderData] = useState([
        { week: "Tuan 1", orders: 35, projected: 12 },
        { week: "Tuan 2", orders: 15, projected: 14 },
        { week: "Tuan 3", orders: 8, projected: 10 },
        { week: "Tuan 4", orders: 20, projected: 18 },
        { week: "Tuan 5", orders: 12, projected: 13 },
    ]);

    const [revenueData] = useState([
        { week: "Tuan 1", revenues: 2000, projected: 17 },
        { week: "Tuan 2", revenues: 500, projected: 18 },
        { week: "Tuan 3", revenues: 5000, projected: 12 },
        { week: "Tuan 4", revenues: 200, projected: 11},
        { week: "Tuan 5", revenues: 1200, projected: 13 },
    ]);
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
                    <Link to="categories">Categories</Link>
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
            <div className="report-list">
                <div className="report-chart">
                    <h2>Number of Users Report by Week</h2>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={userData} margin={{ top: 20, right: 5, left: 5, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="users" fill="#8884d8" />
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="report-chart">
                    <h2>Number of Products Report by Week</h2>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={productData} margin={{ top: 20, right: 5, left: 5, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="products" fill="#da4f4f" />
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="report-list1">
                <div className="report-chart">
                    <h2>Total Order Report by Week</h2>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={orderData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="orders" fill="#e5e828" />
                                <Line type="monotone" dataKey="projected" stroke="#ff7300" strokeWidth={3} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="report-chart">
                    <h2>Total Revenue Report by Week</h2>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="revenues" fill="#271ce6" />
                                <Line type="monotone" dataKey="projected" stroke="#ff7300" strokeWidth={3} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Report;