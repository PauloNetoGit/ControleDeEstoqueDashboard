# Controle de Estoque

<p align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</p>

Sistema completo para gerenciamento de estoque de loja, desenvolvido com React, Node.js, MySQL, Redis e Docker.

---

## 📸 Funcionalidades

### 📦 Produtos

- Cadastro de produtos
- Edição de produtos
- Exclusão de produtos
- Controle de estoque
- Controle de preços
- Cálculo automático de lucro

### 🏭 Fornecedores

- Cadastro de fornecedores
- Edição de fornecedores
- Exclusão de fornecedores
- Controle de contatos

### 📊 Dashboard

- Quantidade de produtos
- Itens em estoque
- Valor total do estoque
- Lucro potencial
- Estoque baixo
- Total de fornecedores

### 🔍 Pesquisa

- Busca de produtos
- Busca de fornecedores

### ⚠️ Modais

- Confirmação de exclusão
- Mensagens de sucesso
- Mensagens de erro

---

## 🛠️ Tecnologias

### Frontend

- React
- Material UI
- JavaScript (ES6+)

### Backend

- Node.js
- Express

### Banco de Dados

- MySQL

### Cache

- Redis

### Infraestrutura

- Docker
- Docker Compose

---

## 🏗️ Arquitetura

```text
Frontend (React)
       │
       ▼
Backend (Node.js + Express)
       │
 ┌─────┴─────┐
 ▼           ▼
MySQL      Redis
```

---

## 🚀 Como Executar

### Subir os containers

```bash
docker compose up -d
```

### Visualizar logs da aplicação

```bash
docker compose logs -f app
```

### Reiniciar a aplicação

```bash
docker compose restart app
```

### Parar os containers

```bash
docker compose down
```

---

## 📂 Estrutura do Projeto

```text
src/
├── components/
├── hooks/
├── services/
├── App.jsx
└── main.jsx
```

---

## ⚡ Redis

O Redis é utilizado como camada de cache para melhorar a performance da aplicação, reduzindo consultas repetitivas ao banco MySQL.

### Benefícios

- Respostas mais rápidas
- Menor carga no banco
- Melhor escalabilidade
- Melhor experiência do usuário

---

## 🐳 Docker

A aplicação roda inteiramente em containers Docker:

- Backend Node.js
- Banco MySQL
- Redis
- Rede interna entre serviços

Benefícios:

- Ambiente padronizado
- Facilidade de deploy
- Escalabilidade
- Configuração simplificada

---

## 📈 Melhorias Futuras

- Autenticação JWT
- Controle de usuários
- Relatórios PDF
- Exportação Excel
- Dashboard avançado
- Histórico de movimentações
- Alertas automáticos de estoque baixo

---

## 👨‍💻 Autor

**Paulo Neto**

Desenvolvedor Full Stack especializado em:

- React
- Node.js
- MySQL
- Redis
- Docker