# MonolithBackOffice

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.2.

---

## ⚙️ Tecnologias Utilizadas

- **Frontend:** Angular 20
- **Node.js:** 20  
- **Gerenciamento de IDs:** `uuid`  
- **Backend Simulado:** `json-server` (porta 3000)  
- **Armazenamento de sessão:** `sessionStorage` (exceto senha)  

---

## 📂 Estrutura de Pastas

```text
src/app/
├── interfaces/
├── pages/
│   ├── home/
│   ├── login/
│   └── profile/
├── services/
│   ├── auth/
│   ├── clients/
│   └── menu-profile/
├── shared/
│   ├── components/
│   │   ├── header/
│   │   ├── menu/
│   │   └── modals/
│   │       ├── details-client/
│   │       └── new-cliente/
│   └── pipes/
└──────────────────────────

```
---

## ⚙️ Configuração e execução

1. Instale as dependências:

```bash
npm install
```
2. Rode o JSON Server na porta 3000:

```bash
npm run json-server
```

3. Inicie o servidor Angular:
```bash
npm run start
```

---

## 📝 Funcionalidades e Regras
### 🔑 Login

* O usuário precisa logar para acessar o sistema.
* Após login, informações do usuário ficam salvas no sessionStorage (exceto senha).

### 📋 Menu lateral

* Montado dinamicamente de acordo com o perfil do usuário.
* Cada perfil possui opções diferentes.
* Para perfil gerencial: opções adicionais como Gerenciar equipe e Relatórios.

### 🏠 Home - Carteira de Clientes

* Exibe clientes da carteira do usuário.
* Cards mostram resumo dos produtos contratados por cada cliente.
* Botão Ver detalhes para acessar informações completas do cliente.

### 👤 Detalhes do cliente

* Permite atualizar campos habilitados.
* Permite excluir cliente (necessário informar senha de acesso).

### ➕ Criar cliente

* Campos obrigatórios devem ser preenchidos.
* É possível escolher produtos e definir limites.
* Limites e produtos são atualizados de forma incremental, sem duplicação.

### 💳 Produtos

* Cartão de Crédito, Empréstimo, Financiamento, Limite de Conta.
* Campos: availableLimit, availableAmount, contractedAmount, contracted.
* Atualizações respeitam consistência de dados.

### 🔒 Regras de negócio

* O CPF/CNPJ do cliente deve ser armazenado formatado e de acordo com LGPD (*** nos dígitos intermediários).

* Contas bancárias devem ser armazenadas no formato 1234569-9.
* Campos não editáveis ficam como readonly no formulário.
* Exclusão de cliente exige confirmação via senha.

### 🎨 UI e Estilo

* Angular Material para modais, inputs, botões e checkboxes.
* SCSS modularizado (.form-grid, .product-row, .limit-input).
* Botões possuem cores padrão (warn para excluir, primary para salvar).

### 💡 Observações

* IDs de clientes gerados via UUID.
* O backend simulado com JSON Server deve estar rodando para persistência local.
* Perfis diferentes alteram dinamicamente o menu lateral e permissões.


# MonolithBackOffice

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
