import { useState, useCallback } from "react";

export function useQuiz(questions) {
  const [isActive, setIsActive] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [isDone, setIsDone] = useState(false);

  const start = useCallback(() => {
    setIsActive(true);
    setCurrentIndex(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers([]);
    setIsDone(false);
  }, []);

  const selectOption = useCallback(
    (index) => {
      if (!submitted) setSelected(index);
    },
    [submitted],
  );

  const submit = useCallback(() => {
    if (selected === null) return;
    setSubmitted(true);
  }, [selected]);

  const next = useCallback(() => {
    const newAnswers = [
      ...answers,
      { selected, correct: questions[currentIndex].ans },
    ];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setIsDone(true);
    }
  }, [answers, selected, questions, currentIndex]);

  const reset = useCallback(() => {
    setIsActive(false);
    setIsDone(false);
    setAnswers([]);
    setCurrentIndex(0);
    setSelected(null);
    setSubmitted(false);
  }, []);

  const score = answers.filter((a) => a.selected === a.correct).length;
  const percentage = isDone ? Math.round((score / questions.length) * 100) : 0;
  const passed = percentage >= 70;

  return {
    isActive,
    currentIndex,
    selected,
    submitted,
    answers,
    isDone,
    score,
    percentage,
    passed,
    currentQuestion: questions[currentIndex],
    totalQuestions: questions.length,
    start,
    selectOption,
    submit,
    next,
    reset,
  };
}
