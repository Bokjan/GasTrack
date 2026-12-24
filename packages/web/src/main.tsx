import React from 'react';
import ReactDOM from 'react-dom/client';
import ThemeRoot from './ThemeRoot';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeRoot />
  </React.StrictMode>,
);
