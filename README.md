consumo de energia
Descrição
Aplicação web Full Stack desenvolvida para o gerenciamento e monitoramento de registros de consumo de energia. O sistema permite cadastrar usuários e registrar o consumo de energia, integrando uma interface web a uma API REST em Node.js e banco de dados MySQL.

Tecnologias
HTML
CSS
JS
Node.js
Express
Cors
MySQL / MariaDB (via XAMPP / phpMyAdmin)
mysql2
Thunder Client
Passo a passo para testar o projeto
1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:

Node.js
XAMPP
Thunder Client (extensão do VS Code) ou Insomnia
2. Configurar o Banco de Dados
Inicie o módulo MySQL no painel do XAMPP.
Acesse o phpMyAdmin (http://localhost/phpmyadmin).
Abra o arquivo docs/script.sql deste repositório, copie o conteúdo e execute na aba SQL para criar o banco de dados e popular as tabelas iniciais.
3. Instalar Dependências e Rodar o Servidor
Clone este repositório ou baixe os arquivos:
git clone https://github.com
Acesse a pasta do projeto pelo terminal e instale os pacotes:
npm install
Verifique as credenciais do banco no arquivo src/config/db.js (host, user, password e database).

Inicie o servidor:

node server.js
Acesse a interface web no navegador em http://localhost:3000.
