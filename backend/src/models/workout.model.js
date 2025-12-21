const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        day: {
            type: String,
            required: true,
        },
        plan: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Plan',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Workout = mongoose.model('Workout', workoutSchema);
module.exports = Workout;
