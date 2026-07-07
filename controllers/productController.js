import Product from "../models/productModel.js";
import cloudinary from "../config/claudinary.js";
import fs from "fs";

// ========================
// Add Product
// ========================
export const addProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      originalPrice,
      category,
      brand,
      affiliateLink,
      featured,
    } = req.body;

    let image = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "affiliate-products",
      });
      console.log("UPLOAD RESULT =", result);

      image = result.secure_url;

      // Delete temporary file
      fs.unlinkSync(req.file.path);
    }else{
      console.log("No file received");
    }

    const discount = Math.round(
      ((originalPrice - price) / originalPrice) * 100
    );

    const product = await Product.create({
      title,
      description,
      image,
      price,
      originalPrice,
      discount,
      category,
      brand,
      affiliateLink,
      featured,
    });

    res.status(201).json({
      success: true,
      message: "Product Added Successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================
// Get All Products
// ========================
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================
// Get Single Product
// ========================
export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================
// Update Product
// ========================
export const updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    // Upload New Image
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "affiliate-products",
      });

      req.body.image = result.secure_url;

      // Delete temporary file
      fs.unlinkSync(req.file.path);
    }

    // Calculate Discount
    const updatedPrice = req.body.price || product.price;

    const updatedOriginalPrice =
      req.body.originalPrice || product.originalPrice;

    req.body.discount = Math.round(
      ((updatedOriginalPrice - updatedPrice) /
        updatedOriginalPrice) *
        100
    );

    product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================
// Delete Product
// ========================
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================
// Get Products By Category
// ========================
export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
    });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};