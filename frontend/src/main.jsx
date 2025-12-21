import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import axios from 'axios';

// Global Axios Interceptor
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Auto-logout: Clear local storage
      localStorage.setItem('isAuthenticated', 'false');
      // Redirect to login if not already there
      if (!window.location.pathname.includes('/auth/user/login')) {
        window.location.href = '/auth/user/login';
      }
    }
    return Promise.reject(error);
  }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
