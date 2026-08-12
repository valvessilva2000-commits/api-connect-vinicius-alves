const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;

// Middleware obrigatório para a API entender requisições em JSON
app.use(express.json());

// Conecta as rotas criadas ao prefixo base '/users'
app.use('/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Servidor inicializado e rodando na porta ${PORT}`);
});