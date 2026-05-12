# Teste Técnico QA - Colmeia

Projeto desenvolvido para o teste técnico de QA utilizando Cypress.

## Objetivo

Realizar análise exploratória da aplicação Colmeia QA, identificar possíveis comportamentos inesperados e automatizar cenários relevantes do módulo:

Campanha > Bancos de dados

## Tecnologias utilizadas

- Cypress
- JavaScript
- Node.js

## Cenários automatizados

- Deve exibir a tela de bancos de dados com sucesso
- Deve abrir modal ao clicar em Criar
- Deve validar comportamento da pesquisa para item inexistente
- Deve permitir atualizar listagem
- Deve validar presença dos botões de ação

## Evidências da execução

Resultado da execução local:

- Passed: 5
- Failed: 0
- Pending: 0

## Pontos observados durante análise exploratória

### BUG 01 - Pesquisa sem feedback visual claro

**Esperado:**  
Ao pesquisar um item inexistente, o sistema deveria apresentar feedback visual claro informando ausência de resultados.

**Obtido:**  
O sistema não apresentou mensagem explícita de item não encontrado durante a pesquisa.

**Impacto:**  
Pode gerar dúvida operacional e dificultar entendimento do resultado da busca.

---

### BUG 02 - Ações destrutivas sem confirmação evidente

**Esperado:**  
Ações como arquivar ou apagar deveriam possuir confirmação explícita antes da execução.

**Obtido:**  
As ações aparentam ser executadas diretamente pelos ícones.

**Impacto:**  
Risco de ação indevida por clique acidental.

## Como executar o projeto

Instalar dependências:

```bash
npm install
```

Abrir Cypress em modo interativo:

```bash
npx cypress open
```

Executar em modo headless:

```bash
npx cypress run
```

## Estrutura do projeto

```txt
colmeia-qa-cypress/
├── cypress/
│   └── e2e/
│       └── bancos-de-dados.cy.js
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Observação

Os testes foram organizados priorizando clareza, rastreabilidade e validação objetiva entre comportamento esperado e comportamento obtido.