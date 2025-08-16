const { sql, poolPromise } = require("../config/dbconfig");

exports.getAllOrders = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM DonHang");
    return result.recordset;
};

exports.createAdOrder = async (orderData) => {
    const pool = await poolPromise;
    const { DiaChi, TongTien, TrangThai, LoaiDonHang ="Đơn Nhập" } = orderData;

    const result = await pool.request()
        .input("DiaChi", sql.NVarChar, DiaChi)
        .input("TongTien", sql.Decimal(15, 2), TongTien)
        .input("TrangThai", sql.NVarChar, TrangThai)
        .input("LoaiDonHang", sql.NVarChar, LoaiDonHang)
        .query(`
            INSERT INTO DonHang (DiaChi, TongTien, TrangThai, LoaiDonHang)
            VALUES (@DiaChi, @TongTien, @TrangThai, @LoaiDonHang)
        `);

    return result;
};

exports.updateOrder = async (id, orderData) => {
    const pool = await poolPromise;
    const { DiaChi, TongTien, TrangThai, LoaiDonHang } = orderData;

    const result = await pool.request()
        .input("id", sql.Int, id)
        .input("DiaChi", sql.NVarChar, DiaChi)
        .input("TongTien", sql.Decimal(15, 2), TongTien)
        .input("TrangThai", sql.NVarChar, TrangThai)
        .input("LoaiDonHang", sql.NVarChar, LoaiDonHang)
        .query(`
            UPDATE DonHang
            SET DiaChi = @DiaChi, TongTien = @TongTien, TrangThai = @TrangThai, LoaiDonHang = @LoaiDonHang
            WHERE MaDonHang = @id
        `);

    return result;
};

exports.deleteOrder = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input("id", sql.Int, id)
        .query("DELETE FROM DonHang WHERE MaDonHang = @id");

    return result;
};
