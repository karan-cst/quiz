import api from "./api.js";

export const quizService = {
  /**
   * POST /api/quiz/:moduleId/start
   * Returns: { attemptId, attemptNumber, moduleId, moduleTitle, passingScore, questions }
   */
  start: async (moduleId) => {
    const { data } = await api.post(`/quiz/${moduleId}/start`);
    return data;
  },

  /**
   * POST /api/quiz/:moduleId/submit
   * Body: { attemptId, answers: [{ questionId, selectedOption }] }
   * Returns: { attemptId, scorePercent, correctCount, totalQuestions, passed, results, courseProgress }
   */
  submit: async (moduleId, { attemptId, answers }) => {
    const { data } = await api.post(`/quiz/${moduleId}/submit`, {
      attemptId,
      answers,
    });
    return data;
  },

  /**
   * GET /api/quiz/:moduleId/attempts
   * Returns attempt history for a module
   */
  getAttempts: async (moduleId) => {
    const { data } = await api.get(`/quiz/${moduleId}/attempts`);
    return data;
  },

  /**
   * GET /api/quiz/:moduleId/attempts/:attemptId
   * Returns full detail of a single attempt with per-question breakdown
   */
  getAttemptDetail: async (moduleId, attemptId) => {
    const { data } = await api.get(`/quiz/${moduleId}/attempts/${attemptId}`);
    return data;
  },
};
