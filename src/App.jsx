import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import StopButton from './components/StopButton';
import Leaderboard from './components/Leaderboard';
import './App.css';

function App() {
  return (
    <Authenticator
      socialProviders={['google']}
      hideSignUp={false}
      components={{
        Header() {
          return (
            <div className="auth-header">
              <h1>🛑 StopButton</h1>
              <p>Sign in to join the meeting</p>
            </div>
          );
        },
      }}
    >
      {({ signOut, user }) => (
        <div className="app">
          <header className="app-header">
            <span className="app-title">🛑 StopButton</span>
            <div className="user-info">
              {user?.signInDetails?.loginId && (
                <span className="user-email">{user.signInDetails.loginId}</span>
              )}
              <button className="sign-out-btn" onClick={signOut}>
                Sign out
              </button>
            </div>
          </header>

          <main className="app-main">
            <StopButton user={user} />
            <Leaderboard />
          </main>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
