const { Pool } = require("pg");
const Execution = require("../models/Execution");
const Assignment = require("../models/Assignment");
const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: { rejectUnauthorized: false }
});

exports.runQuery = async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ message: "Query is required" });
  }

  if (!query.trim().toLowerCase().startsWith("select")) {
    return res.status(403).json({ message: "Only SELECT queries allowed" });
  }

  try {
    const result = await pool.query(query);
    await Execution.create({
      user: req.user.id,
      query,
      result: result.rows
    });

    res.json({
      success: true,
      rows: result.rows
    });

  } catch (error) {

    await Execution.create({
      user: req.user.id,
      query,
      error: error.message
    });

    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};
exports.getHistory = async (req, res) => {
  try {
    const history = await Execution.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.submitAssignment = async (req, res) => {
  const { assignmentId, query } = req.body;

  if (!query || !assignmentId) {
    return res.status(400).json({ message: "assignmentId and query required" });
  }

  try {
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const userResult = await pool.query(query);
    const expectedResult = await pool.query(assignment.expectedQuery);

    const isCorrect =
      JSON.stringify(userResult.rows) ===
      JSON.stringify(expectedResult.rows);

    res.json({
      correct: isCorrect,
      userRows: userResult.rows,
      expectedRows: expectedResult.rows
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await UserProgress.aggregate([
      {
        $group: {
          _id: "$user",
          totalScore: { $sum: "$scoreEarned" }
        }
      },
      { $sort: { totalScore: -1 } }
    ]);

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};