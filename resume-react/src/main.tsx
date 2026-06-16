// src/main.tsx
import { createRoot } from 'react-dom/client';
import "./shared/styles/tokens.css";
import "./shared/styles/globals.css";
import "./shared/styles/objects.css";
import "./shared/styles/utilities.css";
import "./shared/styles/print.css";
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <App />
);
