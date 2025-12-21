import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ElogCard from './ElogCard';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config';

const ElogPage = () => {
  const [elogs, setElogs] = useState([]);
  const { planId, workoutId, exerciseId, setId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchElogs = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/get/elog/${setId}`, {
          withCredentials: true,
        });
        setElogs(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchElogs();
  }, [setId]);

  const handleDeleteAllElogs = async () => {
    if (!window.confirm("Are you sure you want to delete ALL logs for this set?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/delete/deleteAll/elog/${setId}`,
        {
          withCredentials: true,
        }
      );
      setElogs([]);
    }
    catch (error) {
      console.log(error);
    }
  }

  const handleDelete = async (elogId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/delete/elog/${elogId}`,
        {
          withCredentials: true,
        }
      );
      setElogs(elogs.filter((elog) => elog._id !== elogId));
    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link to={`/plans/${planId}/workouts/${workoutId}/exercises/${exerciseId}/sets`} className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Sets
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Set Log</h1>

          <div className="flex flex-wrap gap-3">
            <Link to={`/plans/${planId}/workouts/${workoutId}/exercises/${exerciseId}/sets/${setId}/logs/add`} className="px-5 py-2.5 rounded-xl bg-gray-900 bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 text-white font-semibold whitespace-nowrap hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)] hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Log
            </Link>

            <Link to={`/plans/${planId}/workouts/${workoutId}/exercises/${exerciseId}/sets/${setId}/logs/progress`} className="px-5 py-2.5 rounded-xl bg-gray-900 bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 text-white font-semibold whitespace-nowrap hover:bg-blue-500/10 hover:border-blue-400/50 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 10-2 0v2a1 1 0 102 0V9z" clipRule="evenodd" />
              </svg>
              See Progress
            </Link>

            <button
              onClick={handleDeleteAllElogs}
              className="px-5 py-2.5 rounded-xl bg-gray-900 bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 text-white font-semibold whitespace-nowrap hover:bg-red-500/10 hover:border-red-400/50 hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Delete All
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {elogs.length > 0 ? (
            elogs.map((entry) => (
              <ElogCard
                key={entry._id}
                id={entry._id}
                weight={entry.weight}
                reps={entry.reps}
                date={entry.date}
                handleDelete={handleDelete}
              />
            ))
          ) : (
            <div className="text-center py-20 text-gray-500 bg-gray-800/30 rounded-2xl border border-white/5 border-dashed">
              <p>No logs yet. Start tracking!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ElogPage;
