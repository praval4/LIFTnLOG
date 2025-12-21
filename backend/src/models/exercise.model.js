const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        workout: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Workout',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Exercise = mongoose.model('Exercise', exerciseSchema);
module.exports = Exercise;
