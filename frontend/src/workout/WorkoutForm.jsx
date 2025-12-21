
import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../config';

const WorkoutForm = () => {
  const navigate = useNavigate();
  const { planId } = useParams();
  const [name, setName] = useState('');
  const [day, setDay] = useState('Monday');
  const [error, setError] = useState('');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError('');
      await axios.post(`${API_BASE_URL}/api/create/workout/${planId}`, { name, day },
        { withCredentials: true }
      );
      navigate(`/plans/${planId}/workouts`);
    } catch (error) {
      console.error('Error adding workout:', error);
      if (error.response && error.response.status === 401) {
        setError('Unauthorized: Please login first.');
      } else {
        setError('Failed to create workout. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-start sm:items-center justify-center overflow-y-auto">
      <div className="max-w-md w-full bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-white/5 shadow-2xl p-8 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-3xl"></div>

        <h2 className="text-3xl font-extrabold text-white mb-2 text-center drop-shadow-lg">
          Add <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-fuchsia-200">Workout</span>
        </h2>
        <p className="text-center text-gray-400 mb-8 text-sm">Create a new workout for your plan</p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-xl text-center backdrop-blur-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Workout Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bench Press Focus"
              required
              className="w-full bg-gray-800/50 border border-gray-700 text-white text-lg rounded-xl px-4 py-3 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all placeholder-gray-600 group-hover:border-gray-600"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="day" className="text-sm font-medium text-gray-400 ml-1">Day of Week</label>
            <div className="relative">
              <select
                id="day"
                name="day"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-700 text-white text-lg rounded-xl px-4 py-3 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all appearance-none cursor-pointer hover:border-gray-600"
              >
                {days.map((d) => (
                  <option key={d} value={d} className="bg-gray-800 text-white">
                    {d}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <Link
              to={`/plans/${planId}/workouts`}
              className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-400 font-semibold text-center hover:bg-gray-800 hover:text-white transition-all duration-300"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-fuchsia-500/20 to-fuchsia-400/10 border border-fuchsia-500/20 text-fuchsia-400 font-bold hover:bg-fuchsia-500/20 hover:text-fuchsia-300 hover:shadow-[0_0_20px_-5px_rgba(232,121,249,0.4)] transition-all duration-300"
            >
              Add Workout
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default WorkoutForm;
