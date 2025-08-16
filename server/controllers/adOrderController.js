const Order = require("../models/adOrder");

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.getAllOrders();
        res.json(orders);
    } catch (error) {
        console.error("❌ Error fetching orders:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.createAdOrder = async (req, res) => {
    try {
        await Order.createAdOrder(req.body);
        res.status(201).json({ message: "✅ Order added successfully!" });
    } catch (error) {
        console.error("❌ Error adding order:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.updateOrder = async (req, res) => {
    const { id } = req.params;
    try {
        await Order.updateOrder(id, req.body);
        res.json({ message: "✅ Order updated successfully!" });
    } catch (error) {
        console.error("❌ Error updating order:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.deleteOrder = async (req, res) => {
    const { id } = req.params;
    try {
        await Order.deleteOrder(id);
        res.json({ message: "✅Order deleted successfully!" });
    } catch (error) {
        console.error("❌ Error deleting Order:", error);
        res.status(500).json({ message: "Server error!" });
    }
};
