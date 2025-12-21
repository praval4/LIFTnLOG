import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../../config';

const RegisterUser = ({ login }) => {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/signup`,
        {
          username: event.target.username.value,
          email: event.target.email.value,
          password: event.target.password.value,
        },
        {
          withCredentials: true,
        }
      );
      setError(null);
      setSuccess('Account created successfully! Redirecting...');
      console.log('User registered successfully', response.data);

      setTimeout(() => {
        login();
        navigate('/');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
      console.error('Registration error', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-800 backdrop-blur-md bg-opacity-80 rounded-2xl shadow-2xl p-8 border border-gray-700">
          {/* Header */}

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">LIFT<span className="text-blue-500">nLOG</span></h1>
            <h2 className="text-2xl font-semibold text-gray-100">Create Account</h2>
            <p className="text-gray-400 mt-2">Join our fitness community</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-700/50 rounded-lg text-red-400 text-sm flex items-start gap-3">
              <span className="text-lg">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-sm flex items-start gap-3 backdrop-blur-sm">
              <span className="text-lg">✅</span>
              <span>{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a strong password"
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-cyan-400/10 border border-cyan-500/20 text-cyan-400 font-bold hover:bg-cyan-500/20 hover:text-cyan-300 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-gray-400 mt-6">
            Already have an account?{' '}
            <Link to="/auth/user/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterUser;