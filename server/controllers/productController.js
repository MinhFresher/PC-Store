const ProductModel = require("../models/product");

const ProductController = {
    // CPU
    async getCPU(req, res) {
        try {
        const products = await ProductModel.getCPU();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getCPU10(req, res) {
        try {
        const products = await ProductModel.getCPU10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Ram
    async getRam(req, res) {
        try {
        const products = await ProductModel.getRam();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getRam10(req, res) {
        try {
        const products = await ProductModel.getRam10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // SSD
    async getSSD(req, res) {
        try {
        const products = await ProductModel.getSSD();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getSSD10(req, res) {
        try {
        const products = await ProductModel.getSSD10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // VGA
    async getVGA(req, res) {
        try {
        const products = await ProductModel.getVGA();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getVGA10(req, res) {
        try {
        const products = await ProductModel.getVGA10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Mainboard
    async getMainBoard(req, res) {
        try {
        const products = await ProductModel.getMainBoard();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getMainBoard10(req, res) {
        try {
        const products = await ProductModel.getMainBoard10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Screen
    async getScreen(req, res) {
        try {
        const products = await ProductModel.getScreen();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getScreen10(req, res) {
        try {
        const products = await ProductModel.getScreen10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Cooler
    async getRadiator(req, res) {
        try {
        const products = await ProductModel.getRadiator();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getRadiator10(req, res) {
        try {
        const products = await ProductModel.getRadiator10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Gear
    async getGear(req, res) {
        try {
        const products = await ProductModel.getGear();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getGear10(req, res) {
        try {
        const products = await ProductModel.getGear10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // PC
    async getPC(req, res) {
        try {
        const products = await ProductModel.getPC();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getPC10(req, res) {
        try {
        const products = await ProductModel.getPC10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // Laptop
    async getLaptop(req, res) {
        try {
        const products = await ProductModel.getLaptop();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getLaptop10(req, res) {
        try {
        const products = await ProductModel.getLaptop10();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    // ProductDetail
    async getDetail(req, res) {
        try {
        const products = await ProductModel.getDetail();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },

    //Management
    async getProducts(req, res) {
        try {
        const products = await ProductModel.getAllProducts();
        res.json(products);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    async getProduct(req, res) {
        try {
        const product = await ProductModel.getProductById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
        } catch (error) {
        res.status(500).json({ message: "Server error", error });
        }
    },
    
};

module.exports = ProductController;
