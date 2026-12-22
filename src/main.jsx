import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { startFakeApi } from './mocks/fakeApi';

if (import.meta.env.DEV) {
  startFakeApi();
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
