const elog = require("../models/elog.model");

async function createElog(req, res) {
  try {
    const { weight, reps, date } = req.body;
    const set = req.params.setId;
    const Elog = new elog({ weight, reps, date, set });
    await Elog.save();
    res.status(201).json(Elog);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getElogs(req, res) {
  try {
    const set = req.params.setId;
    const Elogs = await elog.find({ set });
    res.status(200).json(Elogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function deleteElog(req, res) {
  try {
    const Elog = await elog.findByIdAndDelete(req.params.id);
    res.status(200).json(Elog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function deleteAllElogs(req, res) {
  try {
    const set = req.params.setId;
    await elog.deleteMany({ set });
    res.status(200).json({ message: "All Elogs deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


module.exports = {
  createElog,
  getElogs,
  deleteElog,
  deleteAllElogs
}
