import express from "express";
import upload from "../middleware/multer.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

import {
    addProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory,
} from "../controllers/productController.js";

const router = express.Router();

// Public Routes
router.get("/allproducts", getAllProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getSingleProduct);

// Admin Routes
router.post(
    "/add",
    isAuthenticated,
    upload.single("image"),
    addProduct
);

router.put(
    "/update/:id",
    isAuthenticated,
    upload.single("image"),
    updateProduct
);
router.delete(
    "/delete/:id",
    isAuthenticated, 
    deleteProduct
);

export default router;