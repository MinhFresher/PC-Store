const { sql, poolPromise } = require("../config/dbconfig");

exports.getAllUsers = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM NguoiDung");
    return result.recordset;
};

exports.createUser = async (userData) => {
    const pool = await poolPromise;
    const { HoTen, Email, MatKhau, SoDienThoai, DiaChi, VaiTro } = userData;

    const result = await pool.request()
        .input("HoTen", sql.NVarChar, HoTen)
        .input("Email", sql.NVarChar, Email)
        .input("MatKhau", sql.NVarChar, MatKhau)
        .input("SoDienThoai", sql.NVarChar, SoDienThoai)
        .input("DiaChi", sql.NVarChar, DiaChi)
        .input("VaiTro", sql.NVarChar, VaiTro)
        .query(`
            INSERT INTO NguoiDung (HoTen, Email, MatKhau, SoDienThoai, DiaChi, VaiTro)
            VALUES (@HoTen, @Email, @MatKhau, @SoDienThoai, @DiaChi, @VaiTro)
        `);

    return result;
};

exports.updateUser = async (id, userData) => {
    const pool = await poolPromise;
    const { HoTen, Email, MatKhau, SoDienThoai, DiaChi, VaiTro} = userData;

    const result = await pool.request()
        .input("id", sql.Int, id)
        .input("HoTen", sql.NVarChar, HoTen)
        .input("Email", sql.NVarChar, Email)
        .input("MatKhau", sql.NVarChar, MatKhau)
        .input("SoDienThoai", sql.NVarChar, SoDienThoai)
        .input("DiaChi", sql.NVarChar, DiaChi)
        .input("VaiTro",sql.NVarChar, VaiTro)
        .query(`
            UPDATE NguoiDung
            SET HoTen = @HoTen, Email = @Email, MatKhau = @MatKhau, SoDienThoai = @SoDienThoai, DiaChi = @DiaChi, VaiTro = @VaiTro
            WHERE MaNguoiDUng = @id
        `);

    return result;
};

exports.deleteUser = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input("id", sql.Int, id)
        .query("DELETE FROM NguoiDung WHERE MaNguoiDung = @id");

    return result;
};
