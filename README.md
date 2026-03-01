# StopButton 🛑

A web app for offsite meetings. When a discussion goes off the rails, press the big red button and let everyone know it's time to **STOP**.

## Features

- 🔴 Giant red STOP button — press it to shout "STOP!" out loud (browser speech synthesis)
- 🔐 Google sign-in via Amazon Cognito
- 📊 Real-time leaderboard showing who pressed the button and how many times
- 📅 Day-by-day filter for weeklong meetings

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React + Vite                      |
| Auth      | Amazon Cognito (Google OAuth)     |
| Database  | DynamoDB (via Amplify DataStore)  |
| Hosting   | AWS Amplify Hosting               |
| Backend   | AWS Amplify Gen 2                 |

## Local Development

### Prerequisites

- Node.js 18+
- AWS account
- Google Cloud project with OAuth 2.0 credentials

### Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Set the following environment variables (or export them in your shell):

   ```bash
   export GOOGLE_CLIENT_ID=your-google-client-id
   export GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

3. **Start the Amplify sandbox** (provisions cloud resources for dev)

   ```bash
   npm run sandbox
   # or: npx ampx sandbox
   ```

   This generates `amplify_outputs.json` which the app reads at runtime.

4. **Start the dev server**

   ```bash
   npm run dev
   ```

## Deploy to AWS Amplify

1. Push this repo to GitHub.
2. Go to the [AWS Amplify Console](https://console.aws.amazon.com/amplify/).
3. Choose **"Host web app"** → connect your GitHub repo.
4. Amplify will detect `amplify.yml` and configure the build automatically.
5. Add your `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` as environment variables in the Amplify console.
6. Set `AMPLIFY_APP_URL` to your app's public URL (for OAuth callback/logout URLs).

## Setting Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials.
2. Create an **OAuth 2.0 Client ID** (Web application).
3. Add your Amplify app URL to **Authorized redirect URIs** (Cognito will provide the exact callback URL).
4. Copy the Client ID and Secret into your environment variables.
