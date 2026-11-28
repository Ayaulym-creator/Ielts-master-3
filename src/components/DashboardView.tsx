import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { listeningLessons } from '../data/listeningData';
import { readingLessons } from '../data/readingData';
import { writingLessons } from '../data/writingData';
import { speakingLessons } from '../data/speakingData';
import { grammarLessons } from '../data/grammarData';
import { vocabularyBank } from '../data/vocabularyData';
import { AppSection, SkillType } from '../types/ielts';

interface DashboardViewProps {
  onNavigate: (section: AppSection, options?: { skill?: SkillType; itemId?: string }) => void;
}

export function DashboardView({ onNavigate }: DashboardViewProps) {
  const { progress, setTargetBand, resetProgress } = useProgress();

  const totalLessonsCount =
    listeningLessons.length +
    readingLessons.length +
    writingLessons.length +
    speakingLessons.length +
    grammarLessons.length;

  const skillProgress = [
    {
      label: 'Listening',
      done: listeningLessons.filter((l) => progress.completedLessons.includes(l.id)).length,
      total: listeningLessons.length,
      action: () => onNavigate('skills', { skill: 'listening' }),
    },
    {
      label: 'Reading',
      done: readingLessons.filter((r) => progress.completedLessons.includes(r.id)).length,
      total: readingLessons.length,
      action: () => onNavigate('skills', { skill: 'reading' }),
    },
    {
      label: 'Writing',
      done: writingLessons.filter((w) => progress.completedLessons.includes(w.id)).length,
      total: writingLessons.length,
      action: () => onNavigate('skills', { skill: 'writing' }),
    },
    {
      label: 'Speaking',
      done: speakingLessons.filter((s) => progress.completedLessons.includes(s.id)).length,
      total: speakingLessons.length,
      action: () => onNavigate('skills', { skill: 'speaking' }),
    },
    {
      label: 'Grammar',
      done: grammarLessons.filter((g) => progress.completedLessons.includes(g.id)).length,
      total: grammarLessons.length,
      action: () => onNavigate('grammar'),
    },
  ];

  // Calculate recommended next uncompleted lessons
  const nextListening = listeningLessons.find((l) => !progress.completedLessons.includes(l.id));
  const nextReading = readingLessons.find((r) => !progress.completedLessons.includes(r.id));
  const nextWriting = writingLessons.find((w) => !progress.completedLessons.includes(w.id));
  const nextSpeaking = speakingLessons.find((s) => !progress.completedLessons.includes(s.id));
  const nextGrammar = grammarLessons.find((g) => !progress.completedLessons.includes(g.id));

  const recommendations = [
    nextListening && {
      id: nextListening.id,
      title: nextListening.title,
      meta: `Listening · ${nextListening.sectionLabel}`,
      action: () => onNavigate('skills', { skill: 'listening', itemId: nextListening.id }),
    },
    nextReading && {
      id: nextReading.id,
      title: nextReading.title,
      meta: `Reading · ${nextReading.trackType}`,
      action: () => onNavigate('skills', { skill: 'reading', itemId: nextReading.id }),
    },
    nextWriting && {
      id: nextWriting.id,
      title: nextWriting.title,
      meta: `Writing ${nextWriting.taskType} · ${nextWriting.trackType}`,
      action: () => onNavigate('skills', { skill: 'writing', itemId: nextWriting.id }),
    },
    nextSpeaking && {
      id: nextSpeaking.id,
      title: nextSpeaking.title,
      meta: `Speaking · ${nextSpeaking.topic}`,
      action: () => onNavigate('skills', { skill: 'speaking', itemId: nextSpeaking.id }),
    },
    nextGrammar && {
      id: nextGrammar.id,
      title: nextGrammar.title,
      meta: `Grammar · ${nextGrammar.category}`,
      action: () => onNavigate('grammar', { itemId: nextGrammar.id }),
    },
  ].filter(Boolean) as { id: string; title: string; meta: string; action: () => void }[];

  const avgQuizBand =
    progress.quizHistory.length > 0
      ? (
          progress.quizHistory.reduce((acc, q) => acc + q.estimatedBand, 0) /
          progress.quizHistory.length
        ).toFixed(1)
      : '—';

  const vocabPct = Math.round((progress.learnedVocabIds.length / vocabularyBank.length) * 100);
  const overallLessonsPct = Math.round(
    (progress.completedLessons.length / totalLessonsCount) * 100
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            Personal Study Analytics · Saved Locally
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
            Student Learning Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>Target Band:</span>
            <select
              value={progress.targetBand}
              onChange={(e) => setTargetBand(Number(e.target.value))}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#0F2347] dark:border-slate-700 dark:bg-[#151E32] dark:text-white"
            >
              {[6.5, 7.0, 7.5, 8.0, 8.5, 9.0].map((b) => (
                <option key={b} value={b}>
                  Band {b.toFixed(1)}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Completed Lessons</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {progress.completedLessons.length}{' '}
            <span className="text-base font-normal text-slate-400">/ {totalLessonsCount}</span>
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {overallLessonsPct}% curriculum complete
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Vocabulary Learned</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {progress.learnedVocabIds.length}{' '}
            <span className="text-base font-normal text-slate-400">/ {vocabularyBank.length}</span>
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {vocabPct}% of library mastered · {progress.bookmarkedVocabIds.length} saved
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Average Practice Band</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#7C3AED] dark:text-[#A78BFA]">
            {avgQuizBand}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Goal: Band {progress.targetBand.toFixed(1)} (unofficial estimate)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Mock Tests Completed</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {progress.mockResults.length}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {progress.quizHistory.length} total quizzes &amp; drills logged
          </p>
        </div>
      </div>

      {/* Middle Row: Skill Progress Bars + Recommended Next Lessons */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
            Progress by Module
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Click any module bar to jump directly to its exercises.
          </p>

          <div className="mt-5 space-y-4">
            {skillProgress.map((sp) => {
              const pct = sp.total > 0 ? Math.round((sp.done / sp.total) * 100) : 0;
              return (
                <div key={sp.label}>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={sp.action}
                      className="font-semibold text-[#0F2347] hover:text-[#7C3AED] cursor-pointer dark:text-slate-100 dark:hover:text-[#A78BFA]"
                    >
                      {sp.label}
                    </button>
                    <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                      {sp.done} / {sp.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#7C3AED] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
            Recommended Next Lessons
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tailored next steps based on lessons you haven’t completed yet.
          </p>

          {recommendations.length === 0 ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-xs text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                <span>All 44 Skill &amp; Grammar Lessons Completed</span>
              </div>
              <p className="mt-1">
                Try a full timed Mock Test or test yourself in the 720+ Vocabulary Quiz!
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {recommendations.map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={rec.action}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-colors hover:border-[#7C3AED] cursor-pointer dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-[#A78BFA]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                      {rec.meta}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#0F2347] dark:text-white">
                      {rec.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Quiz & Mock Test Score History */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
              Recent Quiz &amp; Mock Test Scores
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Scores reflect automated practice accuracy estimates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mock-tests')}
            className="text-xs font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
          >
            Take a Mock Test →
          </button>
        </div>

        {progress.quizHistory.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-8 text-center dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No quizzes or mock tests completed yet.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('skills', { skill: 'listening' })}
                className="rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
              >
                Try First Listening Quiz
              </button>
              <button
                type="button"
                onClick={() => onNavigate('vocabulary')}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
              >
                Practice Vocabulary
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">Module</th>
                  <th className="py-2.5 pr-4 font-semibold">Activity</th>
                  <th className="py-2.5 pr-4 font-semibold">Score</th>
                  <th className="py-2.5 pr-4 font-semibold">Est. Band</th>
                  <th className="py-2.5 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {progress.quizHistory.slice(0, 12).map((q) => (
                  <tr key={q.id}>
                    <td className="py-3 pr-4 capitalize font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                      {q.moduleType}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                      {q.title}
                    </td>
                    <td className="py-3 pr-4 font-mono-tabular text-slate-700 dark:text-slate-300">
                      {q.score} / {q.total}
                    </td>
                    <td className="py-3 pr-4 font-mono-tabular font-semibold text-[#0F2347] dark:text-white">
                      {q.estimatedBand.toFixed(1)}
                    </td>
                    <td className="py-3 font-mono-tabular text-slate-500 dark:text-slate-400">
                      {new Date(q.timestamp).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
