import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { grammarLessons } from '../data/grammarData';
import { estimateBandFromAccuracy, isObjectiveAnswerCorrect } from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface GrammarViewProps {
  initialLessonId?: string;
}

export function GrammarView({ initialLessonId }: GrammarViewProps) {
  const { progress, markLessonComplete, recordQuizScore } = useProgress();
  const [selectedId, setSelectedId] = useState(initialLessonId || grammarLessons[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialLessonId && grammarLessons.some((g) => g.id === initialLessonId)) {
      setSelectedId(initialLessonId);
    }
  }, [initialLessonId]);

  const lesson = grammarLessons.find((g) => g.id === selectedId) || grammarLessons[0];

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [lesson.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const score = lesson.exercises.filter((ex) =>
      isObjectiveAnswerCorrect(answers[ex.id], ex.correctAnswer, ex.acceptableAnswers)
    ).length;
    const band = estimateBandFromAccuracy(score, lesson.exercises.length);
    setSubmitted(true);
    markLessonComplete(lesson.id);
    recordQuizScore({
      moduleType: 'grammar',
      moduleId: lesson.id,
      title: lesson.title,
      score,
      total: lesson.exercises.length,
      estimatedBand: band,
    });
  };

  const correctCount = lesson.exercises.filter((ex) =>
    isObjectiveAnswerCorrect(answers[ex.id], ex.correctAnswer, ex.acceptableAnswers)
  ).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
          {grammarLessons.length} Core Grammar Modules · A2–B2 Foundations to Band 8.5 Structures
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
          IELTS Grammar Mastery
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Lesson List */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
            <h2 className="text-sm font-bold text-[#0F2347] dark:text-white">Grammar Syllabus</h2>
            <div className="mt-3 space-y-2">
              {grammarLessons.map((item, idx) => {
                const isSelected = item.id === lesson.id;
                const isDone = progress.completedLessons.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#7C3AED] bg-[#EDE9FE]/60 dark:border-[#A78BFA] dark:bg-[#7C3AED]/20'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        0{idx + 1}. {item.category} · {item.level}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                    </div>
                    {isDone && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Lesson Content & Interactive Exercises */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lesson.category} · Level {lesson.level} · Impact: {lesson.bandImpact}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F2347] dark:text-white">
              {lesson.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {lesson.summary}
            </p>

            {/* Rules & Upgrades */}
            <div className="mt-6 space-y-4">
              {lesson.rules.map((rule) => (
                <div
                  key={rule.heading}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <h3 className="text-sm font-bold text-[#0F2347] dark:text-white">
                    {rule.heading}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {rule.explanation}
                  </p>
                  {rule.formula && (
                    <p className="mt-2 rounded-md bg-white px-3 py-1.5 font-mono-tabular text-xs text-[#7C3AED] border border-slate-200 dark:border-slate-700 dark:bg-[#151E32] dark:text-[#A78BFA]">
                      Structure: {rule.formula}
                    </p>
                  )}

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 text-xs dark:border-rose-900/50 dark:bg-rose-950/25">
                      <span className="font-semibold text-rose-700 dark:text-rose-400">
                        Common Mistake
                      </span>
                      <p className="mt-1 text-slate-700 dark:text-slate-200">
                        {rule.commonMistake}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/25">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Band 8.0 Upgrade
                      </span>
                      <p className="mt-1 text-slate-700 dark:text-slate-200">
                        {rule.bandUpgrade}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Exercises */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
              <h3 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                Practice Check ({lesson.exercises.length} Exercises)
              </h3>

              {lesson.exercises.map((ex, idx) => {
                const userVal = answers[ex.id] ?? '';
                const correct = isObjectiveAnswerCorrect(
                  userVal,
                  ex.correctAnswer,
                  ex.acceptableAnswers
                );

                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0F172A]/70"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                          {idx + 1}.
                        </span>
                        {ex.prompt}
                      </p>
                      {submitted && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                            correct
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {correct ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" /> Correct
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" /> Incorrect
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    {ex.type === 'mcq' && ex.options ? (
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {ex.options.map((opt) => (
                          <label
                            key={opt}
                            className={`flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                              userVal === opt
                                ? 'border-[#7C3AED] bg-[#EDE9FE]/60 font-semibold text-[#0F2347] dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-white'
                                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name={ex.id}
                              value={opt}
                              checked={userVal === opt}
                              disabled={submitted}
                              onChange={() => setAnswers((prev) => ({ ...prev, [ex.id]: opt }))}
                              className="accent-[#7C3AED]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={userVal}
                        disabled={submitted}
                        onChange={(e) => setAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                        placeholder="Type your answer..."
                        className="mt-3 h-10 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                      />
                    )}

                    {submitted && (
                      <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-[#0F2347] dark:text-[#A78BFA]">
                          Answer: {ex.correctAnswer}
                        </strong>{' '}
                        — {ex.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {!submitted ? (
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
                  >
                    Check Grammar Answers
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="text-sm font-semibold text-[#0F2347] dark:text-white">
                      Score:{' '}
                      <span className="font-mono-tabular">
                        {correctCount} / {lesson.exercises.length}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Retry
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
