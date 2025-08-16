const express = require("express");
const router = express.Router();
const categorieController = require("../controllers/categoriesController");

// ➤ Product CRUD Routes
router.get("/", categorieController.getAllCategories);
router.post("/create", categorieController.createCategorie);
router.put("/update/:id", categorieController.updateCategorie);
router.delete("/delete/:id",categorieController.deleteCategorie);

module.exports = router;
