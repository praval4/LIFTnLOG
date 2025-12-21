const Workout = require("../models/workout.model");

async function createWorkout(req, res) {
  try {
    const Plan = req.params.planId;
    const { name, day } = req.body;
    const workout = await Workout.create({
      plan: Plan,
      name: name,
      day: day,
    });
    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

async function getWorkouts(req, res) {
  try {
    const planId = req.params.planId;
    const workouts = await Workout.find({ plan: planId });
    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

async function deleteWorkout(req, res) {
  try {
    const workoutId = req.params.id;
    const deleted = await Workout.findOneAndDelete({ _id: workoutId });
    if (!deleted) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.status(200).json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteAllWorkouts(req, res) {
  try {
    const planId = req.params.planId;
    await Workout.deleteMany({ plan: planId });
    res.status(200).json({ message: 'All workouts in this plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createWorkout,
  getWorkouts,
  deleteWorkout,
  deleteAllWorkouts,
};
