import { defineAuth, secret } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
    externalProviders: {
      google: {
        clientId: secret('GOOGLE_CLIENT_ID'),
        clientSecret: secret('GOOGLE_CLIENT_SECRET'),
        scopes: ['email', 'profile', 'openid'],
        attributeMapping: {
          email: 'email',
          givenName: 'given_name',
          familyName: 'family_name',
          profilePicture: 'picture',
        },
      },
      callbackUrls: [
        'http://localhost:5173',
        'https://main.d2om9rlwz7w7af.amplifyapp.com',
      ],
      logoutUrls: [
        'http://localhost:5173',
        'https://main.d2om9rlwz7w7af.amplifyapp.com',
      ],
    },
  },
  userAttributes: {
    givenName: { required: false, mutable: true },
    familyName: { required: false, mutable: true },
    profilePicture: { required: false, mutable: true },
  },
});
