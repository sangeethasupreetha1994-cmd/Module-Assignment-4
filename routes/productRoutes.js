const express = require('express');

const router = express.Router();

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const {
    verifyToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

router.post(
    "/",
    verifyToken,
    authorizeRoles("admin"),
    createProduct
);

router.get("/", getProducts);
router.get("/:id", getProductById);

router.put(
    "/:id",
    verifyToken,
    authorizeRoles("admin"),
    updateProduct
);

router.delete(
    "/:id",
    verifyToken,
    authorizeRoles("admin"),
    deleteProduct
);

module.exports = router;