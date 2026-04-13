const { mysqlPool } = require('../config/database');

class UserRepository {
    async create(name, email) {
        const [result] = await mysqlPool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
        return result.insertId;
    }
    async findAll() {
        const [rows] = await mysqlPool.query('SELECT * FROM users');
        return rows;
    }
    async findById(id) {
        const [rows] = await mysqlPool.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }
    async update(id, name, email) {
        await mysqlPool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
        return this.findById(id);
    }
    async delete(id) {
        await mysqlPool.query('DELETE FROM users WHERE id = ?', [id]);
        return true;
    }
}
module.exports = new UserRepository();