Cypress.Commands.add('generateEmail', (prefix = 'qa.auto') => {
  const timestamp = Date.now();
  return `${prefix}+${timestamp}@example.com`;
});

Cypress.Commands.add('saveRegisteredUser', (user) => {
  return cy.task('saveRegisteredUser', user);
});

Cypress.Commands.add('getLastRegisteredUser', () => {
  return cy.task('getLastRegisteredUser').then((user) => {
    expect(user, 'usuario cadastrado para massa de login').to.exist;

    return user;
  });
});

const getGraphqlOperationName = (query) => {
  const operation = query.match(/\b(query|mutation)\s+([A-Za-z0-9_]+)/);

  return operation ? operation[2] : 'AnonymousOperation';
};

Cypress.Commands.add('graphqlRequest', (query, variables = {}) => {
  const operationName = getGraphqlOperationName(query);

  return cy.request({
    method: 'POST',
    url: '/graphql',
    log: false,
    body: {
      query,
      variables,
    },
  }).then((response) => {
    const hasGraphqlErrors = Boolean(response.body.errors?.length);

    Cypress.log({
      name: 'graphql',
      displayName: 'GRAPHQL',
      message: `${operationName} -> ${response.status}${hasGraphqlErrors ? ' com erro' : ''}`,
      consoleProps: () => ({
        operationName,
        variables,
        status: response.status,
        responseBody: response.body,
      }),
    });

    return response;
  });
});
