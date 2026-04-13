const productService = require('../services/productService');

class ProductController {
    async create(req, res) {
        try {
            const product = await productService.createProduct(req.body.name, req.body.price);
            res.status(201).json(product);
        } catch (error) { res.status(400).json({ error: error.message }); }
    }
    async getAll(req, res) {
        const products = await productService.getAllProducts();
        res.json(products);
    }
    async getById(req, res) {
        try {
            const product = await productService.getProductById(req.params.id);
            if (!product) return res.status(404).json({ error: "Produto não encontrado" });
            res.json(product);
        } catch (error) { res.status(400).json({ error: "ID inválido" }); }
    }
    async update(req, res) {
        const updatedProduct = await productService.updateProduct(req.params.id, req.body.name, req.body.price);
        res.json(updatedProduct);
    }
    async delete(req, res) {
        await productService.deleteProduct(req.params.id);
        res.status(204).send();
    }
}
module.exports = new ProductController();