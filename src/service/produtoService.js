const repo = require('../repository/produtoRepository');
// Serviço para gerenciar operações relacionadas a produtos
exports.listarProdutos = async () => {
  try {
    return await repo.listarProdutos();
  } catch (error) {
    throw new Error('Erro ao listar produtos: ' + error.message);
  }
}
exports.obterProdutoPorId = async (id) => {
  try {
    return await repo.obterProdutoPorId(id);
  } catch (error) {
    throw new Error('Erro ao obter produto: ' + error.message);
  }
} 
exports.criarProduto = async (novoProduto) => {
  try {
    return await repo.criarProduto(novoProduto);
  } catch (error) {
    throw new Error('Erro ao criar produto: ' + error.message);
  }
}
exports.atualizarProduto = async (id, produtoAtualizado) => {
  try {
    return await repo.atualizarProduto(id, produtoAtualizado);
  } catch (error) {
    throw new Error('Erro ao atualizar produto: ' + error.message);
  }
}
exports.deletarProduto = async (id) => {
  try {
    return await repo.deletarProduto(id);
  } catch (error) {
    throw new Error('Erro ao deletar produto: ' + error.message);
  }
}
