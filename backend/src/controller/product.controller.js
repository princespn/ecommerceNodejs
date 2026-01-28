const Product = require("../models/product");
const Category = require("../models/category");
const Brand = require("../models/productbrand");
const ProductImage = require("../models/productimages");
const mongoose = require("mongoose");


exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      status: { $ne: "deleted" }
    })
      .populate("category brand images soldBy")
      .lean();

    res.json({ success: true, data: product });
  } catch (err) {
    res.status(404).json({ success: false });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "verified" })
      .populate("category brand")
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { status: "deleted" });
  res.json({ success: true, message: "Product deleted" });
};

exports.createCategory = async (req, res) => {
    try {
      const category = await Category.create(req.body);
      res.status(201).json({ success: true, data: category });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  };
  
  exports.getCategories = async (req, res) => {
    const categories = await Category.find({ isDisabled: false })
      .populate("parent")
      .lean();
    res.json({ success: true, data: categories });
  };
  
  exports.disableCategory = async (req, res) => {
    await Category.findByIdAndUpdate(req.params.id, { isDisabled: true });
    res.json({ success: true });
  };

exports.createBrand = async (req, res) => {
    const brand = await Brand.create(req.body);
    res.status(201).json({ success: true, data: brand });
  };
  
  exports.getBrands = async (req, res) => {
    const brands = await Brand.find().lean();
    res.json({ success: true, data: brands });
  };
    
 
exports.uploadProductImage = async (req, res) => {
    try {
      const image = await ProductImage.create({
        product: req.body.productId,
        url: req.body.url,
        alt: req.body.alt
      });
  
      await Product.findByIdAndUpdate(req.body.productId, {
        $push: { images: image._id }
      });
  
      res.status(201).json({ success: true, data: image });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  };
  
  exports.deleteProductImage = async (req, res) => {
    await ProductImage.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  };
  