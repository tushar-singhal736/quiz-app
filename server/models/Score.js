const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema(
  {
    playerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: [30, "Name cannot exceed 30 characters"],
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },
    quizTitle: { type: String },
    score: { type: Number, required: true, min: 0 },
    totalQuestions: { type: Number, required: true },
    correctAnswers: { type: Number, required: true },
    percentage: { type: Number },
    passingScore: { type: Number, default: 60 },
    timeTaken: { type: Number, default: 0 }, // seconds
    difficulty: { type: String, enum: ["easy", "medium", "hard"] },
    passed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Auto-calculate percentage and passed before save
scoreSchema.pre("save", function (next) {
  this.percentage = Math.round((this.correctAnswers / this.totalQuestions) * 100);
  this.passed = this.percentage >= this.passingScore;
  next();
});

// Index for fast leaderboard queries
scoreSchema.index({ quizId: 1, percentage: -1 });
scoreSchema.index({ percentage: -1, createdAt: -1 });

module.exports = mongoose.model("Score", scoreSchema);
