const wishlistService = require("../services/wishlist.service")

exports.addToWishlist = async(req, res) => {
    try{
        const userId = req.user.id;
        const productId = req.body.productId;

        const wishlist = await wishlistService.addToWishlist(userId, productId);

        return res.status(200).json({
            success: true,
            message: "Product added to wishlist",
            data: wishlist
        });

    } catch(err) {
        return res.status(500).json({
            success: false,
            message: "Unable to add product to wishlist"
        });
    }
};

exports.findWishlist = async(req, res) => {
    try{
        const userId = req.user.id;

        const wishlist = await wishlistService.findWishlist(userId);
        
        return res.status(200).json({
            success: true,
            data: wishlist
        });

    } catch(err) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch wishlist"
        });
    }
};

exports.removeFromWishlist = async(req, res) => {
    try{
        const userId = req.user.id;
        const productId = req.params.productId;

        const wishlist = await wishlistService.removeFromWishlist(userId, productId);

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product removed from wishlist",
            data: wishlist
        });

    } catch(err) {
        return res.status(500).json({
            success: false,
            message: "Unable to remove product from wishlist"
        });
    }
};