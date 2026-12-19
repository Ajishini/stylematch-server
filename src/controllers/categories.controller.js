const categoryService = require("../services/categories.service");

exports.createCategory = async(req, res) => {
    try{
        const category = req.body;

        if(category.name.trim().length == 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid category name"
            });
        }

        if(category.image.trim().length == 0) {
            return res.status(400).json({
                success: false,
                message: "provide a valid image url"
            });
        }

        const newCategory = await categoryService.createCategory(category);
        res.status(201).json({
            success: true,
            todo: newCategory
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while creating category",
            error: err.message
        });
    }
};

exports.findCategory = async(req,res) => {
    try {
        const categories = await categoryService.findCategory();

        res.status(200).json({
            success: true,
            data: categories
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while fetching categories",
            error: err.message
        });
    }
};

exports.updateCategory = async(req,res) => {
    try {
        const id = req.params.id;
        const category = req.body;

        if (category.name.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid category name"
            });
        }

        if (category.image.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide a valid image URL"
            });
        }

        const updatedCategory = await categoryService.updateCategory(id, category);

        if (!updatedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: updatedCategory
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while updating category",
            error: err.message
        });
    }
};

exports.deleteCategory = async(req,res) => {
    try {
        const id = req.params.id;

        const deletedCategory = await categoryService.deleteCategory(id);

        if (!deletedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            data: deletedCategory
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error while deleting category",
            error: err.message
        });
    }
};