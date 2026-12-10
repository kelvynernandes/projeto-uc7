# Projeto UC7 - Gerador de identidade falsa

## Sobre o projeto

Página web que gera dados fictícios com a biblioteca **@faker-js/faker**. A cada clique, mostra um nome, um e-mail e uma cidade brasileira.

Os dados são inventados e o e-mail não recebe mensagens.

## Funcionalidades

- Gerar um novo usuário fictício
- Copiar o e-mail gerado
- Sortear cidades de todas as regiões do Brasil

## Tecnologias utilizadas

- Node.js
- Express
- @faker-js/faker
- HTML, CSS e JavaScript

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
node server.js
```

Acesse no navegador: http://localhost:3000

## Rota da API

`GET /usuario` retorna um usuário em JSON com `nome`, `email` e `cidade`.

## Estrutura

```
server.js          # back-end
public/index.html  # estrutura da página
public/style.css   # visual
public/script.js   # interação
```

## Documentação oficial

https://fakerjs.dev/