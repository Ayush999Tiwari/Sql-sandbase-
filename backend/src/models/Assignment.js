require("dotenv").config();
const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  question: { type: String, required: true },
  difficulty: { type: String, required: true },
  expectedQuery: { type: String },
  expectedOutput: { type: Object },
  sampleTables: { type: Array },
  seqId: { type: Number, unique: true }
});

// Export the Mongoose model
module.exports = mongoose.model("Assignment", assignmentSchema);