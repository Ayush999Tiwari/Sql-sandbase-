const mongoose = require("mongoose");

const userProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  question: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true
  },
  isCorrect: {
    type: Boolean,
    default: false
  },
  scoreEarned: {
    type: Number,
    default: 0
  },
  attempts: {
    type: Number,
    default: 1
  }
}, { timestamps: true });

module.exports = mongoose.model("UserProgress", userProgressSchema);