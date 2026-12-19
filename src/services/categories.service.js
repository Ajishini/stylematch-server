const CategoryModel = require("../models/categories.model")

exports.createCategory =  async(body) => {

        const newCategory = await CategoryModel.create(body);
        return newCategory;
};

exports.findCategory =  async() => {

        const categories = await CategoryModel.find();
        return categories;
};

exports.updateCategory = async(id, category) => {

        const updatedCategory = await CategoryModel.findByIdAndUpdate(id, category, {new:true});
        return updatedCategory; 
};

exports.deleteCategory = async(id) => {

        const deletecategory = await CategoryModel.findByIdAndDelete(id);
        return deletecategory;
};