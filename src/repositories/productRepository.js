const Product = require('../models/productModel');

class ProductRepository {
    async create(data) {
        const product = new Product(data);
        return await product.save();
    }
    async findAll() { return await Product.find(); }
    async findById(id) { return await Product.findById(id); }
    async update(id, data) { return await Product.findByIdAndUpdate(id, data, { new: true }); }
    async delete(id) { return await Product.findByIdAndDelete(id); }
}
module.exports = new ProductRepository();