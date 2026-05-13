const Order = require("../models/orderModel");

const createOrder = async (req, res) => {

    try {

        const order = await Order.create(req.body);

        res.status(201).json(order);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

const getOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("userId")
            .populate("products");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createOrder,
    getOrders
};