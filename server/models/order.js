const { sql, poolPromise } = require("../config/dbconfig");

const OrderModel = {
  async createOrder(MaNguoiDung, DiaChi, TongTien, TrangThai = "Pending") {
    try {
      const pool = await poolPromise;
      const result = await pool
        .request()
        .input("MaNguoiDung", sql.Int, MaNguoiDung)
        .input("TongTien", sql.Decimal, TongTien)
        .input("DiaChi", sql.NVarChar, DiaChi)
        .input("TrangThai", sql.NVarChar, TrangThai)
        .query(
          `INSERT INTO DonHang (MaNguoiDung, TongTien, TrangThai, NgayTao, DiaChi) 
           OUTPUT INSERTED.MaDonHang VALUES (@MaNguoiDung, @TongTien, @TrangThai, GETDATE(), @DiaChi)`
        );

      return result.recordset[0].MaDonHang;
    } catch (error) {
      console.error("❌ Error creating order:", error);
      throw error;
    }
  },

  // Add order details (products inside the order)
  async addOrderDetails(MaDonHang, items) {
    try {
      const pool = await poolPromise;

      for (let item of items) {
        await pool
          .request()
          .input("MaDonHang", sql.Int, MaDonHang)
          .input("MaSanPham", sql.Int, item.MaSanPham)
          .input("DiaChi", sql.NVarChar, item.DiaChi)
          .input("SoLuong", sql.Int, item.SoLuong)
          .input("Gia", sql.Decimal, item.Gia)
          .query(
            `INSERT INTO ChiTietDonHang (MaDonHang, MaSanPham, SoLuong, Gia, DiaChi) 
             VALUES (@MaDonHang, @MaSanPham, @SoLuong, @Gia, @DiaChi)`
          );
      }
      return true;
    } catch (error) {
      console.error("❌ Error adding order details:", error);
      throw error;
    }
  },
};

module.exports = OrderModel;
