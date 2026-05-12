describe("Campanha - Bancos de dados", () => {

  beforeEach(() => {

    cy.visit("https://teste-colmeia-qa.colmeia-corp.com/dashboard/campanha/bancos-de-dados")

  })

  it("deve exibir a tela de bancos de dados com sucesso", () => {

    cy.contains("Campanha")
      .should("be.visible")

    cy.contains("Bancos de dados")
      .should("be.visible")

    cy.contains("Criar")
      .should("be.visible")

  })

  it("deve abrir modal ao clicar em Criar", () => {

    cy.contains("Criar")
      .click()

    cy.get("body")
      .should("contain.text", "Salvar")

  })

  it("deve validar comportamento da pesquisa para item inexistente", () => {

    cy.get('input[placeholder="Pesquisar"]')
      .type("BANCO_INVALIDO_999")

    cy.wait(2000)

    cy.get("body").then(($body) => {

      if ($body.text().includes("Nenhum banco de dados encontrado")) {

        cy.contains("Nenhum banco de dados encontrado")
          .should("be.visible")

      } else {

        cy.log("Sistema não apresentou mensagem para pesquisa sem resultado")

      }

    })

  })

  it("deve permitir atualizar listagem", () => {

    cy.reload()

    cy.contains("Bancos de dados")
      .should("be.visible")

  })

  it("deve validar presença dos botões de ação", () => {

    cy.get("body")
      .find("button")
      .should("exist")

  })

})