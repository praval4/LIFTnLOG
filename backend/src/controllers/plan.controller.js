const Plan = require('../models/plan.model');

async function createPlan(req, res) {
  try {
    const { name } = req.body;
    const plan = await Plan.create({
      name,
      user: req.user._id
    });
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


async function fetchPlan(req, res) {
  try {
    const plans = await Plan.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deletePlan(req, res) {
  try {
    const planId = req.params.id;
    // ensure user owns the plan
    const deleted = await Plan.findOneAndDelete({ _id: planId, user: req.user._id });
    if (!deleted) {
      return res.status(404).json({ message: 'Plan not found or unauthorized' });
    }
    res.status(200).json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteAll(req, res) {
  try {
    await Plan.deleteMany({ user: req.user._id });
    res.status(200).json({ message: 'All plans deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createPlan,
  fetchPlan,
  deletePlan,
  deleteAll,
};