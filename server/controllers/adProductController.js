const Product = require("../models/adProduct");

// ➤ Get All Products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.getAllProducts();
        res.json(products);
    } catch (error) {
        console.error("❌ Error fetching products:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

// ➤ Create Product
exports.createProduct = async (req, res) => {
    try {
        await Product.createProduct(req.body);
        res.status(201).json({ message: "✅ Product added successfully!" });
    } catch (error) {
        console.error("❌ Error adding product:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

// ➤ Update Product
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await Product.updateProduct(id, req.body);
        res.json({ message: "✅ Product updated successfully!" });
    } catch (error) {
        console.error("❌ Error updating product:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

// ➤ Delete Product
exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await Product.deleteProduct(id);
        res.json({ message: "✅ Product deleted successfully!" });
    } catch (error) {
        console.error("❌ Error deleting product:", error);
        res.status(500).json({ message: "Server error!" });
    }
};
