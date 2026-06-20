"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Lock, CheckCircle2, XCircle, ArrowRight, RefreshCw, Swords, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types";

const rightsChapters = [
  {
    id: "rights",
    name: "Constitutional & Voting Rights",
    icon: "📜",
    description: "Master Article 38, secret ballot, and voter registration rights.",
    category: "rights",
    color: "#C8A951",
  },
  {
    id: "positions",
    name: "Elective Positions & Leadership",
    icon: "🏛️",
    description: "Understand the six elective offices: President, Governor, Senator, Women Rep, MP, MCA.",
    category: "positions",
    color: "#3B82F6",
  },
  {
    id: "process",
    name: "Electoral Process & Voting",
    icon: "🗳️",
    description: "Learn about polling day procedures, ballot papers, and results transmission.",
    category: "process",
    color: "#22C55E",
  },
  {
    id: "devolution",
    name: "Devolution & County Governance",
    icon: "🏙️",
    description: "Explore the 47 counties, devolved functions, and public participation.",
    category: "devolution",
    color: "#F97316",
  },
  {
    id: "general",
    name: "General Civic Knowledge",
    icon: "📚",
    description: "Test your knowledge of Kenya's Constitution, history, and governance.",
    category: "general",
    color: "#7B2D8E",
  },
  {
    id: "extra",
    name: "Election Integrity & Media Literacy",
    icon: "🔍",
    description: "Spot misinformation and understand electoral safeguards.",
    category: "general",
    color: "#EC4899",
  },
];

interface QuestionWithAnswer extends QuizQuestion {
  correctIndex: number;
}

function SkeletonQuestion() {
  return (
    <div className={cn(
      "p-6 rounded-2xl animate-pulse",
      "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
    )}>
      <div className="h-5 w-48 bg-white/[0.06] rounded mb-4" />
      <div className="space-y-3 mb-6">
        <div className="h-14 w-full bg-white/[0.04] rounded-xl" />
        <div className="h-14 w-full bg-white/[0.04] rounded-xl" />
        <div className="h-14 w-full bg-white/[0.04] rounded-xl" />
        <div className="h-14 w-full bg-white/[0.04] rounded-xl" />
      </div>
    </div>
  );
}

export default function QuestPage() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [unlockedChapters, setUnlockedChapters] = useState<string[]>(["rights"]);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [chapterScore, setChapterScore] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState<QuestionWithAnswer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const allChaptersUnlocked = unlockedChapters.length === rightsChapters.length;

  useEffect(() => {
    async function fetchQuestions() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/quiz");
        if (!res.ok) throw new Error("Failed to load questions");
        const apiQuestions = await res.json();

        const { quizQuestions: fullData } = await import("@/lib/data/quiz-questions");
        const correctIndexMap = new Map(fullData.map((q) => [q.id, q.correctIndex]));

        const merged: QuestionWithAnswer[] = apiQuestions.map((q: QuizQuestion) => ({
          ...q,
          correctIndex: correctIndexMap.get(q.id) ?? 0,
        }));

        setQuizQuestions(merged);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load quiz data");
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  const chapter = rightsChapters[currentChapter];
  const chapterQuestions = useMemo(
    () => quizQuestions.filter((q) => q.category === chapter.category),
    [quizQuestions, chapter.category]
  );

  const currentQuestion = chapterQuestions[currentQuestionIndex];
  const questionsToUse = chapterQuestions.slice(0, 3);

  const handleAnswer = (index: number) => {
    if (showResult || !currentQuestion) return;
    const isAnswerCorrect = index === currentQuestion.correctIndex;
    setIsCorrect(isAnswerCorrect);
    setShowResult(true);
    setAnswers({ ...answers, [currentQuestion.id]: index });
    if (isAnswerCorrect) {
      setChapterScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setShowResult(false);
    if (currentQuestionIndex < questionsToUse.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      if (chapterScore + (isCorrect ? 1 : 0) === questionsToUse.length) {
        const newCompleted = [...completedChapters, chapter.id];
        setCompletedChapters(newCompleted);
        if (currentChapter < rightsChapters.length - 1) {
          const nextChapter = rightsChapters[currentChapter + 1];
          setUnlockedChapters([...unlockedChapters, nextChapter.id]);
        }
      }
    }
  };

  const handleChapterSelect = (index: number) => {
    const ch = rightsChapters[index];
    if (unlockedChapters.includes(ch.id)) {
      setCurrentChapter(index);
      setCurrentQuestionIndex(0);
      setShowResult(false);
      setChapterScore(0);
      setAnswers({});
    }
  };

  const handleRestart = () => {
    setCurrentChapter(0);
    setCurrentQuestionIndex(0);
    setUnlockedChapters(["rights"]);
    setCompletedChapters([]);
    setAnswers({});
    setShowResult(false);
    setChapterScore(0);
  };

  const isChapterComplete = () =>
    currentQuestionIndex >= questionsToUse.length - 1 && showResult;
  const finalScore = chapterScore + (showResult && isCorrect ? 1 : 0);
  const chapterPassed = finalScore === questionsToUse.length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Rights Quest</h1>
        <p className="text-white/40">
          Journey through six chapters of civic knowledge. Answer 3 questions correctly per chapter to unlock the next.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {rightsChapters.map((ch, i) => {
          const isUnlocked = unlockedChapters.includes(ch.id);
          const isCompleted = completedChapters.includes(ch.id);
          const isActive = currentChapter === i;

          return (
            <motion.button
              key={ch.id}
              onClick={() => handleChapterSelect(i)}
              whileHover={isUnlocked ? { scale: 1.03, y: -2 } : {}}
              className={cn(
                "p-4 rounded-xl text-center transition-all duration-300 border",
                isUnlocked
                  ? "backdrop-blur-2xl bg-white/[0.03] border-white/[0.08] hover:border-white/[0.15] cursor-pointer"
                  : "backdrop-blur-2xl bg-white/[0.01] border-white/[0.04] opacity-50 cursor-not-allowed",
                isCompleted && "border-[#C8A951]/40 shadow-[0_0_15px_rgba(200,169,81,0.1)]",
                isActive && "border-[#C8A951]/60 shadow-[0_0_20px_rgba(200,169,81,0.15)]"
              )}
            >
              <div className="text-2xl mb-1">{ch.icon}</div>
              <p
                className="text-xs font-medium leading-tight"
                style={{ color: isUnlocked ? ch.color : "rgba(255,255,255,0.2)" }}
              >
                {ch.name}
              </p>
              {isCompleted && <CheckCircle2 className="w-4 h-4 text-[#C8A951] mx-auto mt-1" />}
              {!isUnlocked && <Lock className="w-3 h-3 text-white/20 mx-auto mt-1" />}
            </motion.button>
          );
        })}
      </div>

      {loading ? (
        <SkeletonQuestion />
      ) : error ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-8 rounded-2xl text-center",
            "backdrop-blur-2xl bg-red-500/5 border border-red-500/20"
          )}
        >
          <p className="text-red-400 font-medium mb-2">Failed to load quiz questions</p>
          <p className="text-white/40 text-sm mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl text-sm bg-white/[0.05] border border-white/[0.1] text-white/60 hover:bg-white/[0.08] transition-colors"
          >
            Retry
          </button>
        </motion.div>
      ) : quizQuestions.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-8 rounded-2xl text-center",
            "backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/20"
          )}
        >
          <BookOpen className="w-16 h-16 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No questions available.</p>
        </motion.div>
      ) : allChaptersUnlocked && completedChapters.length === rightsChapters.length ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "p-10 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/30 shadow-2xl"
          )}
        >
          <Trophy className="w-20 h-20 text-[#C8A951] mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-[#C8A951] mb-3">
            Quest Complete — Civic Champion!
          </h2>
          <p className="text-white/50 max-w-lg mx-auto mb-6">
            You have mastered all six chapters of Kenya&apos;s civic knowledge. You now understand your constitutional rights, the electoral process, elective positions, devolution, and how to protect our democracy.
          </p>
          <button
            onClick={handleRestart}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 mx-auto",
              "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
            )}
          >
            <RefreshCw className="w-4 h-4" /> Play Again
          </button>
        </motion.div>
      ) : currentQuestion ? (
        <div className="space-y-6">
          <div className={cn(
            "p-4 rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/40 text-xs">
                Chapter {currentChapter + 1}: {chapter.name}
              </span>
              <span className="text-[#C8A951] text-xs font-medium">
                Question {currentQuestionIndex + 1}/{questionsToUse.length}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#C8A951] to-[#D4B55D]"
                animate={{ width: `${((currentQuestionIndex + 1) / questionsToUse.length) * 100}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className={cn(
                "p-6 rounded-2xl",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
              )}
            >
              <div className="flex items-start gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-[#C8A951] shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold text-white leading-relaxed">
                  {currentQuestion.question}
                </h3>
              </div>

              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileHover={!showResult ? { scale: 1.01 } : {}}
                    onClick={() => handleAnswer(i)}
                    disabled={showResult}
                    className={cn(
                      "w-full p-4 rounded-xl text-left text-sm transition-all duration-300 border",
                      showResult
                        ? i === currentQuestion.correctIndex
                          ? "bg-green-500/10 border-green-500/40 text-green-300"
                          : answers[currentQuestion.id] === i
                          ? "bg-red-500/10 border-red-500/30 text-red-300"
                          : "bg-white/[0.02] border-white/[0.06] text-white/30"
                        : "bg-white/[0.02] border-white/[0.08] text-white/70 hover:border-[#C8A951]/30 hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-xs text-white/40 shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </div>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div
                      className={cn(
                        "p-4 rounded-xl flex items-start gap-3",
                        isCorrect
                          ? "bg-green-500/5 border border-green-500/20"
                          : "bg-red-500/5 border border-red-500/20"
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      )}
                      <p className="text-white/60 text-sm leading-relaxed">
                        {isCorrect ? "Correct! " : "Not quite. "}
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <button
                      onClick={handleNextQuestion}
                      className={cn(
                        "w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2",
                        "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
                      )}
                    >
                      {currentQuestionIndex < questionsToUse.length - 1
                        ? "Next Question"
                        : chapterPassed
                        ? "Chapter Complete!"
                        : "Finish Chapter"}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className={cn(
          "p-8 rounded-2xl text-center",
          "backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/20"
        )}>
          <Trophy className="w-16 h-16 text-[#C8A951]/40 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white/60 mb-1">
            {completedChapters.includes(chapter.id)
              ? "Chapter Complete!"
              : "Chapter Locked"}
          </h3>
          <p className="text-white/30 text-sm">
            {completedChapters.includes(chapter.id)
              ? "You've mastered this chapter. Proceed to the next one."
              : "Complete the previous chapter to unlock this one."}
          </p>
        </div>
      )}
    </div>
  );
}
