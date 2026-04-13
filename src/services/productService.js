const productRepository = require('../repositories/productRepository');

class ProductService {
    async createProduct(name, price) {
        if (!name || price == null) throw new Error("Nome e preço são obrigatórios.");
        return await productRepository.create({ name, price });
    }
    async getAllProducts() { return await productRepository.findAll(); }
    async getProductById(id) { return await productRepository.findById(id); }
    async updateProduct(id, name, price) { return await productRepository.update(id, { name, price }); }
    async deleteProduct(id) { return await productRepository.delete(id); }
}
module.exports = new ProductService();