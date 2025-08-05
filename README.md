# 🛍️ Sistema de Gestão de Produtos

Um sistema completo de CRUD (Create, Read, Update, Delete) para gerenciamento de produtos, desenvolvido com arquitetura MVC e integração com banco de dados MySQL.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web para Node.js
- **MySQL2** - Driver para conexão com MySQL
- **CORS** - Middleware para permitir requisições cross-origin
- **Body-Parser** - Middleware para parsing do corpo das requisições
- **Nodemon** - Ferramenta para desenvolvimento com auto-reload

### Frontend
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilização
- **JavaScript (Vanilla)** - Interatividade e consumo da API
- **Fetch API** - Requisições HTTP assíncronas

### Banco de Dados
- **MySQL** - Sistema de gerenciamento de banco de dados relacional

## 📋 Funcionalidades

- ✅ **Criar Produtos** - Cadastro de novos produtos com nome, preço e estoque
- ✅ **Listar Produtos** - Visualização de todos os produtos cadastrados
- ✅ **Buscar Produtos** - Filtro de produtos por nome
- ✅ **Editar Produtos** - Atualização de informações dos produtos
- ✅ **Excluir Produtos** - Remoção de produtos do sistema
- ✅ **Interface Responsiva** - Design adaptável para diferentes dispositivos

## 🏗️ Arquitetura do Projeto

O projeto segue o padrão **MVC (Model-View-Controller)** com separação de responsabilidades:

```
📦 aula5/
├── 📁 src/
│   ├── 📁 config/
│   │   └── 📄 db.js              # Configuração do banco de dados
│   ├── 📁 controller/
│   │   └── 📄 produtoController.js # Controladores da aplicação
│   ├── 📁 repository/
│   │   └── 📄 produtoRepository.js # Acesso aos dados (Model)
│   ├── 📁 routes/
│   │   └── 📄 produtoRoutes.js    # Definição das rotas
│   ├── 📁 service/
│   │   └── 📄 produtoService.js   # Lógica de negócio
│   └── 📄 app.js                 # Configuração do Express
├── 📁 frontend/
│   ├── 📄 index.html             # Página principal (CRUD)
│   ├── 📄 buscar.html            # Página de busca
│   ├── 📄 script.js              # JavaScript para CRUD
│   ├── 📄 buscar.js              # JavaScript para busca
│   └── 📄 style.css              # Estilos CSS
├── 📄 server.js                  # Servidor principal
├── 📄 package.json               # Dependências e scripts
└── 📄 README.md                  # Documentação
```

## 🔧 Configuração e Instalação

### Pré-requisitos
- **Node.js** (v14 ou superior)
- **MySQL** (v8 ou superior)
- **npm** ou **yarn**

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd aula5
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o banco de dados

#### 3.1. Crie o banco de dados
```sql
CREATE DATABASE loja;
USE loja;
```

#### 3.2. Crie a tabela de produtos
```sql
CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  estoque INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### 3.3. Insira dados de exemplo (opcional)
```sql
INSERT INTO produtos (nome, preco, estoque) VALUES
('Mouse Gamer', 129.90, 50),
('Teclado Mecânico', 249.99, 30),
('Monitor 24"', 899.00, 20),
('Headset USB', 179.50, 40),
('Webcam Full HD', 299.00, 15);
```

### 4. Configure a conexão com o banco
Edite o arquivo `src/config/db.js` com suas credenciais:

```javascript
const conexao = mysql.createConnection({
  host: 'localhost',
  user: 'root',           // Seu usuário MySQL
  password: '123456',     // Sua senha MySQL
  database: 'loja'        // Nome do banco
});
```

### 5. Execute o projeto
```bash
npm run dev
```

O servidor estará rodando em: `http://localhost:3008`

## 📚 API Endpoints

### Base URL: `http://localhost:3008/api/produtos`

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `GET` | `/` | Lista todos os produtos | - |
| `GET` | `/:id` | Busca produto por ID | - |
| `POST` | `/` | Cria novo produto | `{nome, preco, estoque}` |
| `PUT` | `/:id` | Atualiza produto | `{nome, preco, estoque}` |
| `DELETE` | `/:id` | Remove produto | - |

### Exemplos de Uso

#### Listar produtos
```bash
curl http://localhost:3008/api/produtos
```

#### Criar produto
```bash
curl -X POST http://localhost:3008/api/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Produto Teste","preco":"99.99","estoque":"100"}'
```

#### Atualizar produto
```bash
curl -X PUT http://localhost:3008/api/produtos/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Produto Atualizado","preco":"149.99","estoque":"50"}'
```

#### Excluir produto
```bash
curl -X DELETE http://localhost:3008/api/produtos/1
```

## 🌐 Interface Web

### Página Principal (`index.html`)
- Formulário para cadastro/edição de produtos
- Tabela com listagem completa dos produtos
- Botões de ação (editar/excluir) para cada produto
- Link para página de busca

### Página de Busca (`buscar.html`)
- Campo de filtro por nome do produto
- Listagem filtrada em tempo real
- Botão para voltar à página principal

## 🔄 Fluxo de Dados

```
Frontend (HTML/JS) ↔ Routes ↔ Controller ↔ Service ↔ Repository ↔ MySQL
```

1. **Frontend** faz requisição HTTP
2. **Routes** direciona para o controller apropriado
3. **Controller** processa a requisição e chama o service
4. **Service** aplica regras de negócio e chama o repository
5. **Repository** executa operações no banco de dados
6. **MySQL** retorna os dados
7. Resposta segue o caminho inverso até o frontend

## 🛠️ Scripts Disponíveis

```bash
# Executar em modo de desenvolvimento (com auto-reload)
npm run dev

# Executar testes (se configurados)
npm test
```

## 📱 Como Usar

1. **Abra o navegador** e acesse `http://localhost:3008/frontend/index.html`
2. **Cadastre produtos** preenchendo o formulário
3. **Visualize** a lista de produtos na tabela
4. **Edite** clicando no botão ✏️
5. **Exclua** clicando no botão 🗑️
6. **Busque** produtos usando a página de busca

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido como projeto educacional para aprendizado de:
- Arquitetura MVC
- APIs RESTful
- Integração Frontend/Backend
- Operações CRUD
- MySQL com Node.js

---

⭐ **Se este projeto foi útil para você, deixe uma estrela!**
