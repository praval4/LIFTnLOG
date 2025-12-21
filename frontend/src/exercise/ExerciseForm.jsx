
import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../config';

const ExerciseForm = () => {
  const navigate = useNavigate();
  const { planId, workoutId } = useParams();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError('');
      await axios.post(`${API_BASE_URL}/api/add/exercise/${workoutId}`, { name },
        { withCredentials: true }
      );
      navigate(`/plans/${planId}/workouts/${workoutId}/exercises`);
    } catch (error) {
      console.error('Error adding exercise:', error);
      if (error.response && error.response.status === 401) {
        setError('Unauthorized: Please login first.');
      } else {
        setError('Failed to create exercise. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-start sm:items-center justify-center overflow-y-auto">
      <div className="max-w-md w-full bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-white/5 shadow-2xl p-8 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <h2 className="text-3xl font-extrabold text-white mb-2 text-center drop-shadow-lg">
          Add <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200">Exercise</span>
        </h2>
        <p className="text-center text-gray-400 mb-8 text-sm">Add a new exercise to your workout</p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-xl text-center backdrop-blur-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Exercise Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bench Press"
              required
              className="w-full bg-gray-800/50 border border-gray-700 text-white text-lg rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder-gray-600 group-hover:border-gray-600"
            />
          </div>

          <div className="pt-4 flex gap-4">
            <Link
              to={`/plans/${planId}/workouts/${workoutId}/exercises`}
              className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-400 font-semibold text-center hover:bg-gray-800 hover:text-white transition-all duration-300"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-cyan-400/10 border border-cyan-500/20 text-cyan-400 font-bold hover:bg-cyan-500/20 hover:text-cyan-300 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)] transition-all duration-300"
            >
              Add Exercise
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ExerciseForm;
