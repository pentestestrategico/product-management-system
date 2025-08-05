const mysql = require('mysql2');

const conexao = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'loja'
});
conexao.connect((erro) => {
  if (erro) {
    console.error('Erro ao conectar ao banco de dados:', erro);
  } else {
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  }
});
module.exports = conexao;
