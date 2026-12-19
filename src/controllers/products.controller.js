const productService = require("../services/products.service");

exports.createProduct = async (req, res) => {
    try{
        const products = req.body;

        const newProducts = [];

        for (const product of products) {

            if (product.name.trim().length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "Enter a valid product name"
                });
            }

            const newProduct = await productService.createProduct(product);
            newProducts.push(newProduct);
        }
        res.status(201).json({
            success: true,
            product: newProducts,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Unable to create products"
        });
    }
};

exports.findProduct = async (req, res) => {
    try {
        const limit = req.query.limit;
        const search = req.query.search;
        const category = req.query.category;

        const products = await productService.findProduct(limit, search, category)
        res.status(200).json({
            sucess: true,
            data: products
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch products"
        });
    }
};
    
exports.updateProduct = async (req, res) => {
    try{
        const id = req.params.id;
        const product = req.body;

        if (product.name.trim().length == 0) {
            res.status(400).json({
                success: false,
                message: "Enter a valid product name"
            });
        }

        if (product.size.length == 0) {
            res.status(400).json({
                success: false,
                message: "Enter a valid product size"
            });
        }

        if (product.description.trim().length == 0) {
            res.status(400).json({
                success: false,
                message: "Enter a valid product description"
            });
        }

        const updatedProduct = await productService.updateProduct(id, product);

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Unable to update product"
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;

        const deletedProduct = await productService.deleteProduct(id);

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct
        });

    } catch (err) {
        console.log("Delete product error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to delete product"
        });
    }
};

exports.findProductById = async (req, res) => {
    try {
        const id = req.params.id;

        const product = await productService.findProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (err) {
        console.log("Find product by ID error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch product"
        });
    }
};