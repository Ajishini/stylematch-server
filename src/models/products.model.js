const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        rating: {
            type: Number,
            default: 0
        },

        originalprice: {
            type: Number,
            required: true,
            min: 0
        },

        actualprice: {
            type: Number,
            required: true,
            min: 0
        },

        discount: {
            type: String,
            required: true
        },

        size: [{
            type: String,
            required: true
        }],

        qty: {
            type: Number,
            default: 0,
            min: 0
        },

        description: {
            type: String
        },

        category_id: {
            type: mongoose.Schema.ObjectId,
            ref: "categories"
        },

        image: {
            type: String,
            required: true
        }
    }
);

const Product = mongoose.model("products", productSchema);

module.exports = Product;