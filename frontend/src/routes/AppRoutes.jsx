import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import React from 'react';
import HomePage from '../components/HomePage.jsx';
import LoginUser from '../auth/LoginUser.jsx';
import RegisterUser from '../auth/RegisterUser.jsx';
import NavBar from '../components/NavBar.jsx';
import WeightPage from '../weight/WeightPage.jsx';
import WeightForm from '../weight/WeightForm.jsx';
import WeightGraph from '../weight/WeightGraph.jsx';
import PlanPage from '../plan/PlanPage.jsx';
import PlanForm from '../plan/PlanForm.jsx';
import WorkoutPage from '../workout/WorkoutPage.jsx';
import WorkoutForm from '../workout/WorkoutForm.jsx';
import ExercisePage from '../exercise/ExercisePage.jsx';
import ExerciseForm from '../exercise/ExerciseForm.jsx';
import ElogPage from '../exerciselog/ElogPage.jsx';
import ElogForm from '../exerciselog/Elog.form.jsx';
import SetsPage from '../sets/SetsPage.jsx';
import SetsForm from '../sets/SetsForm.jsx';
import ElogGraph from '../exerciselog/ElogGraph.jsx';

const AppRoutes = ({ isAuthenticated, login, logout }) => {
  return (
    <BrowserRouter>
      <NavBar isAuthenticated={isAuthenticated} logout={logout} />
      <Routes>
        <Route path="/auth/user/login" element={<LoginUser login={login} />} />
        <Route path="/auth/user/register" element={<RegisterUser login={login} />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/plans" element={<PlanPage />} />
        <Route path="/plans/add" element={<PlanForm isAuthenticated={isAuthenticated} />} />
        <Route path="/plans/:planId/workouts" element={<WorkoutPage />} />
        <Route path="/plans/:planId/workouts/add" element={<WorkoutForm />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises" element={<ExercisePage />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/:exerciseId/sets" element={<SetsPage />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/:exerciseId/sets/add" element={<SetsForm />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/:exerciseId/sets/:setId/logs" element={<ElogPage />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/:exerciseId/sets/:setId/logs/add" element={<ElogForm />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/:exerciseId/sets/:setId/logs/progress" element={<ElogGraph />} />
        <Route path="/plans/:planId/workouts/:workoutId/exercises/add" element={<ExerciseForm />} />
        <Route path="/weight" element={<WeightPage />} />
        <Route path="/weight/add" element={<WeightForm isAuthenticated={isAuthenticated} />} />
        <Route path="/progress" element={<WeightGraph />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;