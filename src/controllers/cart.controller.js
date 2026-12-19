const cartService = require("../services/cart.service");

exports.addToCart = async(req, res) => {
    try{
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        const cart = await cartService.addToCart(userId, productId, quantity);

        res.status(201).json({
            success: true,
            message: "Product added to cart",
            data: cart
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while adding product to cart",
            error: err.message
        });
    }
};

exports.findCart = async(req, res) => {
    try {
        const userId = req.user.id;

        const cart = await cartService.findCart(userId);

        res.status(200).json({
            success: true,
            message: "Cart fetched successfully",
            data: cart
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while fetching cart",
            error: err.message
        });
    }
};

exports.updateCart = async(req, res) => {
    try {
        const id = req.params.id;
        const product = req.body;

        const cart = await cartService.getCartForUpdate(req.user.id);

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.items = cart.items.map(cartItem => { 
        
            if( cartItem.product.toString() == id) {
                cartItem.quantity = product.quantity;
            }
            return cartItem;
        });
    
        const updatedCart = await cartService.updateCart(req.user.id, cart);

        res.status(200).json({
            success: true,
            message: "Cart updated successfully",
            data: updatedCart
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while updating cart",
            error: err.message
        });
    }
};

exports.removeFromCart = async(req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.productId;

        const cart = await cartService.removeFromCart(userId, productId);

        res.status(200).json({
            success: true,
            message: "Product removed from cart",
            data: cart
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while removing product from cart",
            error: err.message
        });
    }
};