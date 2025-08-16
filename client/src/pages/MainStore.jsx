import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import NavBar from "../components/NavBar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { fetchRam, fetchCPU, fetchPC, fetchLaptop, fetchMainboard, fetchVGA, fetchScreen, fetchGear } from "../services/api.js";
import "../style/MainStore.css";

const MainStore = () => {
    const [cpuProducts, setCpuProducts] = useState([]);
    const [ramProducts, setRamProducts] = useState([]);
    const [pcProducts, setPcProducts] = useState([]);
    const [laptopProducts, setLaptopProducts] = useState([]);
    const [mainProducts, setMainProducts] = useState([]);
    const [vgaProducts, setVgaProducts] = useState([]);
    const [screenProducts, setScreenProducts] = useState([]);
    const [gearProducts, setGearProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCPU()
          .then((data) => setCpuProducts(data))
          .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchRam()
            .then((data) => setRamProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchPC()
            .then((data) => setPcProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchLaptop()
            .then((data) => setLaptopProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchVGA()
            .then((data) => setVgaProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchMainboard()
            .then((data) => setMainProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchScreen()
            .then((data) => setScreenProducts(data))
            .catch((error) => setError(error));
    },  []);
    useEffect(() => {
        fetchGear()
            .then((data) => setGearProducts(data))
            .catch((error) => setError(error));
    },  []);

    useEffect(() => {
        if (
          cpuProducts.length === 0 &&
          ramProducts.length === 0 &&
          pcProducts.length === 0 &&
          laptopProducts.length === 0 &&
          mainProducts.length === 0 &&
          vgaProducts.length === 0 &&
          screenProducts.length === 0 &&
          gearProducts.length === 0
        ) {
          setLoading(true);
        } else {
          setLoading(false);
        }
    }, [cpuProducts, ramProducts, pcProducts, laptopProducts, mainProducts, vgaProducts, screenProducts, gearProducts]);
        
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
            <div className="offer">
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
                <Link to=""> See All +</Link>
            </div>

            <div className="main-content">
                {/* 1 */}
                <div className="groupProducts">
                    <img src="./advertisment/pc.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">PC</div>
                            <div className="type"> PC FOR RENT</div>
                            <div className="type"> PC SERVER</div>
                        </div>
                        <Link to="/pc"> SEE ALL+</Link>
                    </div>
                    <div className="productBox">
                        <div className="product-grid"> 
                        {pcProducts.length > 0 ? (
                            pcProducts.map((product) => (
                                <ProductCard key={product.MaSanPham} product={product} />
                            ))
                            ) : (
                            <p>No PCs available.</p>
                        )}
                        </div>
                    </div>
                </div>
                {/* 2 */}
                <div className="groupProducts">
                    <img src="./advertisment/laptop.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">LAPTOP</div>
                            <div className="type"> LAPTOP FOR STUDY</div>
                            <div className="type"> LAPTOP GAMING</div>
                        </div>
                        <Link to="/laptop"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {laptopProducts.length > 0 ? (
                                laptopProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No Laptops available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 3 */}
                <div className="groupProducts">
                    <img src="./advertisment/cpu.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">CPU</div>
                            <div className="type"> INTEL CORE I5</div>
                            <div className="type"> AMD RYZEN 3</div>
                        </div>
                        <Link to="/cpu"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {cpuProducts.length > 0 ? (
                                cpuProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No CPUs available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 4 */}
                <div className="groupProducts">
                    <img src="./advertisment/main.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">MAIN</div>
                            <div className="type"> MAINBOARD ASUS</div>
                            <div className="type"> MAINBOARD INTEL</div>
                        </div>
                        <Link to="/main"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {mainProducts.length > 0 ? (
                                mainProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No MainBoards available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 5 */}
                <div className="groupProducts">
                    <img src="./advertisment/ram.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">RAM</div>
                            <div className="type">RAM CORSAIR</div>
                            <div className="type">RAM KINGSTON</div>
                        </div>
                        <Link to="/ram"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {ramProducts.length > 0 ? (
                                ramProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No Rams available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 6 */}
                <div className="groupProducts">
                    <img src="./advertisment/vga.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">VGA</div>
                            <div className="type">NVIDIA 4000 SERIES</div>
                            <div className="type">AMD RX 7000 SERIES</div>
                        </div>
                        <Link to="/vga"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {vgaProducts.length > 0 ? (
                                vgaProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No VGAs available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 7 */}
                <div className="groupProducts">
                    <img src="./advertisment/screen.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">SCREEN</div>
                            <div className="type"> MSI SCREEN</div>
                            <div className="type"> LG SCREEN</div>
                        </div>
                        <Link to="/screen"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {screenProducts.length > 0 ? (
                                screenProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No Screens available.</p>
                            )}
                        </div>
                    </div>
                </div>
                {/* 8 */}
                <div className="groupProducts">
                    <img src="./advertisment/gear.png"/>
                    <div className="boxHeader">
                        <div className="Selection">
                            <div className="groupTitle">GEAR</div>
                            <div className="type"> MOUSE</div>
                            <div className="type"> KEYBOARD</div>
                        </div>
                        <Link to="/gear"> SEE ALL+</Link>
                    </div>
                    <div  className="productBox">
                        <div className="product-grid"> 
                            {gearProducts.length > 0 ? (
                                gearProducts.map((product) => (
                                    <ProductCard key={product.MaSanPham} product={product} />
                                ))
                                ) : (
                                <p>No Gears available.</p>
                            )}
                        </div>
                    </div>
                </div>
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

export default MainStore;