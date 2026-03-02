const mongoose = require("mongoose");

const executionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  query: {
    type: String,
    required: true
  },
  result: {
    type: Object
  },
  error: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Execution", executionSchema);