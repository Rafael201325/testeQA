import loginPage from '../../support/pages/LoginPage';

const invalidLogin = {
  email: 'usuarioerrad@teste.com',
  password: '123senha',
};

describe('Login', () => {


  it('deve exibir erro ao tentar login com email invalido', () => {
    loginPage.visitLogin();
    loginPage.assertLoginFormIsVisible();

    loginPage.login(invalidLogin.email, invalidLogin.password);

    loginPage.assertInvalidLoginMessage();
  });

  it('deve exibir erro ao tentar login com senha invalida', () => {
    loginPage.visitLogin();
    loginPage.assertLoginFormIsVisible();

    loginPage.login(invalidLogin.email, invalidLogin.password);

    loginPage.assertInvalidLoginMessage();
  });
  
    it('deve autenticar usuario cadastrado com sucesso', () => {
    cy.getLastRegisteredUser().then(({ email, password }) => {
      loginPage.visitLogin();
      loginPage.assertLoginFormIsVisible();

      loginPage.login(email, password);

      loginPage.assertCustomerIsLoggedIn();
    });
  });
});
