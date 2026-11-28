import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { listeningLessons } from '../data/listeningData';
import { AudioTranscriptPlayer } from './AudioTranscriptPlayer';
import { estimateBandFromAccuracy, isObjectiveAnswerCorrect } from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface ListeningViewProps {
  initialLessonId?: string;
}

export function ListeningView({ initialLessonId }: ListeningViewProps) {
  const { progress, markLessonComplete, recordQuizScore } = useProgress();
  const [selectedId, setSelectedId] = useState(initialLessonId || listeningLessons[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialLessonId && listeningLessons.some((l) => l.id === initialLessonId)) {
      setSelectedId(initialLessonId);
    }
  }, [initialLessonId]);

  const lesson = listeningLessons.find((l) => l.id === selectedId) || listeningLessons[0];

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [lesson.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctCount = lesson.questions.filter((q) =>
      isObjectiveAnswerCorrect(answers[q.id], q.correctAnswer, q.acceptableAnswers)
    ).length;
    const band = estimateBandFromAccuracy(correctCount, lesson.questions.length);

    setSubmitted(true);
    markLessonComplete(lesson.id);
    recordQuizScore({
      moduleType: 'listening',
      moduleId: lesson.id,
      title: lesson.title,
      score: correctCount,
      total: lesson.questions.length,
      estimatedBand: band,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const correctCount = lesson.questions.filter((q) =>
    isObjectiveAnswerCorrect(answers[q.id], q.correctAnswer, q.acceptableAnswers)
  ).length;
  const bandEstimate = estimateBandFromAccuracy(correctCount, lesson.questions.length);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Lesson Sidebar */}
      <aside className="lg:col-span-4 space-y-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
          <h3 className="text-sm font-bold text-[#0F2347] dark:text-white">
            Listening Lessons ({listeningLessons.length})
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Sections 1–4 · Multiple choice &amp; gap-fill exercises
          </p>
          <div className="mt-3 space-y-2">
            {listeningLessons.map((item, idx) => {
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
                      : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      0{idx + 1}. {item.sectionLabel}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.level} · {item.questions.length} questions · {item.accent}
                    </p>
                  </div>
                  {isDone && (
                    <CheckCircle2
                      aria-label="Completed"
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Exercise Area */}
      <div className="lg:col-span-8 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {lesson.sectionLabel} · {lesson.trackType} · Target Band {lesson.targetBand}
            </span>
            <span className="font-mono-tabular">~{lesson.durationMinutes} min</span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold text-[#0F2347] dark:text-white">
            {lesson.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{lesson.context}</p>

          <div className="mt-5">
            <AudioTranscriptPlayer
              title={lesson.title}
              accent={lesson.accent}
              segments={lesson.transcript}
            />
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {lesson.questions.map((q) => {
              const userVal = answers[q.id] ?? '';
              const correct = isObjectiveAnswerCorrect(
                userVal,
                q.correctAnswer,
                q.acceptableAnswers
              );

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0F172A]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                        Q{q.number}.
                      </span>
                      {q.prompt}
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

                  {q.type === 'mcq' && q.options && (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const checked = userVal === opt;
                        return (
                          <label
                            key={opt}
                            className={`flex min-h-[42px] items-center gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                              checked
                                ? 'border-[#7C3AED] bg-[#EDE9FE]/60 text-[#0F2347] font-semibold dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt}
                              checked={checked}
                              disabled={submitted}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className="accent-[#7C3AED]"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'gap' && (
                    <div className="mt-3">
                      <input
                        type="text"
                        value={userVal}
                        disabled={submitted}
                        onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Type your exact answer..."
                        aria-label={`Answer for question ${q.number}`}
                        className="h-10 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none disabled:opacity-75 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                      />
                    </div>
                  )}

                  {submitted && (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#151E32]">
                      <p className="font-semibold text-[#0F2347] dark:text-[#A78BFA]">
                        Answer: {q.correctAnswer}
                      </p>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              {!submitted ? (
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                >
                  Check Answers &amp; Calculate Score
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs dark:border-slate-700 dark:bg-[#0F172A]">
                    Score:{' '}
                    <strong className="font-mono-tabular text-sm text-[#0F2347] dark:text-white">
                      {correctCount} / {lesson.questions.length}
                    </strong>{' '}
                    · Estimated Practice Band:{' '}
                    <strong className="font-mono-tabular text-sm text-[#7C3AED] dark:text-[#A78BFA]">
                      {bandEstimate.toFixed(1)}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retry Lesson</span>
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
