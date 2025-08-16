const { sql, poolPromise } = require("../config/dbconfig");

exports.getAllCategories = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM DanhMuc");
    return result.recordset;
};

exports.createCategorie = async (categoriesData) => {
    const pool = await poolPromise;
    const { TenDanhMuc, MoTa } = categoriesData;

    const result = await pool.request()
        .input("TenDanhMuc", sql.NVarChar, TenDanhMuc)
        .input("MoTa", sql.NVarChar, MoTa)
        .query(`
            INSERT INTO DanhMuc (TenDanhMuc, MoTa)
            VALUES (@TenDanhMuc, @MoTa)
        `);

    return result;
};

exports.updateCategorie = async (id, danhmucData) => {
    const pool = await poolPromise;
    const { TenDanhMuc, MoTa} = danhmucData;

    const result = await pool.request()
        .input("id", sql.Int, id)
        .input("TenDanhMuc", sql.NVarChar, TenDanhMuc)
        .input("MoTa", sql.NVarChar, MoTa)
        .query(`
            UPDATE DanhMuc
            SET TenDanhMuc = @TenDanhMuc, MoTa = @MoTa
            WHERE MaDanhMuc = @id
        `);

    return result;
};

exports.deleteCategorie = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input("id", sql.Int, id)
        .query("DELETE FROM DanhMuc WHERE MaDanhMuc = @id");

    return result;
};
