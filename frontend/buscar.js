const apiUrl = 'http://localhost:3008/api/produtos'; 

function buscar(){
    const filtro = document.getElementById('filtro-nome').value.toLowerCase();
    fetch(apiUrl)
        .then(res => res.json())
        .then(produtos => {
            console.log('Produtos recebidos:', produtos); // Para debug
            const resultado = produtos.filter(p => p.nome.toLowerCase().includes(filtro));
            const tabela = document.getElementById('resultado-tabela');
            tabela.innerHTML = '';// Limpa a tabela antes de adicionar novos resultados
            if (resultado.length === 0) {
                tabela.innerHTML = '<tr><td colspan="4">Nenhum produto encontrado</td></tr>';
                return;
            }
            resultado.forEach(p => {
                const linha = document.createElement('tr');
                linha.innerHTML = `<td>${p.id}</td><td>${p.nome}</td><td>R$ ${p.preco}</td><td>${p.estoque}</td>`;
                tabela.appendChild(linha);
            });
        })
        .catch(error => {
            console.error('Erro ao buscar produtos:', error);
            const tabela = document.getElementById('resultado-tabela');
            tabela.innerHTML = '<tr><td colspan="4">Erro ao carregar produtos</td></tr>';
        });
}

// Função para carregar todos os produtos quando a página carregar
function carregarTodosProdutos(){
    fetch(apiUrl)
        .then(res => res.json())
        .then(produtos => {
            console.log('Todos os produtos:', produtos);
            const tabela = document.getElementById('resultado-tabela');
            tabela.innerHTML = '';
            if (produtos.length === 0) {
                tabela.innerHTML = '<tr><td colspan="4">Nenhum produto cadastrado</td></tr>';
                return;
            }
            produtos.forEach(p => {
                const linha = document.createElement('tr');
                linha.innerHTML = `<td>${p.id}</td><td>${p.nome}</td><td>R$ ${p.preco}</td><td>${p.estoque}</td>`;
                tabela.appendChild(linha);
            });
        })
        .catch(error => {
            console.error('Erro ao carregar produtos:', error);
            const tabela = document.getElementById('resultado-tabela');
            tabela.innerHTML = '<tr><td colspan="4">Erro ao conectar com o servidor</td></tr>';
        });
}

// Carregar produtos quando a página carregar
document.addEventListener('DOMContentLoaded', carregarTodosProdutos);