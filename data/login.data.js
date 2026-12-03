const username = 'tomsmith';

export const loginData = {
  validUser: { username, password: 'SuperSecretPassword!' },
  userWithInvalidPassword: { username, password: 'wrong123' },
  messages: {
    invalidPassword: 'Your password is invalid!',
    loginSuccess: 'You logged into a secure area!',
    logoutSuccess: 'You logged out of the secure area!',
  },
  flashClasses: {
    error: /error/,
    success: /success/,
  },
};
