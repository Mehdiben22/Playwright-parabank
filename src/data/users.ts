export const users = {
  valid: {
    // will be read from env in tests; keep here for typings only
    username: 'ENV_USERNAME',
    password: 'ENV_PASSWORD',
  },
  invalid: {
    username: 'wrong_user',
    password: 'wrong_pass',
  },
};
