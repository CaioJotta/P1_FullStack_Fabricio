const userRepository = require('../repositories/userRepository');

class UserService {
    async createUser(name, email) {
        if (!name || !email) throw new Error("Nome e email são obrigatórios.");
        return await userRepository.create(name, email);
    }
    async getAllUsers() { return await userRepository.findAll(); }
    async getUserById(id) { return await userRepository.findById(id); }
    async updateUser(id, name, email) { return await userRepository.update(id, name, email); }
    async deleteUser(id) { return await userRepository.delete(id); }
}
module.exports = new UserService();