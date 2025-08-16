const OrderModel = require("../models/order")

exports.createOrder = async (req, res) => {
  try {
    const { userId, customerInfo, cartItems, totalAmount } = req.body;
    
    if (!customerInfo.name || !customerInfo.email || !customerInfo.address) {
      return res.status(400).json({ message: "Missing customer details." });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty." });
    }

    const orderId = await OrderModel.createOrder(userId, customerInfo, cartItems, totalAmount);
    res.status(201).json({ message: "Order placed successfully!", orderId });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error });
  }
};


