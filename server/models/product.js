const { sql, poolPromise } = require("../config/dbconfig");


const ProductModel = {

    // CPU
    async getCPU() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =1");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getCPU10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =1");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    // Ram
    async getRam() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =2");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getRam10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =2");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    
    //SSD
    async getSSD() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =3");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getSSD10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =3");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //VGA
    async getVGA() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =4");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getVGA10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =4");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //Mainboard
    async getMainBoard() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =5");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getMainBoard10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =5");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //Screen
    async getScreen() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =8");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getScreen10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =8");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //Cooler
    async getRadiator() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =7");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getRadiator10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =7");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //Gear
    async getGear() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc IN (6, 9, 10);");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getGear10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc IN (6, 9, 10) ORDER BY NEWID(); ");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //PC
    async getPC() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =11;");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getPC10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =11 ");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },

    //Laptop
    async getLaptop() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM SanPham WHERE MaDanhMuc =12;");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    async getLaptop10() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT TOP 10 * FROM SanPham WHERE MaDanhMuc =12 ");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
        }
    },
    
    //Management
    async getAllProducts() {
        try {
          const pool = await poolPromise;
          const result = await pool.request().query("SELECT * FROM SanPham");
          return result.recordset;
        } catch (error) {
          console.error("❌ Error fetching products:", error);
          throw error;
        }
      },
    async getProductById(id) {
        try {
        const pool = await poolPromise;
        const result = await pool
            .request()
            .input("MaSanPham", sql.Int, id)
            .query("SELECT * FROM SanPham WHERE MaSanPham = @MaSanPham");
        return result.recordset[0];
        } catch (error) {
        console.error("Error fetching product:", error);
        throw error;
        }
    },

    //ProductDetail
    async getDetail() {
        try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM ChiTietSanPham WHERE MaSanPham =1;");
        return result.recordset;
        } catch (error) {
        console.error("Error fetching details:", error);
        throw error;
        }
    },

};



module.exports = ProductModel;
