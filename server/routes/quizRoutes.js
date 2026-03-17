const express = require("express");
const router = express.Router();
const {
  getAllQuizzes,
  getQuizzesByDifficulty,
  getQuizById,
  submitQuiz,
  createQuiz,
} = require("../controllers/quizController");

// GET  /api/quizzes                   — All quizzes
// GET  /api/quizzes/difficulty/:level — Filter by difficulty
// GET  /api/quizzes/:id               — Single quiz
// POST /api/quizzes                   — Create quiz
// POST /api/quizzes/:id/submit        — Submit answers

router.get("/", getAllQuizzes);
router.get("/difficulty/:level", getQuizzesByDifficulty);
router.get("/:id", getQuizById);
router.post("/:id/submit", submitQuiz);
router.post("/", createQuiz);

module.exports = router;
