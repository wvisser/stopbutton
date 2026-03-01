import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
    externalProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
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
        process.env.AMPLIFY_APP_URL ?? '',
      ].filter(Boolean),
      logoutUrls: [
        'http://localhost:5173',
        process.env.AMPLIFY_APP_URL ?? '',
      ].filter(Boolean),
    },
  },
  userAttributes: {
    givenName: { required: false, mutable: true },
    familyName: { required: false, mutable: true },
    profilePicture: { required: false, mutable: true },
  },
});
