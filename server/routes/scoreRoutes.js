const express = require("express");
const router = express.Router();
const {
  submitScore,
  getGlobalLeaderboard,
  getQuizLeaderboard,
} = require("../controllers/scoreController");

// POST /api/scores                        — Submit a score
// GET  /api/scores/leaderboard            — Global leaderboard
// GET  /api/scores/leaderboard/:quizId    — Quiz-specific leaderboard

router.post("/", submitScore);
router.get("/leaderboard", getGlobalLeaderboard);
router.get("/leaderboard/:quizId", getQuizLeaderboard);

module.exports = router;
