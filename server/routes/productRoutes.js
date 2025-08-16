const express = require("express");
const router = express.Router();
const ProductController = require("../controllers/productController");

router.get("/cpu", ProductController.getCPU);
router.get("/cpu10", ProductController.getCPU10);
router.get("/ram", ProductController.getRam);
router.get("/ram10", ProductController.getRam10);
router.get("/ssd", ProductController.getSSD);
router.get("/ssd10", ProductController.getSSD10);
router.get("/vga", ProductController.getVGA);
router.get("/vga10", ProductController.getVGA10);
router.get("/mainboard", ProductController.getMainBoard);
router.get("/mainboard10", ProductController.getMainBoard10);
router.get("/screen", ProductController.getScreen);
router.get("/screen10", ProductController.getScreen10);
router.get("/radiator", ProductController.getRadiator);
router.get("/radiator10", ProductController.getRadiator10);
router.get("/gear", ProductController.getGear);
router.get("/gear10", ProductController.getGear10);
router.get("/pc", ProductController.getPC);
router.get("/pc10", ProductController.getPC10);
router.get("/laptop", ProductController.getLaptop);
router.get("/laptop10", ProductController.getLaptop10);
router.get("/productDetail", ProductController.getDetail);
router.get("/allproducts", ProductController.getProducts);
router.get("/:id", ProductController.getProduct);

module.exports = router;
