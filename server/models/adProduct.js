const { sql, poolPromise } = require("../config/dbconfig");

// ➤ Fetch All Products
exports.getAllProducts = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM SanPham");
    return result.recordset;
};

// ➤ Create Product
exports.createProduct = async (productData) => {
    const pool = await poolPromise;
    const { TenSanPham, MoTa, GiaNhap, GiaBan, SoLuongKho, HinhAnh } = productData;

    const result = await pool.request()
        .input("TenSanPham", sql.NVarChar, TenSanPham)
        .input("MoTa", sql.NVarChar, MoTa)
        .input("GiaNhap", sql.Decimal(15, 2), GiaNhap)
        .input("GiaBan", sql.Decimal(15, 2), GiaBan)
        .input("SoLuongKho", sql.Int, SoLuongKho)
        .input("HinhAnh", sql.NVarChar, HinhAnh)
        .query(`
            INSERT INTO SanPham (TenSanPham, MoTa, GiaNhap, GiaBan, SoLuongKho, HinhAnh)
            VALUES (@TenSanPham, @MoTa, @GiaNhap, @GiaBan, @SoLuongKho, @HinhAnh)
        `);

    return result;
};

// ➤ Update Product
exports.updateProduct = async (id, productData) => {
    const pool = await poolPromise;
    const { TenSanPham, MoTa, GiaNhap, GiaBan, SoLuongKho, HinhAnh } = productData;

    const result = await pool.request()
        .input("id", sql.Int, id)
        .input("TenSanPham", sql.NVarChar, TenSanPham)
        .input("MoTa", sql.NVarChar, MoTa)
        .input("GiaNhap", sql.Decimal(15, 2), GiaNhap)
        .input("GiaBan", sql.Decimal(15, 2), GiaBan)
        .input("SoLuongKho", sql.Int, SoLuongKho)
        .input("HinhAnh", sql.NVarChar, HinhAnh)
        .query(`
            UPDATE SanPham
            SET TenSanPham = @TenSanPham, MoTa = @MoTa, GiaNhap = @GiaNhap, GiaBan = @GiaBan, SoLuongKho = @SoLuongKho, HinhAnh = @HinhAnh
            WHERE MaSanPham = @id
        `);

    return result;
};

// ➤ Delete Product
exports.deleteProduct = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input("id", sql.Int, id)
        .query("DELETE FROM SanPham WHERE MaSanPham = @id");

    return result;
};
