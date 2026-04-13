const mongoose = require('mongoose');
const mysql = require('mysql2/promise');

// 1. Conexão MongoDB
const connectMongo = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/app_nao_relacional');
        console.log('MongoDB Conectado!');
    } catch (err) {
        console.error('Erro no MongoDB:', err);
    }
};

const mysqlPool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'app_relacional'
});

const connectMySQL = async () => {
    try {
        await mysqlPool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE
            )
        `);
        console.log('MySQL Conectado e Tabela "users" pronta!');
    } catch (err) {
        console.error('Erro ao preparar o MySQL:', err);
    }
};

module.exports = { connectMongo, mysqlPool, connectMySQL };