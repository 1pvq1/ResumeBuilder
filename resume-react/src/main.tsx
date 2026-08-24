// src/main.tsx
import { createRoot } from 'react-dom/client';
import "./shared/styles/entries/core.entry.css";
import "./shared/styles/entries/themes.entry.css";
import App from "./app/App";

createRoot(document.getElementById('root')!).render(
  <App />
);
