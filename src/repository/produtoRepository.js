const db = require('../config/db');

// Repository para gerenciar operações de banco de dados relacionadas a produtos
exports.listarProdutos = () => {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM produtos';
    db.query(sql, (error, results) => {
      if (error) {
        reject(error);
      } else {
        resolve(results);
      }
    });
  });
};

exports.obterProdutoPorId = (id) => {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM produtos WHERE id = ?';
    db.query(sql, [id], (error, results) => {
      if (error) {
        reject(error);
      } else {
        resolve(results[0]);
      }
    });
  });
};

exports.criarProduto = (novoProduto) => {
  return new Promise((resolve, reject) => {
    const sql = 'INSERT INTO produtos (nome, preco, estoque) VALUES (?, ?, ?)';
    const values = [novoProduto.nome, novoProduto.preco, novoProduto.estoque];
    db.query(sql, values, (error, results) => {
      if (error) {
        reject(error);
      } else {
        resolve({ id: results.insertId, ...novoProduto });
      }
    });
  });
};

exports.atualizarProduto = (id, produtoAtualizado) => {
  return new Promise((resolve, reject) => {
    const sql = 'UPDATE produtos SET nome = ?, preco = ?, estoque = ? WHERE id = ?';
    const values = [produtoAtualizado.nome, produtoAtualizado.preco, produtoAtualizado.estoque, id];
    db.query(sql, values, (error, results) => {
      if (error) {
        reject(error);
      } else {
        if (results.affectedRows === 0) {
          resolve(null); // Produto não encontrado
        } else {
          resolve({ id, ...produtoAtualizado });
        }
      }
    });
  });
};

exports.deletarProduto = (id) => {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM produtos WHERE id = ?';
    db.query(sql, [id], (error, results) => {
      if (error) {
        reject(error);
      } else {
        if (results.affectedRows === 0) {
          resolve(null); // Produto não encontrado
        } else {
          resolve({ message: 'Produto deletado com sucesso', id });
        }
      }
    });
  });
};
