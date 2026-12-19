const ordersService = require("../services/orders.services");
const { sendMail } = require("../utils/mailhelper");
const cartsService = require("../services/cart.service");

exports.createOrder = async (req, res) => {
    try{
        const UserId = req.user.id;
        const { contactDetails, shippingAddress } = req.body;

        if (!contactDetails == 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid contact details"
            });
        }

        if (!shippingAddress == 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid shipping address"
            });
        }

        const newOrder = await ordersService.createOrder(UserId, contactDetails, shippingAddress);

        if (!newOrder) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty"
            });
        }

        try{
            await sendMail("ajishinisekar@gmail.com");
        } catch (mailError) {
            console.log("Email sending failed:", mailError);
        }

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: newOrder
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error while creating order"
        });
    }
};

exports.findOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await ordersService.findOrders(userId);

        return res.status(200).json({
            success: true,
            data: orders
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error while fetching orders"
        });
    }  
};

exports.findOrderById = async (req, res) => {
    try {
        const userId = req.user.id;
        const orderId = req.params.id;

        const order = await ordersService.findOrderById(userId, orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: order
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error while fetching order"
        });
    }
};

exports.cancelOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const orderId = req.params.id;

        const order = await ordersService.cancelOrder(userId, orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            data: order
        });

    } catch (err) {
        console.log("Cancel order error:", err);
        return res.status(500).json({
            success: false,
            message: "Error while cancelling order"
        });
    }
};

exports.updatePaymentStatus = async (req, res) => {
    try {
        const userId = req.user.id;
        const orderId = req.params.id;

        const order = await ordersService.updatePaymentStatus(userId, orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        await cartsService.emptyCart(userId);

        return res.status(200).json({
            success: true,
            message: "Payment successful",
            data: order
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error while updating payment status"
        });
    }
};