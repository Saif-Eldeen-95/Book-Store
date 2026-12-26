const Order = require("../models/Order");

exports.getCustomerOrders = async (req, res) => {
    if (Number(req.params.userId) !== req.user.id) {
        return res.status(403).json({
            message: "You cannot view another user's orders."
        });
    }

    try {
        res.json(await Order.getCustomerOrders(req.params.userId));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getPendingPublisherOrders = async (req, res) => {
    try {
        res.json(await Order.getPendingPublisherOrders());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.confirmPublisherOrder = async (req, res) => {
    try {
        const found = await Order.confirmPublisherOrder(
            req.params.orderId,
            req.user.id
        );

        if (!found) {
            return res.status(404).json({ message: "Order not found." });
        }

        res.json({ id: Number(req.params.orderId), status: "Confirmed" });
    } catch (error) {
        const status = error.sqlState === "45000" ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};