import './App.css'
import { useState } from 'react'
import AppRoutes from './routes/AppRoutes.jsx';
import axios from 'axios';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try { return JSON.parse(localStorage.getItem('isAuthenticated') || 'false'); } catch (e) { return false; }
  });

  const login = () => {
    setIsAuthenticated(true);
    try { localStorage.setItem('isAuthenticated', 'true'); } catch (e) { }
  };

  const logout = () => {
    setIsAuthenticated(false);
    try { localStorage.setItem('isAuthenticated', 'false'); } catch (e) { }
  };


  return (
    <div className="bg-gray-900 min-h-screen">
      <AppRoutes isAuthenticated={isAuthenticated} login={login} logout={logout} />
    </div>
  )
}

export default App;
