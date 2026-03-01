import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Amplify } from 'aws-amplify';
import App from './App.jsx';
import './index.css';

// amplify_outputs.json is generated after running `npx ampx sandbox`
// or after a deployment. Import it here once available.
try {
  const outputs = await import('../amplify_outputs.json');
  Amplify.configure(outputs.default);
} catch {
  console.warn('amplify_outputs.json not found. Run `npx ampx sandbox` to generate it.');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
