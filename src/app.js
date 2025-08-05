// Importa o módulo 'express', que é um framework para criar aplicações web com Node.js
const express = require('express');

// Importa o módulo 'cors' para permitir requisições de origens diferentes (Cross-Origin Resource Sharing)
const cors = require('cors');

// Importa o módulo 'body-parser' para interpretar o corpo das requisições HTTP (como JSON ou formulários)
const bodyParser = require('body-parser');

// Cria uma instância do aplicativo Express
const app = express();

// Aplica o middleware 'cors' para permitir que outras origens acessem sua API
app.use(cors());

// Aplica o middleware 'bodyParser.json()' para interpretar requisições com corpo no formato JSON
app.use(bodyParser.json());

const produtoRouter = require('./routes/produtoRoutes');
// Define as rotas para o recurso 'produto' usando o router importado
app.use('/api/produtos', produtoRouter);// Define a rota base para o recurso 'produto'

// Exporta o aplicativo Express para ser usado em outros módulos
module.exports = app;

