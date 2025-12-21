const mongoose = require("mongoose");

const setSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    exercise: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exercise',
      required: true
    },
  },
  {
    timestamps: true,
  }
);

const Set = mongoose.model('Set', setSchema);
module.exports = Set;
