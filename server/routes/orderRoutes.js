const express = require("express");
const router = express.Router();
const { sql, poolPromise } = require("../config/dbconfig"); 
const OrderModel = require("../models/order");
const OrderDetailsModel = require("../models/orderDetail"); 

//  Place Order
router.post('/create', async (req, res) => {
  try {
    const { MaNguoiDung, DiaChi, totalAmount, items } = req.body;

    if (!MaNguoiDung || !DiaChi || !totalAmount || !items || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const MaDonHang = await OrderModel.createOrder(MaNguoiDung, DiaChi, totalAmount);

    const orderItems = items.map(item => ({
      MaSanPham: item.MaSanPham,
      SoLuong: item.SoLuong,
      Gia: item.Gia,
      DiaChi: DiaChi, 
    }));
    await OrderModel.addOrderDetails(MaDonHang, orderItems);

    res.status(201).json({ MaDonHang });
  } catch (error) {
    console.error(" Error in order creation:", error.stack); // Log full stack trace
    res.status(500).json({ message: error.message || 'Server Error' });
  }
});

router.get("/history/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("userId", sql.Int, userId) // Correct input parameter
      .query(`
        SELECT 
          DonHang.MaDonHang, 
          DonHang.TongTien, 
          DonHang.DiaChi,
          DonHang.TrangThai, 
          DonHang.NgayTao
        FROM DonHang
        WHERE MaNguoiDung = @userId  
        ORDER BY NgayTao DESC
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "No orders found for this user." });
    }

    res.json(result.recordset);
  } catch (error) {
    console.error("❌ Error fetching order history:", error);
    res.status(500).json({ message: "Server error!" });
  }
});

//  GET Order Details by Order ID
router.get("/details/:orderId", async (req, res) => {
  const { orderId } = req.params;

  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("orderId", sql.Int, orderId)
      .query(`
        SELECT 
          CTDH.MaDonHang,
          SP.TenSanPham,
          CTDH.SoLuong,
          CTDH.Gia
        FROM ChiTietDonHang AS CTDH
        INNER JOIN SanPham AS SP ON CTDH.MaSanPham = SP.MaSanPham
        WHERE CTDH.MaDonHang = @orderId
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "No details found for this order." });
    }

    res.json(result.recordset);
  } catch (error) {
    console.error("❌ Error fetching order details:", error);
    res.status(500).json({ message: "Server error!" });
  }
});

// Update Order Status
router.put("/status/:orderId", async (req, res) => {
  const { orderId } = req.params;
  const { TrangThai } = req.body;

  if (!TrangThai) {
    return res.status(400).json({ message: "Order status is required." });
  }

  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("orderId", sql.Int, orderId)
      .input("TrangThai", sql.NVarChar, TrangThai)
      .query(`
        UPDATE DonHang
        SET TrangThai = @TrangThai
        WHERE MaDonHang = @orderId
      `);

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: "Order not found." });
    }

    res.json({ message: `Order status updated to '${TrangThai}'` });
  } catch (error) {
    console.error("❌ Error updating order status:", error);
    res.status(500).json({ message: "Server error!" });
  }
});



module.exports = router;
