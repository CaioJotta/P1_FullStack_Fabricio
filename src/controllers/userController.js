const userService = require('../services/userService');

class UserController {
    async create(req, res) {
        try {
            const id = await userService.createUser(req.body.name, req.body.email);
            res.status(201).json({ id, ...req.body });
        } catch (error) { res.status(400).json({ error: error.message }); }
    }
    async getAll(req, res) {
        const users = await userService.getAllUsers();
        res.json(users);
    }
    async getById(req, res) {
        const user = await userService.getUserById(req.params.id);
        if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
        res.json(user);
    }
    async update(req, res) {
        const updatedUser = await userService.updateUser(req.params.id, req.body.name, req.body.email);
        res.json(updatedUser);
    }
    async delete(req, res) {
        await userService.deleteUser(req.params.id);
        res.status(204).send(); // 204 significa "Sucesso, mas sem conteúdo para retornar"
    }
}
module.exports = new UserController();