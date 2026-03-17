const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, required: true, default: false },
});

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true, trim: true },
  options: {
    type: [optionSchema],
    validate: {
      validator: (opts) => opts.length >= 2 && opts.length <= 4,
      message: "Each question must have 2–4 options.",
    },
  },
  explanation: { type: String, default: "" },
  timeLimit: { type: Number, default: 30 }, // seconds
});

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: ["JavaScript","Python","Java","C/C++","DSA","DBMS","OS","COA","Networks","Mathematics","React","Node.js","TypeScript","Git","SystemDesign","MongoDB","Express","CSS","General"],
      default: "General",
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (qs) => qs.length >= 1,
        message: "Quiz must have at least one question.",
      },
    },
    totalQuestions: { type: Number },
    passingScore: { type: Number, default: 60 }, // percentage
    isPublished: { type: Boolean, default: true },
    playCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Auto-set totalQuestions before save
quizSchema.pre("save", function (next) {
  this.totalQuestions = this.questions.length;
  next();
});

module.exports = mongoose.model("Quiz", quizSchema);
