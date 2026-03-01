import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  ButtonPress: a
    .model({
      userId: a.string().required(),
      userName: a.string().required(),
      userEmail: a.string().required(),
      userPicture: a.string(),
      pressedAt: a.datetime().required(),
      meetingDay: a.integer().required(), // 1-7 for day of the weeklong meeting
    })
    .authorization((allow) => [allow.authenticated()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
