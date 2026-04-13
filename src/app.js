const express = require('express');
const { connectMongo, connectMySQL } = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Conexões com os Bancos
connectMongo();
connectMySQL();

// Rotas
app.use('/api', userRoutes);
app.use('/api', productRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});