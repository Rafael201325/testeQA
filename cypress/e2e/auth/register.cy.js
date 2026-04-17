import registerPage from '../../support/pages/RegisterPage';

describe('Cadastro de usuario', () => {
  it('deve cadastrar um novo usuario com sucesso', () => {
    cy.fixture('user').then(({ newCustomer }) => {
      cy.generateEmail(newCustomer.emailPrefix).then((email) => {
        registerPage.visitCreateAccount();
        registerPage.assertCreateAccountFormIsVisible();

        registerPage.register({
          ...newCustomer,
          email,
        });

        registerPage.assertAccountCreated();

        cy.saveRegisteredUser({
          email,
          password: newCustomer.password,
        });
      });
    });
  });
});
