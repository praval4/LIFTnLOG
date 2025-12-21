import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const NavBar = ({ isAuthenticated, logout }) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  // Always enable dark mode class (app is dark-only)
  useEffect(() => {
    try { document.documentElement.classList.add('dark'); } catch (e) { }
  }, []);

  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setTimeout(async () => {
      try {
        await axios.post(`${API_BASE_URL}/api/logout`, {},
          { withCredentials: true })
          .catch(() => null);
      } catch (e) { }
      if (logout) logout();
      setIsLoggingOut(false);
      navigate('/');
    }, 2000);
  };

  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 w-full max-w-5xl px-4 z-50">
      <nav className="bg-gray-900/90 backdrop-blur-xl rounded-full px-4 py-2 flex items-center justify-between border border-gray-700 shadow-2xl">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 font-black text-2xl tracking-tighter drop-shadow-md">
            LIFT<span className="text-cyan-400 inline-block drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">n</span>LOG
          </Link>
          <div className="hidden sm:flex gap-3 ml-2">
            {!isAuthenticated ? (
              <>
                <Link to="/auth/user/register" className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-800 bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/20 text-white hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300">Sign Up</Link>
                <Link to="/auth/user/login" className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-800 bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/20 text-white hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300">Login</Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-900 bg-gradient-to-br from-red-500/20 to-transparent border border-red-500/20 text-white hover:text-red-300 hover:border-red-400/50 hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingOut ? 'Bye! 👋' : 'Logout'}
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!isAuthenticated && (
            <div className="sm:hidden flex gap-2">
              <Link to="/auth/user/login" className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-800 bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/20 text-white hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300">Login</Link>
              <Link to="/auth/user/register" className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-800 bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/20 text-white hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300">Sign Up</Link>
            </div>
          )}
          {isAuthenticated && (
            <div className="sm:hidden">
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gray-900 bg-gradient-to-br from-red-500/20 to-transparent border border-red-500/20 text-white hover:text-red-300 hover:border-red-400/50 hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingOut ? 'Bye! 👋' : 'Logout'}
              </button>
            </div>
          )}

          {/* Dark mode enforced by app; removed theme toggle */}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
