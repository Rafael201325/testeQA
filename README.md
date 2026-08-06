# Automação de testes com Cypress

Projeto de Quality Engineering para uma aplicação demonstrativa de e-commerce Magento, com testes funcionais end-to-end e validações de API GraphQL.

## Tecnologias

- Cypress 13
- JavaScript
- GraphQL
- Page Objects
- Fixtures e comandos customizados
- Mochawesome Report

## Cobertura

### Web

- cadastro de usuário com dados dinâmicos;
- login positivo e negativo;
- adição de produto ao carrinho;
- checkout como visitante;
- fluxo completo de compra.

### API

- consulta de configuração da loja;
- consulta de produtos e categorias;
- recursos inexistentes;
- campos inválidos;
- variáveis obrigatórias ausentes;
- validações básicas de contrato GraphQL.

## Arquitetura

```text
cypress/
├── api/                 # cenários de API GraphQL
├── e2e/                 # testes funcionais por domínio
├── fixtures/            # massas reutilizáveis
└── support/
    ├── commands.js      # comandos customizados
    └── pages/           # Page Objects
```

## Executar

Requisitos: Node.js 18+ e npm.

```bash
npm install
npm run cy:open       # modo interativo
npm run cy:run        # testes web
npm run cy:api        # testes de API
npm run cy:full       # fluxo completo
npm run test:report   # suíte completa com relatório
```

## Relatórios e evidências

O projeto utiliza `cypress-mochawesome-reporter`.

```text
cypress/reports/html/index.html
cypress/screenshots/
cypress/videos/
```

As evidências são geradas durante a execução e ficam ignoradas pelo Git.

## Práticas demonstradas

- separação entre testes de UI e API;
- organização por domínio funcional;
- Page Object Model;
- massa de dados reutilizável e geração dinâmica de usuários;
- esperas baseadas no estado da aplicação;
- cenários positivos, negativos e de fluxo completo;
- relatórios HTML, screenshots e vídeos.

## Ambiente testado

Os testes utilizam o ambiente público Magento Demo da Magebit. Como o ambiente pertence a terceiros, disponibilidade e dados podem mudar sem aviso.

## Autor

**Rafael Siqueira**  
QA Engineer | Test Automation | APIs | CI/CD
