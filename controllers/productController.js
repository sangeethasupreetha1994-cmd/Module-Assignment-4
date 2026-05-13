const Product = require("../models/productModel");

// CREATE PRODUCT

const createProduct = async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// GET PRODUCTS
// SEARCH , FILTER , PRICE , SORT

const getProducts = async (req, res) => {

    try {

        const {
            search,
            category,
            minPrice,
            maxPrice,
            sort
        } = req.query;

        let products = await Product.find();

        // SEARCH BY NAME

        if (search) {

            products = products.filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        // FILTER BY CATEGORY

        if (category) {

            products = products.filter((product) =>
                product.category.toLowerCase() === category.toLowerCase()
            );
        }

        // FILTER BY PRICE RANGE

        if (minPrice && maxPrice) {

            products = products.filter((product) =>
                product.price >= Number(minPrice) &&
                product.price <= Number(maxPrice)
            );
        }

        // SORT BY PRICE

        if (sort === "asc") {

            products.sort((a, b) => a.price - b.price);

        } else if (sort === "desc") {

            products.sort((a, b) => b.price - a.price);
        }

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// GET PRODUCT BY ID

const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE PRODUCT

const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE PRODUCT

const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {createProduct,getProducts,getProductById,updateProduct,deleteProduct};