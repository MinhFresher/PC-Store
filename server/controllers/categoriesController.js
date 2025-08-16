const Categories = require("../models/categories");

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Categories.getAllCategories();
        res.json(categories);
    } catch (error) {
        console.error("❌ Error fetching categories:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.createCategorie = async (req, res) => {
    try {
        await Categories.createCategories(req.body);
        res.status(201).json({ message: "✅Categories added successfully!" });
    } catch (error) {
        console.error("❌ Error adding categorie:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.updateCategorie = async (req, res) => {
    const { id } = req.params;
    try {
        await Categories.updateCategorie(id, req.body);
        res.json({ message: "✅ Categorie updated successfully!" });
    } catch (error) {
        console.error("❌ Error updating categorie:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.deleteCategorie = async (req, res) => {
    const { id } = req.params;
    try {
        await Product.deleteProduct(id);
        res.json({ message: "✅ Categorie deleted successfully!" });
    } catch (error) {
        console.error("❌ Error deleting categorie:", error);
        res.status(500).json({ message: "Server error!" });
    }
};
