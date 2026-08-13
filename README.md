# 🚀 API Connect - Vinicius Alves da Silva

## 🎯 Objetivo da API
A API Connect é um Produto Mínimo Viável (MVP) construído para o ecossistema de uma startup. O objetivo primário é fornecer uma interface de comunicação back-end sólida, veloz e escalável para o gerenciamento de perfis de usuários. O sistema aplica rigorosamente os padrões da arquitetura RESTful, contemplando um ciclo completo de operações CRUD (Create, Read, Update, Delete) com persistência em memória e blindagem através de validação de dados de entrada.

## 🛠️ Tecnologias Utilizadas
* **Node.js:** Ambiente de execução JavaScript server-side.
* **Express.js:** Microframework para roteamento estruturado e criação de middlewares.
* **Nodemon:** Utilitário para monitoramento e reinicialização automática do servidor em ambiente de desenvolvimento.

## ⚙️ Passo a Passo para Execução Local

Para rodar este projeto em sua máquina local, certifique-se de ter o Node.js instalado e siga os passos abaixo:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/valvessilva2000-commits/api-connect-vinicius-alves.git

1. Acesse o diretório do projeto:
cd api-connect-vinicius-alves

2. Instale as dependências necessárias:
npm install

3. Inicialize o servidor em modo de desenvolvimento:
npm run dev

O servidor estará ativo e "escutando" requisições na porta local: http://localhost:3000.

🛣️ Listagem Estruturada de Endpoints
Abaixo estão as definições de rotas para integração com o front-end:
Método,Endpoint,Descrição da Operação,Status de Sucesso,Status de Erro
GET,/users,Retorna a lista completa de usuários cadastrados.,200 OK,-
POST,/users,Cadastra um novo usuário. Requer o envio de name e email obrigatórios no formato JSON via body.,201 Created,400 Bad Request
GET,/users/:id,Busca e retorna detalhes de um usuário específico utilizando seu ID como parâmetro de rota.,200 OK,404 Not Found
PUT,/users/:id,Atualiza de forma integral os dados de um usuário existente localizado pelo ID.,200 OK,404 Not Found
DELETE,/users/:id,Localiza e remove permanentemente um usuário da estrutura de dados.,200 OK,404 Not Found
