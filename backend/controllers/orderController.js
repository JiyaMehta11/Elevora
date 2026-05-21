const Order = require('../models/orderSchema.js');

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
        res.status(500).json(err);
    }
}

const getOrderedProductsByCustomer = async (req, res) => {
    try {
        let orders = await Order.find({ buyer: req.params.id });

        if (orders.length > 0) {
            const orderedProducts = orders.reduce((accumulator, order) => {
                accumulator.push(...order.orderedProducts);
                return accumulator;
            }, []);
            res.send(orderedProducts);
        } else {
            res.send({ message: "No products found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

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

module.exports = {
    newOrder,
    getOrderedProductsByCustomer,
    getOrderedProductsBySeller
};
