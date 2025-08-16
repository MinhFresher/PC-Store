const { sql, poolPromise } = require("../config/dbconfig");

const OrderDetailsModel = {
  async addOrderDetails(MaDonHang, items) {
    try {
      const pool = await poolPromise;
      
      for (let item of items) {
        await pool
          .request()
          .input("MaDonHang", sql.Int, MaDonHang)
          .input("MaSanPham", sql.Int, item.MaSanPham)
          .input("SoLuong", sql.Int, item.SoLuong)
          .input("Gia", sql.Decimal, item.Gia)
          .input("DiaChi", sql.NVarChar, item.DiaChi)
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

module.exports = OrderDetailsModel;
