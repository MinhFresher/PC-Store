const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require ("./routes/authRoutes");
const adProductRoutes = require("./routes/adProductRoutes");
const categoriesRoutes = require("./routes/categoriesRoutes");
const userRoutes =require("./routes/userRoutes");
const adOrderRoutes = require("./routes/adOrderRoutes")

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/adproduct", adProductRoutes);
app.use("/api/adcategories", categoriesRoutes);
app.use("/api/adusers", userRoutes);
app.use("/api/adorders",adOrderRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
