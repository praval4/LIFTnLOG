const Weight = require('../models/weight.model');

async function addWeight(req, res) {
  try {
    const { weight, date } = req.body;
    const userId = req.userId;
    const newWeight = new Weight({ weight, date, user: userId });
    await newWeight.save();
    res.status(201).json({ message: "Weight added successfully" });
  }
  catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function getWeight(req, res) {
  try {
    const userId = req.userId;
    const weight = await Weight.find({ user: userId });
    res.status(200).json(weight);
  }
  catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}


async function deleteWeight(req, res) {
  try {
    const userId = req.userId;
    const weightId = req.params.id;
    const weight = await Weight.findByIdAndDelete({ user: userId, _id: weightId });
    res.status(200).json({ message: "Weight deleted successfully" });
  }
  catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function deleteAllWeight(req, res) {
  try {
    const userId = req.userId;
    const weight = await Weight.deleteMany({ user: userId });
    res.status(200).json({ message: "All weights deleted successfully" });
  }
  catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  addWeight,
  getWeight,
  deleteWeight,
  deleteAllWeight
}