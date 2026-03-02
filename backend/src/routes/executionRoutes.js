const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const executionController = require("../controllers/executionController");

router.post("/run", authMiddleware, executionController.runQuery);
router.get("/history", authMiddleware, executionController.getHistory);
router.post("/submit", authMiddleware, executionController.submitAssignment);
router.get("/leaderboard", executionController.getLeaderboard);

module.exports = router;