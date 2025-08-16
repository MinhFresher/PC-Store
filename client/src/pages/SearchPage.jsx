import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { getAllProducts} from "../services/api";
import "../style/SearchPage.css";
import ProductCard from "../components/ProductCard.jsx";

const SearchPage = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getAllProducts();
                setProducts(data);
            } catch (error) {
                console.error("❌ Error fetching products:", error);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        if (searchTerm.trim() !== "") {
            const results = products.filter((product) =>
                product.TenSanPham.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(results);
        } else {
            setFilteredProducts([]);
        }
    }, [searchTerm, products]);

    return (
        <div className="body">
            <Header/>
            <div className="search-content">
                <img className="gif-cute"src="/search.gif" />
                <h2>Enter The product you want to find!</h2>

                <div className="search-section">
                    <input
                        type="text"
                        placeholder="Enter the product name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                    
                <div className="results-section">
                    {searchTerm && filteredProducts.length === 0 && (
                        <p>No products found.</p>
                    )}

                    <div className="product-list">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.MaSanPham} product={product} />
                        ))}
                    </div>
                </div>
            </div>

            <Footer/>
        </div>
    )
};

export default SearchPage;