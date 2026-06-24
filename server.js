import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import path from "path";
import productRoutes from "./routes/productRoutes.js"

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());


// Static Upload Folder
app.use("/uploads", express.static("uploads"));

// API's

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req,res)=>{
    res.send("API Running Successfully")
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})