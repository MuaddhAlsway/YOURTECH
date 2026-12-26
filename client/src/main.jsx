import { installArabicTypography } from './arabicTypography'

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './styles/fonts.css';
import './index.css';
import './styles/global.css';
import './styles/Journey.css'
import App from './App.jsx';

const root = document.getElementById('root')
const disposeTypography = installArabicTypography(root)
if (import.meta.hot) import.meta.hot.dispose(disposeTypography)

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
