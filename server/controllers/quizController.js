const Quiz = require("../models/Quiz");

// @desc    Get all published quizzes
// @route   GET /api/quizzes
// @access  Public
const getAllQuizzes = async (req, res, next) => {
  try {
    const { category, sort = "-createdAt" } = req.query;
    const filter = { isPublished: true };
    if (category) filter.category = category;

    const quizzes = await Quiz.find(filter)
      .select("-questions.options.isCorrect -questions.explanation")
      .sort(sort);

    res.json({ success: true, count: quizzes.length, data: quizzes });
  } catch (err) {
    next(err);
  }
};

// @desc    Get quizzes by difficulty
// @route   GET /api/quizzes/difficulty/:level
// @access  Public
const getQuizzesByDifficulty = async (req, res, next) => {
  try {
    const { level } = req.params;
    if (!["easy", "medium", "hard"].includes(level)) {
      return res.status(400).json({ success: false, message: "Invalid difficulty level." });
    }

    const quizzes = await Quiz.find({ difficulty: level, isPublished: true })
      .select("-questions.options.isCorrect -questions.explanation")
      .sort("-createdAt");

    res.json({ success: true, count: quizzes.length, data: quizzes });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single quiz (with answers hidden)
// @route   GET /api/quizzes/:id
// @access  Public
const getQuizById = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).select(
      "-questions.options.isCorrect -questions.explanation"
    );

    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found." });
    }

    // Increment play count
    await Quiz.findByIdAndUpdate(req.params.id, { $inc: { playCount: 1 } });

    res.json({ success: true, data: quiz });
  } catch (err) {
    next(err);
  }
};

// @desc    Submit answers and get result
// @route   POST /api/quizzes/:id/submit
// @access  Public
const submitQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found." });
    }

    const { answers } = req.body; // { questionIndex: optionIndex }
    let correctAnswers = 0;
    const results = [];

    quiz.questions.forEach((q, qIdx) => {
      const selectedIdx = answers[qIdx];
      const correctIdx = q.options.findIndex((o) => o.isCorrect);
      const isCorrect = selectedIdx === correctIdx;
      if (isCorrect) correctAnswers++;

      results.push({
        questionIndex: qIdx,
        question: q.question,
        selectedOption: selectedIdx !== undefined ? q.options[selectedIdx]?.text : null,
        correctOption: q.options[correctIdx]?.text,
        isCorrect,
        explanation: q.explanation,
      });
    });

    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);

    res.json({
      success: true,
      data: {
        quizTitle: quiz.title,
        totalQuestions: quiz.questions.length,
        correctAnswers,
        percentage,
        passed: percentage >= quiz.passingScore,
        passingScore: quiz.passingScore,
        results,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create a quiz
// @route   POST /api/quizzes
// @access  Public (add auth middleware in production)
const createQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.create(req.body);
    res.status(201).json({ success: true, data: quiz });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllQuizzes,
  getQuizzesByDifficulty,
  getQuizById,
  submitQuiz,
  createQuiz,
};
