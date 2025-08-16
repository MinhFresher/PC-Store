const express = require("express");
const router = express.Router();
const orderController = require("../controllers/adOrderController");

router.get("/", orderController.getAllOrders);
router.post("/create", orderController.createAdOrder);
router.put("/update/:id", orderController.updateOrder);
router.delete("/delete/:id", orderController.deleteOrder);

module.exports = router;
