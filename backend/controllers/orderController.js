const Product = require('../models/productSchema');
const Order = require('../models/orderSchema.js');
const Customer = require("../models/customerSchema");

// ==========================
// UPDATE ORDER STATUS
// ==========================
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).send({ message: "Order not found" });
        }

        order.orderStatus = status;

        if (status === "Delivered") {
            order.deliveredAt = Date.now();
        }

        await order.save();

        res.send(order);

    } catch (err) {
        res.status(500).send({
            message: "Error updating order status"
        });
    }
};

// ==========================
// GET SELLER ORDERS
// ==========================
const getSellerOrders = async (req, res) => {
    try {

        const sellerId = req.params.id;

        const orders = await Order.find({
            "orderedProducts.seller": sellerId
        }).populate("buyer", "name email");

        let sellerOrders = [];

        orders.forEach(order => {

            order.orderedProducts.forEach(product => {

                if (
                    product.seller &&
                    product.seller.toString() === sellerId
                ) {

                    sellerOrders.push({
                        orderId: order._id,
                        customerName: order.buyer?.name,
                        customerEmail: order.buyer?.email,
                        productName: product.productName,
                        quantity: product.quantity,
                        totalPrice: product.price?.cost * product.quantity,
                        orderStatus: order.orderStatus,
                        shippingData: order.shippingData,
                        createdAt: order.createdAt,
                    });
                }
            });
        });

        res.send(sellerOrders);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch seller orders"
        });
    }
};

// ==========================
// CREATE ORDER
// ==========================
const newOrder = async (req, res) => {
    try {

        const {
            buyer,
            shippingData,
            orderedProducts,
            paymentInfo,
            productsQuantity,
            totalPrice,
        } = req.body;

        for (const item of orderedProducts) {
            const product = await Product.findById(item._id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `${item.productName} not found`
                });
            }

            if (product.quantity < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `${item.productName} is out of stock`
                });
            }
        }

        for (const item of orderedProducts) {
            const product = await Product.findById(item._id);
            product.quantity -= item.quantity;
            await product.save();
        }

        const order = await Order.create({
            buyer,
            shippingData,
            orderedProducts,
            paymentInfo,
            paidAt: Date.now(),
            productsQuantity,
            totalPrice,
        });

        return res.send(order);

    } catch (err) {
        console.log("ORDER ERROR:", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// ==========================
// CUSTOMER ORDERS
// ==========================
const getOrderedProductsByCustomer = async (req, res) => {
    try {
        let orders = await Order.find({ buyer: req.params.id });

        if (orders.length > 0) {
            const orderedProducts = orders.reduce((acc, order) => {
                acc.push(...order.orderedProducts);
                return acc;
            }, []);
            res.send(orderedProducts);
        } else {
            res.send({ message: "No products found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

// ==========================
// SELLER PRODUCTS IN ORDERS
// ==========================
const getOrderedProductsBySeller = async (req, res) => {
    try {

        const sellerId = req.params.id;

        const orders = await Order.find({
            "orderedProducts.seller": sellerId
        });

        if (!orders || orders.length === 0) {
            return res.send([]);
        }

        let sellerProducts = [];

        orders.forEach((order) => {

            const filteredProducts = order.orderedProducts.filter(
                (product) =>
                    product.seller &&
                    product.seller.toString() === sellerId
            );

            sellerProducts.push(...filteredProducts);
        });

        res.send(sellerProducts);

    } catch (err) {
        console.log("SELLER ORDER ERROR:", err);
        res.status(500).json({
            message: "Failed to fetch seller orders"
        });
    }
};

// ==========================
// EXPORTS (ONLY ONCE)
// ==========================
module.exports = {
    newOrder,
    getOrderedProductsByCustomer,
    getOrderedProductsBySeller,
    getSellerOrders,
    updateOrderStatus
};