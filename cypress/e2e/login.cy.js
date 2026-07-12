// Cypress E2E tests for the Login page

describe("Login Form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("submits successfully with valid inputs", () => {
    cy.get('input[name="email"]').type("dogukan@test.com");
    cy.get('input[name="password"]').type("Test1234");
    cy.get('input[name="terms"]').check();

    cy.get('button[type="submit"]').should("not.be.disabled");
    cy.get('button[type="submit"]').click();

    cy.url().should("include", "/success");
    cy.contains("Login Successful!").should("be.visible");
  });

  it("shows validation errors and keeps button disabled", () => {
    // Email yanlış
    cy.get('input[name="email"]').type("abc");
    cy.contains("Geçerli bir email giriniz.");
    cy.get("button[type='submit']").should("be.disabled");

    // Email + Password yanlış
    cy.get('input[name="password"]').type("123");

    cy.contains("Geçerli bir email giriniz.");
    cy.contains("Şifre en az 8 karakter");

    cy.get(".error-message").should("have.length", 2);
    cy.get("button[type='submit']").should("be.disabled");
  });

  it("keeps button disabled if terms are not accepted", () => {
    cy.get('input[name="email"]').type("dogukan@test.com");
    cy.get('input[name="password"]').type("Test1234");

    cy.get("button[type='submit']").should("be.disabled");
  });
});
