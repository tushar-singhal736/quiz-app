const Score = require("../models/Score");
const Quiz = require("../models/Quiz");

// @desc    Submit a score
// @route   POST /api/scores
// @access  Public
const submitScore = async (req, res, next) => {
  try {
    const { playerName, quizId, score, totalQuestions, correctAnswers, timeTaken } = req.body;

    const quiz = await Quiz.findById(quizId).select("title difficulty passingScore");
    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found." });
    }

    const newScore = await Score.create({
      playerName,
      quizId,
      quizTitle: quiz.title,
      score,
      totalQuestions,
      correctAnswers,
      passingScore: quiz.passingScore,
      timeTaken,
      difficulty: quiz.difficulty,
    });

    res.status(201).json({ success: true, data: newScore });
  } catch (err) {
    next(err);
  }
};

// @desc    Get global leaderboard (top 20)
// @route   GET /api/scores/leaderboard
// @access  Public
const getGlobalLeaderboard = async (req, res, next) => {
  try {
    const scores = await Score.find()
      .sort({ percentage: -1, timeTaken: 1, createdAt: -1 })
      .limit(20)
      .select("-__v");

    res.json({ success: true, count: scores.length, data: scores });
  } catch (err) {
    next(err);
  }
};

// @desc    Get leaderboard for a specific quiz
// @route   GET /api/scores/leaderboard/:quizId
// @access  Public
const getQuizLeaderboard = async (req, res, next) => {
  try {
    const scores = await Score.find({ quizId: req.params.quizId })
      .sort({ percentage: -1, timeTaken: 1 })
      .limit(10)
      .select("-__v");

    res.json({ success: true, count: scores.length, data: scores });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitScore, getGlobalLeaderboard, getQuizLeaderboard };
