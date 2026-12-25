const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProduct,
  addProduct,
  editProduct,
  deleteProduct,
} = require("../controller/product");

router.get("/products", getAllProducts);
router.get("/products/:id", getProduct);
router.post("/products", addProduct);
router.put("/products/:id", editProduct);
router.delete("/products/:id", deleteProduct);

module.exports = router;
