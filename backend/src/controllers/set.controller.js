const Set = require("../models/set.model");

const createSet = async (req, res) => {
  try {
    const { name } = req.body;
    const exercise = req.params.exercise;
    const set = await Set.create({ name, exercise });
    res.status(201).json(set);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const getAllSets = async (req, res) => {
  try {
    const exercise = req.params.exercise;
    const sets = await Set.find({ exercise });
    res.status(200).json(sets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const deleteSet = async (req, res) => {
  try {
    const setId = req.params.setId;
    const set = await Set.findByIdAndDelete(setId);
    res.status(200).json(set);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const deleteAllSets = async (req, res) => {
  try {
    const exercise = req.params.exercise;
    const sets = await Set.deleteMany({ exercise });
    res.status(200).json(sets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }

}

module.exports = {
  createSet,
  getAllSets,
  deleteSet,
  deleteAllSets
}