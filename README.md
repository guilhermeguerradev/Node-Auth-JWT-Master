# 🔐 Node Auth JWT Master

Sistema de autenticação desenvolvido com Node.js utilizando JWT (JSON
Web Token) para validar e proteger rotas da aplicação.

Este projeto demonstra como implementar autenticação segura baseada em
token, garantindo que apenas usuários autenticados possam acessar
determinadas rotas.

------------------------------------------------------------------------

![Login](./img/login.jpeg)
![PainelAdmin](./img/paineladmin.jpeg)
![PainelStandard](./img/painelstandard.jpeg)
![Register](./img/register.jpeg)
![forgout](./img/forgout.jpeg)


## 🚀 Tecnologias Utilizadas

-   Node.js\
-   Express\
-   JSON Web Token (JWT)\
-   dotenv\
-   bcrypt

------------------------------------------------------------------------

## 🔐 Como funciona a autenticação com JWT

O fluxo de autenticação funciona da seguinte forma:

1.  O usuário realiza login informando suas credenciais.
2.  O servidor valida os dados.
3.  Se estiverem corretos, o servidor gera um token JWT.
4.  Esse token é enviado para o cliente.
5.  Para acessar rotas protegidas, o cliente deve enviar o token no
    header da requisição.
6.  O backend valida o token antes de permitir o acesso.

Se o token for inválido ou não existir, o acesso é bloqueado.

Isso garante: - Segurança nas rotas privadas - Controle de sessão sem
armazenamento no servidor - Validação baseada em assinatura
criptográfica

------------------------------------------------------------------------

## 📦 Instalação

Clone o repositório:

``` bash
git clone https://github.com/guilhermeguerradev/Node-Auth-JWT-Master.git
```

Entre na pasta do projeto:

``` bash
cd Node-Auth-JWT-Master
```

Instale as dependências:

``` bash
npm install
```

------------------------------------------------------------------------

## ⚙️ Configuração do Ambiente

Para que o projeto funcione corretamente, é necessário configurar as
variáveis de ambiente.

### 1️⃣ Crie um arquivo `.env`

Existe um arquivo chamado `.env.example` no projeto.

Você deve:

-   Criar um arquivo chamado `.env`
-   Copiar o conteúdo do `.env.example`
-   Preencher as variáveis com seus próprios valores

Exemplo:

    PORT=3000
    JWT_SECRET=sua_chave_super_secreta

⚠️ O `JWT_SECRET` é essencial para que o token seja assinado e validado
corretamente.

Sem ele, a autenticação não funcionará.

------------------------------------------------------------------------

## ▶️ Executando o Projeto

Após instalar as dependências e configurar o `.env`, execute:

``` bash
npm start
```

Ou, se estiver usando nodemon:

``` bash
npm run dev
```

------------------------------------------------------------------------

## 🔒 Rotas Protegidas

As rotas protegidas utilizam um middleware que:

-   Verifica se o token foi enviado no header
-   Valida a assinatura do JWT
-   Libera o acesso somente se o token for válido

Exemplo de envio do token no header:

    Authorization: Bearer seu_token_aqui

------------------------------------------------------------------------

## 📌 Objetivo do Projeto

Projeto desenvolvido com foco educacional para demonstrar:

-   Implementação de autenticação com JWT
-   Proteção de rotas no Express
-   Uso de variáveis de ambiente com dotenv
-   Boas práticas básicas de segurança em APIs

------------------------------------------------------------------------

## 🧠 Conceitos aplicados

-   Stateless Authentication\
-   Middleware de validação\
-   Hash de senha\
-   Assinatura e verificação de token\
-   Separação de responsabilidades
