
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import WorkoutCard from './WorkoutCard';
import { API_BASE_URL } from '../../config';

const WorkoutPage = () => {
  const [workouts, setWorkouts] = useState([]);
  const { planId } = useParams();

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/get/workouts/${planId}`, {
          withCredentials: true,
        });
        setWorkouts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchWorkouts();
  }, [planId]);


  const handleDelete = async (workoutId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/delete/workout/${workoutId}`,
        { withCredentials: true }
      );
      setWorkouts(workouts.filter((w) => w._id !== workoutId));
    }
    catch (error) {
      console.log(error);
    }
  }

  const handleDeleteAll = async () => {
    try {
      if (!window.confirm("Are you sure you want to delete ALL workouts in this plan?")) return;

      await axios.delete(`${API_BASE_URL}/api/delete/all/workouts/${planId}`,
        { withCredentials: true }
      );
      setWorkouts([]);
    }
    catch (error) {
      console.log(error);
    }
  }


  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
      <div className="max-w-3xl mx-auto">

        {/* Breadcrumb / Back Navigation */}
        <div className="mb-6">
          <Link to="/plans" className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Plans
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Workouts</h1>

          <div className="flex flex-wrap gap-3">
            {/* Add Button */}
            <Link to={`/plans/${planId}/workouts/add`} className="px-5 py-2.5 rounded-xl bg-gray-900 bg-gradient-to-br from-fuchsia-500/10 to-transparent border border-fuchsia-500/20 text-white font-semibold whitespace-nowrap hover:bg-fuchsia-500/10 hover:border-fuchsia-400/50 hover:shadow-[0_0_20px_-5px_rgba(232,121,249,0.3)] hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-fuchsia-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Workout
            </Link>

            {/* Delete All Button */}
            <button
              onClick={handleDeleteAll}
              className="px-5 py-2.5 rounded-xl bg-gray-900 bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 text-white font-semibold whitespace-nowrap hover:bg-red-500/10 hover:border-red-400/50 hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)] hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Delete All
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {workouts.length > 0 ? (
            workouts.map((workout) => (
              <WorkoutCard
                key={workout._id}
                id={workout._id}
                name={workout.name}
                day={workout.day}
                handleDelete={handleDelete}
              />
            ))
          ) : (
            <div className="text-center py-20 text-gray-500 bg-gray-800/30 rounded-2xl border border-white/5 border-dashed">
              <p>No workouts in this plan yet. Add one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkoutPage;
