import { Link } from "react-router-dom";
import "../style/NavBar.css";

const NavBar = () => {
    return (
        <div className="product-page">
            <Link to="/pc">
                <img src="/icon/pc.png" title="PC" />
                <h4>PC</h4>
            </Link>
            <Link to="/laptop">
                <img src="/icon/laptop.png" title="Laptop" />
                <h4>Laptop</h4>
            </Link>
            <Link to="/cpu">
                <img src="/icon/cpu.png" title="CPU" />
                <h4>CPU</h4>
            </Link>
            <Link to="/ram">
                <img src="/icon/ram.png" title="Ram" />
                <h4>Ram</h4>
            </Link>
            <Link to="/vga">
                <img src="/icon/vga.png" title="VGA" />
                <h4>VGA</h4>
            </Link>
            <Link to="/motherboard">
                <img src="/icon/motherboard.png" title="Main" />
                <h4>MainBoard</h4>
            </Link>
            <Link to="/screen">
                <img src="/icon/Screen.png" title="Screen" />
                <h4>Screen</h4>
            </Link>
            <Link to="/cooler">
                <img src="/icon/cooler.png" title="Cooler" />
                <h4>Radiator</h4>
            </Link>
            <Link to="/gear">
                <img src="/icon/gear.png" title="Gaming gear" />
                <h4>Gear</h4>
            </Link>
        </div>
    );
};



export default NavBar;
