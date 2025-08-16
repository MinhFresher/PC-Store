import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import NavBar from "../components/NavBar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { fetchMainboards } from "../services/api.js";
import "../style/PcPage.css";
const MainBPage = () => {
    const [mainboardProducts, setMainBoardProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
            fetchMainboards()
              .then((data) => setMainBoardProducts(data))
              .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        if (
          mainboardProducts.length === 0 
        ) {
          setLoading(true);
        } else {
          setLoading(false);
        }
    }, [mainboardProducts]);

    if (loading) {
        return <p>Loading products...</p>;
    }
    
    if (error) {
        return <p>There was an error loading the products: {error.message}</p>;
    }

    return (
        <div className="body">
            <Header/>
            <NavBar/>
            <div className="offer-list">
                <h1>Special Offer</h1>
                <div className="product-offer">
                    <div className="choice">
                        <img src="./productImage/Laptop1.png" />
                        <h5>Laptop HP Victus Gaming </h5>
                        <div className="detail">
                            <div className="price">
                                <h3>15.900.000</h3>
                                <p>in stock</p>
                            </div>
                            <img src="./icon/cart-item.png" />
                        </div>
                    </div>  
                    <div className="choice">
                        <img src="./productImage/Laptop1.png" />
                        <h5>Laptop HP Victus Gaming </h5>
                        <div className="detail">
                            <div className="price">
                                <h3>15.900.000</h3>
                                <p>in stock</p>
                            </div>
                            <img src="./icon/cart-item.png" />
                        </div>
                    </div>  
                    <div className="choice">
                        <img src="./productImage/Laptop1.png" />
                        <h5>Laptop HP Victus Gaming </h5>
                        <div className="detail">
                            <div className="price">
                                <h3>15.900.000</h3>
                                <p>in stock</p>
                            </div>
                            <img src="./icon/cart-item.png" />
                        </div>
                    </div>  
                    <div className="choice">
                        <img src="./productImage/Laptop1.png" />
                        <h5>Laptop HP Victus Gaming </h5>
                        <div className="detail">
                            <div className="price">
                                <h3>15.900.000</h3>
                                <p>in stock</p>
                            </div>
                            <img src="./icon/cart-item.png" />
                        </div>
                    </div>  
                    <div className="choice">
                        <img src="./productImage/Laptop1.png" />
                        <h5>Laptop HP Victus Gaming </h5>
                        <div className="detail">
                            <div className="price">
                                <h3>15.900.000</h3>
                                <p>in stock</p>
                            </div>
                            <img src="./icon/cart-item.png" />
                        </div>
                    </div>  
                </div>  
            </div>

            <div className="main-content">
                <div className="select-box">
                    <div className="Brands">
                        <Link>ACER</Link>
                        <Link>ASUS</Link>
                        <Link>LENOVO</Link>
                        <Link>MSI</Link>
                        <Link>DELL</Link>
                    </div>
                    
                    <div className="selections">
                        <div className="choice-line">
                            <h3>Price:</h3>
                            <div className="select-option">10tr - 15tr</div>
                            <div className="select-option">20tr - 30tr</div>
                            <div className="select-option">Over 30tr</div>
                        </div>
                        <div className="choice-line">
                            <h3>Criteria:</h3>
                            <div className="select-option">Study</div>
                            <div className="select-option">Gaming</div>
                            <div className="select-option">Graphic</div>
                        </div>
                        <div className="choice-line">
                            <h3>Arrange:</h3>
                            <div className="select-option">Newest</div>
                            <div className="select-option">Ascending</div>
                            <div className="select-option">Descending</div>
                        </div>
                    </div>
                </div>

                <div className="productBox">
                    <div className="product-grid"> 
                    {mainboardProducts.length > 0 ? (
                        mainboardProducts.map((product) => (
                            <ProductCard key={product.MaSanPham} product={product} />
                        ))
                        ) : (
                        <p>No PCs available.</p>
                    )}
                    </div>
                </div>      
            </div>

            <div className="page-introduce">
                <h1>Laptop</h1>
                <p>
                    Laptop là một cải tiến quan trọng trong công cụ làm việc của những người làm công việc văn phòng, đáp ứng nhu cầu sử dụng máy tính di động. Tuy nhiên, không chỉ giới hạn cho nhân viên văn phòng, laptop còn hữu ích đối với mọi người trong các lĩnh vực khác nhau. Vậy laptop là gì và nó khác với máy tính để bàn như thế nào? Hãy cùng tìm hiểu trong bài viết sau đây.
                    Bạn có biết những lợi ích to lớn mà một chiếc laptop mang lại không? Dưới đây là một số ví dụ điển hình để bạn hiểu rõ hơn về điều này.
                </p>
                <img src="/productImage/Laptop1.png"  />
                <h1>Laptop là gì?</h1>
                <p>
                Laptop hoặc máy tính xách tay là một loại máy tính được thiết kế nhỏ gọn để đáp ứng nhu cầu di động và tiện lợi cho người dùng. Laptop có đầy đủ các thành phần và chức năng tương tự như máy tính để bàn thông thường.
                Laptop là gì?
                Trong thời đại hiện nay, với sự tiến bộ của khoa học, các laptop ngày càng được cải tiến và nâng cấp để đáp ứng nhiều nhu cầu khác nhau của người dùng, bao gồm thiết kế, lập trình, chơi game và nhiều hơn nữa. Một số dòng laptop cao cấp thậm chí được trang bị màn hình cảm ứng tiện lợi, một điểm mạnh so với máy tính để bàn truyền thống.
                </p>
            </div>

            <div className="most-contribute">

                <div className="logo">
                    <img src="/BrighterLogo.png"/>
                </div>

                <div className="divLayout">
                    <div className="Customer">
                        <h1>Loyal Customer</h1>
                        <div className="cusImage">
                            <img src="/Customer.png" />
                            <img src="/Customer.png" />
                            <img src="/Customer.png" />
                        </div>
                        <h3>Thank you for the contribution</h3>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}
export default MainBPage;