const service = require('../service/produtoService');
// Controlador para gerenciar as operações relacionadas a produtos
exports.listarProdutos = async (req, res) => {
  try {
    const produtos = await service.listarProdutos();
    res.status(200).json(produtos);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar produtos', error });
  }
}
exports.obterProdutoPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const produto = await service.obterProdutoPorId(id);
    if (!produto) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }
    res.status(200).json(produto);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao obter produto', error });
  }
} 
exports.criarProduto = async (req, res) => {
  const novoProduto = req.body;
  try {
    const produtoCriado = await service.criarProduto(novoProduto);
    res.status(201).json(produtoCriado);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar produto', error });
  }
}
exports.atualizarProduto = async (req, res) => {
  const { id } = req.params;
  const produtoAtualizado = req.body;
  try {
    const produto = await service.atualizarProduto(id, produtoAtualizado);
    if (!produto) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }
    res.status(200).json(produto);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar produto', error });
  }
}
exports.deletarProduto = async (req, res) => {
  const { id } = req.params;

  try {
    const produtoDeletado = await service.deletarProduto(id);

    if (!produtoDeletado) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }

    // Sucesso: envia mensagem para o frontend exibir
    return res.status(200).json({ message: 'Produto removido com sucesso!' });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao deletar produto', error });
  }
};
