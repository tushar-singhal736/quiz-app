import React, { createContext, useContext, useReducer, useCallback } from "react";
import { quizAPI, scoreAPI } from "../utils/api";

// ── State Shape ──────────────────────────────────────────────
const initialState = {
  quizzes: [],
  currentQuiz: null,
  currentQuestion: 0,
  answers: {},
  timeLeft: 0,
  quizStartTime: null,
  result: null,
  leaderboard: [],
  loading: false,
  error: null,
  phase: "home", // home | quiz | result
};

// ── Reducer ──────────────────────────────────────────────────
function quizReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "SET_QUIZZES":
      return { ...state, quizzes: action.payload, loading: false };
    case "SET_CURRENT_QUIZ":
      return {
        ...state,
        currentQuiz: action.payload,
        currentQuestion: 0,
        answers: {},
        result: null,
        loading: false,
        phase: "quiz",
        quizStartTime: Date.now(),
        timeLeft: action.payload.questions[0]?.timeLimit || 30,
      };
    case "SET_TIME_LEFT":
      return { ...state, timeLeft: action.payload };
    case "ANSWER_QUESTION":
      return {
        ...state,
        answers: { ...state.answers, [state.currentQuestion]: action.payload },
      };
    case "NEXT_QUESTION":
      const nextIdx = state.currentQuestion + 1;
      return {
        ...state,
        currentQuestion: nextIdx,
        timeLeft: state.currentQuiz.questions[nextIdx]?.timeLimit || 30,
      };
    case "SET_RESULT":
      return { ...state, result: action.payload, loading: false, phase: "result" };
    case "SET_LEADERBOARD":
      return { ...state, leaderboard: action.payload, loading: false };
    case "RESET_QUIZ":
      return { ...state, phase: "home", currentQuiz: null, answers: {}, result: null, currentQuestion: 0 };
    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────
const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const fetchQuizzes = useCallback(async (difficulty = null) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = difficulty
        ? await quizAPI.getByDifficulty(difficulty)
        : await quizAPI.getAll();
      dispatch({ type: "SET_QUIZZES", payload: res.data });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    }
  }, []);

  const startQuiz = useCallback(async (id) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await quizAPI.getById(id);
      dispatch({ type: "SET_CURRENT_QUIZ", payload: res.data });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    }
  }, []);

  const answerQuestion = useCallback((optionIdx) => {
    dispatch({ type: "ANSWER_QUESTION", payload: optionIdx });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: "NEXT_QUESTION" });
  }, []);

  const submitQuiz = useCallback(
    async (playerName) => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const timeTaken = Math.floor((Date.now() - state.quizStartTime) / 1000);
        const res = await quizAPI.submit(state.currentQuiz._id, state.answers);
        const resultData = res.data;

        // Save score to DB
        await scoreAPI.submit({
          playerName,
          quizId: state.currentQuiz._id,
          score: resultData.correctAnswers,
          totalQuestions: resultData.totalQuestions,
          correctAnswers: resultData.correctAnswers,
          timeTaken,
        });

        dispatch({ type: "SET_RESULT", payload: { ...resultData, timeTaken, playerName } });
      } catch (err) {
        dispatch({ type: "SET_ERROR", payload: err.message });
      }
    },
    [state.currentQuiz, state.answers, state.quizStartTime]
  );

  const fetchLeaderboard = useCallback(async (quizId = null) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = quizId
        ? await scoreAPI.getQuizLeaderboard(quizId)
        : await scoreAPI.getGlobalLeaderboard();
      dispatch({ type: "SET_LEADERBOARD", payload: res.data });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    }
  }, []);

  const resetQuiz = useCallback(() => {
    dispatch({ type: "RESET_QUIZ" });
  }, []);

  const setTimeLeft = useCallback((t) => {
    dispatch({ type: "SET_TIME_LEFT", payload: t });
  }, []);

  return (
    <QuizContext.Provider
      value={{
        ...state,
        fetchQuizzes,
        startQuiz,
        answerQuestion,
        nextQuestion,
        submitQuiz,
        fetchLeaderboard,
        resetQuiz,
        setTimeLeft,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
};
