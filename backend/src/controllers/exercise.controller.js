const Exercise = require("../models/exercise.model");

async function addExercise(req, res) {
  try {
    const { name } = req.body;
    const { workoutId } = req.params;
    const exercise = new Exercise({
      name,
      workout: workoutId
    });
    await exercise.save();
    res.status(201).json({ message: "Exercise added successfully" });
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function getAllExercises(req, res) {
  try {
    const { workoutId } = req.params;
    const exercises = await Exercise.find({ workout: workoutId });
    res.status(200).json(exercises);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function deleteExercise(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Exercise.findOneAndDelete({ _id: id });
    if (!deleted) {
      return res.status(404).json({ message: 'Exercise not found' });
    }
    res.status(200).json({ message: 'Exercise deleted successfully' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function deleteAllExercises(req, res) {
  try {
    const { workoutId } = req.params;
    await Exercise.deleteMany({ workout: workoutId });
    res.status(200).json({ message: 'All exercises in this workout deleted successfully' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  addExercise,
  getAllExercises,
  deleteExercise,
  deleteAllExercises
}

