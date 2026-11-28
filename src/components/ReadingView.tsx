import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Pause, Play, RotateCcw, XCircle } from 'lucide-react';
import { readingLessons } from '../data/readingData';
import { estimateBandFromAccuracy, formatSeconds, isObjectiveAnswerCorrect } from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface ReadingViewProps {
  initialLessonId?: string;
}

export function ReadingView({ initialLessonId }: ReadingViewProps) {
  const { progress, markLessonComplete, recordQuizScore } = useProgress();
  const [selectedId, setSelectedId] = useState(initialLessonId || readingLessons[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [highlightPara, setHighlightPara] = useState<string | null>(null);
  const [trackFilter, setTrackFilter] = useState<'All' | 'Academic' | 'General Training'>('All');

  const lesson = readingLessons.find((r) => r.id === selectedId) || readingLessons[0];
  const [secondsLeft, setSecondsLeft] = useState(lesson.recommendedMinutes * 60);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (initialLessonId && readingLessons.some((r) => r.id === initialLessonId)) {
      setSelectedId(initialLessonId);
    }
  }, [initialLessonId]);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setHighlightPara(null);
    setSecondsLeft(lesson.recommendedMinutes * 60);
    setTimerActive(false);
  }, [lesson.id, lesson.recommendedMinutes]);

  useEffect(() => {
    if (!timerActive || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, submitted]);

  const filteredLessons = readingLessons.filter(
    (r) => trackFilter === 'All' || r.trackType === trackFilter
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctCount = lesson.questions.filter((q) =>
      isObjectiveAnswerCorrect(answers[q.id], q.correctAnswer, q.acceptableAnswers)
    ).length;
    const band = estimateBandFromAccuracy(correctCount, lesson.questions.length);

    setSubmitted(true);
    setTimerActive(false);
    markLessonComplete(lesson.id);
    recordQuizScore({
      moduleType: 'reading',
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
    setHighlightPara(null);
    setSecondsLeft(lesson.recommendedMinutes * 60);
    setTimerActive(false);
  };

  const correctCount = lesson.questions.filter((q) =>
    isObjectiveAnswerCorrect(answers[q.id], q.correctAnswer, q.acceptableAnswers)
  ).length;
  const bandEstimate = estimateBandFromAccuracy(correctCount, lesson.questions.length);

  return (
    <div className="space-y-6">
      {/* Lesson Picker & Filter Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#0F2347] dark:text-white">
              Reading Passages ({filteredLessons.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              MCQ · True / False / Not Given · Matching Headings · Sentence Completion
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0F172A]">
            {(['All', 'Academic', 'General Training'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTrackFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  trackFilter === tab
                    ? 'bg-white text-[#0F2347] shadow-xs dark:bg-[#7C3AED] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((item) => {
            const isSelected = item.id === lesson.id;
            const isDone = progress.completedLessons.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#7C3AED] bg-[#EDE9FE]/60 dark:border-[#A78BFA] dark:bg-[#7C3AED]/20'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:bg-slate-800'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.trackType} · {item.level} · {item.questions.length} Qs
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

      {/* Split Passage & Questions Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Academic / GT Reading Passage */}
        <article className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {lesson.trackType} · {lesson.category} · Level {lesson.level}
            </span>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 font-mono-tabular font-semibold text-[#0F2347] dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                {formatSeconds(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerActive((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
              >
                {timerActive ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{timerActive ? 'Pause' : 'Start Timer'}</span>
              </button>
            </div>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-[#0F2347] dark:text-white">
            {lesson.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{lesson.subtitle}</p>

          {lesson.headingBank && (
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0F172A]">
              <p className="text-xs font-semibold text-[#0F2347] dark:text-white">
                List of Headings
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {lesson.headingBank.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 space-y-4">
            {lesson.paragraphs.map((p) => {
              const isHighlighted = highlightPara === p.label;
              return (
                <div
                  key={p.label}
                  className={`rounded-lg p-3 transition-colors ${
                    isHighlighted
                      ? 'bg-[#EDE9FE]/70 ring-1 ring-[#7C3AED] dark:bg-[#7C3AED]/20 dark:ring-[#A78BFA]'
                      : 'bg-transparent'
                  }`}
                >
                  <p className="text-sm leading-7 text-slate-800 dark:text-slate-200">
                    <span className="mr-2 font-mono-tabular font-bold text-[#0F2347] dark:text-[#A78BFA]">
                      [{p.label}]
                    </span>
                    {p.text}
                  </p>
                </div>
              );
            })}
          </div>
        </article>

        {/* Right: Interactive Questions */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <h3 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
            Comprehension Questions
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Answer all {lesson.questions.length} items, then submit for automatic scoring and paragraph evidence.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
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
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Question {q.number} ·{' '}
                      {q.type === 'tfng'
                        ? 'True / False / Not Given'
                        : q.type === 'matching-heading'
                          ? 'Matching Headings'
                          : q.type === 'sentence-completion'
                            ? 'Sentence Completion'
                            : 'Multiple Choice'}
                    </p>
                    {submitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          correct
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {correct ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> Incorrect
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {q.prompt}
                  </p>

                  {q.type === 'sentence-completion' ? (
                    <input
                      type="text"
                      value={userVal}
                      disabled={submitted}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Type exact word(s) from passage..."
                      aria-label={`Answer for question ${q.number}`}
                      className="mt-3 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none disabled:opacity-75 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                    />
                  ) : (
                    <div className="mt-3 space-y-2">
                      {(q.options ?? []).map((opt) => {
                        const checked = userVal === opt;
                        return (
                          <label
                            key={opt}
                            className={`flex min-h-[40px] items-center gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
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

                  {submitted && (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#151E32]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#0F2347] dark:text-[#A78BFA]">
                          Correct Answer: {q.correctAnswer}
                        </span>
                        <button
                          type="button"
                          onClick={() => setHighlightPara(q.evidenceParagraph)}
                          className="font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
                        >
                          Highlight Paragraph [{q.evidenceParagraph}]
                        </button>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {!submitted ? (
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                >
                  Submit Reading Answers
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-700 dark:bg-[#0F172A]">
                    Score:{' '}
                    <strong className="font-mono-tabular text-sm text-[#0F2347] dark:text-white">
                      {correctCount} / {lesson.questions.length}
                    </strong>{' '}
                    · Est. Band:{' '}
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
                    <span>Try Again</span>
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
