# Consumo de Energia

## Descrição

Aplicação web Full Stack desenvolvida para o gerenciamento e monitoramento de registros de consumo de energia.

O sistema permite cadastrar usuários e registrar o consumo de energia, integrando uma interface web a uma API REST desenvolvida em Node.js e um banco de dados MySQL.

## Tecnologias Utilizadas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Cors
- MySQL / MariaDB (via XAMPP / phpMyAdmin)
- mysql2
- Thunder Client

##  Passo a Passo para Testar o Projeto

### 1. Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/)
- [XAMPP](https://www.apachefriends.org/pt_br/index.html)
- Thunder Client (extensão do VS Code) ou Insomnia.

### 2. Configurar o Banco de Dados

1. Inicie o módulo **MySQL** no painel do XAMPP.
2. Acesse o phpMyAdmin pelo endereço: http://localhost/phpmyadmin.
3. Abra o arquivo `docs/script.sql` deste repositório.
4. Copie o conteúdo do arquivo.
5. No phpMyAdmin, acesse a aba **SQL**, cole o script e execute para criar o banco de dados e popular as tabelas iniciais.

### 3. Instalar Dependências e Rodar o Servidor

Clone este repositório ou baixe os arquivos do projeto.

```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
```

Acesse a pasta do projeto pelo terminal e instale as dependências:

```bash
npm install
```

Verifique as credenciais de conexão com o banco de dados no arquivo:

`src/config/db.js`

Confira as seguintes informações:

- Host
- Usuário
- Senha
- Banco de dados

### 4. Iniciar o Servidor

Execute o seguinte comando no terminal:

```bash
node server.js
```

### 5. Acessar a Aplicação

Com o servidor iniciado, acesse a interface web pelo navegador:

http://localhost:3000

---

**Projeto desenvolvido para fins acadêmicos.**
