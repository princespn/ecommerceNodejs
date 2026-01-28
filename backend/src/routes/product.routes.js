const express = require("express");
const router = express.Router();

const {
    createProduct,
    updateProduct,
    getProduct,
    listProducts,
    deleteProduct,
    createCategory,
    getCategories,
    disableCategory
  } = require("../controller/product.controller");


router.post("/products", createProduct);

router.put("/products/:id", updateProduct);

router.get("/products/:id", getProduct);

router.get("/products", listProducts);

router.delete("/products/:id", deleteProduct);

//Category

router.post("/categories", createCategory);

router.get("/categories", getCategories);

router.put("/categories/:id/disable", disableCategory);

//router.post("/brands", createBrand);

//router.get("/brands", getBrands);


//router.post("/products/:id/images", uploadProductImage);

//router.delete("/products/images/:id", deleteProductImage);

module.exports = router;
