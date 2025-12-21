const mongoose = require('mongoose');

const eLogSchema = new mongoose.Schema(
  {
    weight: {
      type: Number,
      required: true,
    },
    reps: {
      type: Number,
      required: true,
    },
    set: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Set',
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const ELog = mongoose.model('ELog', eLogSchema);
module.exports = ELog;
