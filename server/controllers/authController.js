const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sql, poolPromise } = require("../config/dbconfig");

exports.registerUser = async (req, res) => {
  const { HoTen, Email, SoDienThoai, MatKhau, VaiTro } = req.body;

  if (!HoTen || !Email || !SoDienThoai || !MatKhau) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const pool = await poolPromise;

    const hashedPassword = await bcrypt.hash(MatKhau, 10);

    await pool
      .request()
      .input("HoTen", sql.NVarChar, HoTen)
      .input("Email", sql.NVarChar, Email)
      .input("SoDienThoai", sql.Int, SoDienThoai)
      .input("MatKhau", sql.NVarChar, hashedPassword)
      .input("VaiTro", sql.NVarChar, VaiTro || "KhachHang")
      .query(`
        INSERT INTO NguoiDung (HoTen, Email, SoDienThoai, MatKhau, VaiTro)
        VALUES (@HoTen, @Email, @SoDienThoai, @MatKhau, @VaiTro)
      `);

    res.status(201).json({ message: " User registered successfully!" });
  } catch (error) {
    console.error(" Registration Error:", error);
    res.status(500).json({ message: "Server error!" });
  }
};

const SECRET_KEY = "ditmechungmay"; 

exports.loginUser = async (req, res) => {
  const { Email, MatKhau } = req.body;

  if (!Email || !MatKhau) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("Email", sql.NVarChar, Email)
      .query(`SELECT * FROM NguoiDung WHERE Email = @Email`);

    const user = result.recordset[0];

    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    const isMatch = await bcrypt.compare(MatKhau, user.MatKhau);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials!" });
    }

    const token = jwt.sign(
      { MaNguoiDung: user.MaNguoiDung, VaiTro: user.VaiTro },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ 
      message: "Login successful!", 
      token, 
      user, 
      userId: user.MaNguoiDung  
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error!" });
  }
};
