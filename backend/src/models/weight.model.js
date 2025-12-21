const express = require('express');
const mongoose = require('mongoose');

const weightSchema = new mongoose.Schema({
  weight: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

const Weight = mongoose.model('Weight', weightSchema);

module.exports = Weight;
