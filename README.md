# Teste Tecnico 

Projeto de automacao funcional com JavaScript e Cypress para o site de demonstracao Magento:

https://magento2-demo.magebit.com/

## Objetivo

Automatizar fluxos web end-to-end e manter uma base inicial de testes de API para evolucao futura.

Fluxos cobertos:

- Cadastro de usuario
- Login
- Adicionar produto ao carrinho
- Finalizacao de compra
- Fluxo completo de compra
- Testes base de API
- Relatorio de execucao

## Requisitos

- Node.js 18 ou superior
- Cypress
- npm
- Google Chrome ou navegador compativel instalado
- Acesso a internet para executar os testes contra `https://magento2-demo.magebit.com`

## Instalacao

```bash
npm install
```

## Como executar

Abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

Executar todos os testes web em modo headless:

```bash
npm run cy:run
```

Executar todos os testes configurados, incluindo web e API:

```bash
npm run cy:all
```

Executar somente cadastro e login:

```bash
npm run cy:auth
```

Executar fluxo completo web:

```bash
npm run cy:full
```

O fluxo completo cadastra um usuario, valida que ele esta logado, adiciona produto ao carrinho e finaliza a compra.

Executar testes de API:

```bash
npm run cy:api
```

Executar o script padrao de testes:

```bash
npm test
```

## Relatorio de execucao

O projeto usa `cypress-mochawesome-reporter` para gerar relatorio HTML ao final das execucoes headless.

Essa dependencia foi mantida porque ja esta integrada ao projeto, funciona bem com Cypress moderno e anexa screenshots no HTML sem exigir configuracao adicional de merge manual. A saida JUnit XML nao foi adicionada neste momento para manter a solucao simples; ela pode ser incluida futuramente com `cypress-multi-reporters` e `mocha-junit-reporter` quando houver necessidade de CI.

Arquivo gerado:

```text
cypress/reports/html/index.html
```

Para visualizar o relatorio, abra o arquivo `cypress/reports/html/index.html` em um navegador.

Limpar relatorios e evidencias antigas:

```bash
npm run clean:reports
```

Comandos para executar e gerar relatorio:

```bash
npm run report:web
npm run report:api
npm run report:full
npm run test:report
```

Esses comandos executam, respectivamente:

- `report:web`: todos os testes web em `cypress/e2e`.
- `report:api`: testes base de API em `cypress/api`.
- `report:full`: fluxo completo de compra.
- `test:report`: todos os testes configurados no Cypress, incluindo web e API.

O relatorio contem:

- resumo de testes executados;
- status de sucesso/falha;
- tempo de execucao;
- suites e cenarios;
- screenshots embutidos em caso de falha;
- referencia aos videos gerados pelo Cypress.

Evidencias adicionais:

```text
cypress/screenshots/
cypress/videos/
cypress/downloads/
```

Essas pastas sao geradas automaticamente pelo Cypress e ficam ignoradas pelo Git.

Estrutura de saida:

```text
cypress/
  reports/
    html/
      index.html
  screenshots/
  videos/
  downloads/
```

## Estrutura

```text
cypress/
  api/
    categories.cy.js
    products.cy.js
    store.cy.js
  e2e/
    full-flow.cy.js
    auth/
      register.cy.js
      login.cy.js
    cart/
      add-product.cy.js
    checkout/
      checkout.cy.js
  fixtures/
    address.json
    api.json
    product.json
    user.json
  support/
    commands.js
    e2e.js
    pages/
      AccountPage.js
      BasePage.js
      CartPage.js
      CheckoutPage.js
      LoginPage.js
      ProductPage.js
      RegisterPage.js
cypress.config.js
package.json
README.md
scripts/
  clean-reports.js
```

Observacao: `cypress/fixtures/generated-users.json` e gerado em runtime para armazenar os ultimos usuarios cadastrados usados como massa de login. Esse arquivo esta no `.gitignore`.

## Scripts disponiveis

```json
{
  "clean:reports": "node scripts/clean-reports.js",
  "cy:open": "cypress open",
  "cy:run": "cypress run --spec \"cypress/e2e/**/*.cy.js\"",
  "cy:all": "cypress run",
  "cy:auth": "cypress run --spec cypress/e2e/auth/register.cy.js,cypress/e2e/auth/login.cy.js",
  "cy:full": "cypress run --spec cypress/e2e/full-flow.cy.js",
  "cy:api": "cypress run --spec \"cypress/api/**/*.cy.js\"",
  "test:e2e": "npm run clean:reports && npm run cy:run",
  "test:api": "npm run clean:reports && npm run cy:api",
  "test:full": "npm run clean:reports && npm run cy:full",
  "test:report": "npm run clean:reports && npm run cy:all",
  "report:web": "npm run test:e2e",
  "report:api": "npm run test:api",
  "report:full": "npm run test:full",
  "test": "npm run cy:run"
}
```

## Cenarios automatizados

### Web

- Cadastro de novo usuario com email dinamico.
- Login com o ultimo usuario cadastrado.
- Login com email invalido usando `usuarioerrad@teste.com`.
- Login com senha invalida usando `123senha`.
- Adicao de produto simples ao carrinho.
- Checkout como convidado.
- Fluxo completo: cadastro, login, carrinho e checkout.

### API

Os testes de API atuais sao uma base inicial porque ainda nao ha acesso ao Swagger/endpoints oficiais. Eles usam o endpoint publico GraphQL `/graphql` do Magento demo.

- Contrato base: consulta de configuracao basica da loja via GraphQL.
- Contrato base: consulta de produto no catalogo via GraphQL.
- Contrato base: consulta da categoria raiz via GraphQL.
- Contrato base: consulta de produto inexistente retornando lista vazia.
- Contrato base: consulta de categoria inexistente retornando lista vazia.
- Validacao tecnica: consulta de campo inexistente em configuracao da loja.
- Validacao tecnica: omissao de variavel obrigatoria na busca de produto.
- Validacao tecnica: consulta de campo inexistente em categoria.

## Massa de testes

- `cypress/fixtures/user.json`: dados de usuario demo e novo usuario.
- `cypress/fixtures/product.json`: produto usado nos testes de carrinho, checkout e API.
- `cypress/fixtures/address.json`: endereco usado no checkout.
- `cypress/fixtures/api.json`: dados esperados para testes base de API.
- `cypress/fixtures/generated-users.json`: massa gerada em runtime com os ultimos 3 usuarios cadastrados.

Os testes negativos de login usam credenciais fixas no proprio spec:

```text
usuarioerrad@teste.com
123senha
```

## Boas praticas aplicadas

- Separacao dos testes web e API.
- Organizacao dos testes web por dominio funcional.
- Page Objects para centralizar seletores e acoes de tela.
- Fixtures para dados reutilizaveis.
- Comandos customizados para funcoes compartilhadas.
- Esperas baseadas em estado da tela, rota e loaders do Magento.
- Relatorio HTML com evidencias de execucao.

## Evolucao futura da API

Os endpoints REST publicos do ambiente Magento demo retornam `401 Unauthorized`, por isso a suite atual usa GraphQL publico como base.

Quando houver acesso ao Swagger/endpoints corretos, a evolucao recomendada e:

1. Criar specs por recurso real da API, por exemplo `auth`, `customers`, `products`, `cart` e `orders`.
2. Centralizar rotas, payloads e schemas esperados em fixtures ou helpers.
3. Validar status HTTP, body, contrato obrigatorio, mensagens de erro e regras de negocio.
4. Separar testes positivos, negativos, contrato e permissao/autenticacao.
5. Substituir ou complementar os testes GraphQL atuais pelos endpoints oficiais documentados.
