const express = require("express");
const router = express.Router();
const productController = require("../controllers/adProductController");

// ➤ Product CRUD Routes
router.get("/", productController.getAllProducts);
router.post("/create", productController.createProduct);
router.put("/update/:id", productController.updateProduct);
router.delete("/delete/:id", productController.deleteProduct);

module.exports = router;
