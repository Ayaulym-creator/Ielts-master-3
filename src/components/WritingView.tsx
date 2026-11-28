import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Pause, Play, RotateCcw } from 'lucide-react';
import { writingLessons } from '../data/writingData';
import { SimpleChart } from './SimpleChart';
import { analyzeWritingDraft, formatSeconds } from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface WritingViewProps {
  initialLessonId?: string;
}

export function WritingView({ initialLessonId }: WritingViewProps) {
  const { progress, markLessonComplete, saveWritingDraft } = useProgress();
  const [selectedId, setSelectedId] = useState(initialLessonId || writingLessons[0].id);
  const [activeGuideTab, setActiveGuideTab] = useState<'editor' | 'sample' | 'structure' | 'vocab'>('editor');
  const [trackFilter, setTrackFilter] = useState<'All' | 'Academic' | 'General Training'>('All');

  const lesson = writingLessons.find((w) => w.id === selectedId) || writingLessons[0];
  const [draft, setDraft] = useState(() => progress.writingDrafts[lesson.id] || '');
  const [secondsLeft, setSecondsLeft] = useState(lesson.recommendedMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (initialLessonId && writingLessons.some((w) => w.id === initialLessonId)) {
      setSelectedId(initialLessonId);
    }
  }, [initialLessonId]);

  useEffect(() => {
    setDraft(progress.writingDrafts[lesson.id] || '');
    setSecondsLeft(lesson.recommendedMinutes * 60);
    setTimerRunning(false);
  }, [lesson.id, lesson.recommendedMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const analysis = useMemo(() => analyzeWritingDraft(draft, lesson.minWords), [draft, lesson.minWords]);
  const filteredLessons = writingLessons.filter(
    (w) => trackFilter === 'All' || w.trackType === trackFilter
  );

  const handleDraftChange = (val: string) => {
    setDraft(val);
    saveWritingDraft(lesson.id, val);
  };

  const handleMarkDone = () => {
    saveWritingDraft(lesson.id, draft);
    markLessonComplete(lesson.id);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Lesson List */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
          <h3 className="text-sm font-bold text-[#0F2347] dark:text-white">
            Writing Tasks ({filteredLessons.length})
          </h3>
          <div className="mt-2.5 flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0F172A]">
            {(['All', 'Academic', 'General Training'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTrackFilter(tab)}
                className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  trackFilter === tab
                    ? 'bg-white text-[#0F2347] shadow-xs dark:bg-[#7C3AED] dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab === 'General Training' ? 'General' : tab}
              </button>
            ))}
          </div>

          <div className="mt-3 space-y-2">
            {filteredLessons.map((item) => {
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
                      {item.taskType} · {item.trackType} · {item.minWords}+ words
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

      {/* Right Workspace */}
      <div className="lg:col-span-8 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {lesson.taskType} · {lesson.trackType} · {lesson.category} · {lesson.level}
            </span>
            <span className="font-mono-tabular">
              Recommended {lesson.recommendedMinutes} min · Min {lesson.minWords} words
            </span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold text-[#0F2347] dark:text-white">
            {lesson.title}
          </h2>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200">
            {lesson.prompt}
          </div>

          {lesson.chartData && (
            <div className="mt-4">
              <SimpleChart chart={lesson.chartData} />
            </div>
          )}

          {/* Workspace Mode Tabs */}
          <div className="mt-6 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
            {(
              [
                { id: 'editor', label: 'Practice Editor & Criteria' },
                { id: 'sample', label: 'Band 7–9 Sample Answer' },
                { id: 'structure', label: 'Essay Structure Guide' },
                { id: 'vocab', label: 'Vocabulary & Linking Words' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGuideTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeGuideTab === tab.id
                    ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeGuideTab === 'editor' && (
            <div className="mt-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular font-semibold text-[#0F2347] dark:text-white">
                    <Clock className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                    {formatSeconds(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
                  >
                    {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    <span>{timerRunning ? 'Pause' : 'Start Timer'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(lesson.recommendedMinutes * 60);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-600 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
                  Word Count:{' '}
                  <strong
                    className={
                      analysis.wordCount >= lesson.minWords
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#0F2347] dark:text-white'
                    }
                  >
                    {analysis.wordCount}
                  </strong>{' '}
                  / {lesson.minWords}+ target · {analysis.paragraphCount} paragraphs
                </div>
              </div>

              <textarea
                rows={11}
                value={draft}
                onChange={(e) => handleDraftChange(e.target.value)}
                placeholder={`Write your ${lesson.taskType} response here... Separate paragraphs with a blank line for accurate structure analysis.`}
                aria-label="IELTS Writing Practice Editor"
                className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
              />

              {/* 4 Assessment Criteria Self-Check */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">
                    IELTS Assessment Criteria Analyzer
                  </h4>
                  <span className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                    {analysis.estimatedBandRange}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Automated structural and lexical indicators are unofficial practice guides; compare closely with the Band 8 model.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {analysis.criteriaNotes.map((item) => (
                    <div
                      key={item.criterion}
                      className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#151E32]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {item.criterion}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            item.status === 'Strong'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : item.status === 'Developing'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.feedback}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Your draft saves automatically to your browser.
                </span>
                <button
                  type="button"
                  onClick={handleMarkDone}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {progress.completedLessons.includes(lesson.id)
                      ? 'Completed (Saved)'
                      : 'Mark Writing Lesson Complete'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeGuideTab === 'sample' && (
            <div className="mt-5 space-y-5">
              {lesson.sampleAnswers.map((sample) => (
                <div key={sample.band} className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                      Model Response · {sample.band}
                    </span>
                    <span className="font-mono-tabular">{sample.wordCount} words</span>
                  </div>
                  {sample.paragraphs.map((p) => (
                    <div
                      key={p.role}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                    >
                      <p className="text-xs font-bold text-[#0F2347] dark:text-[#A78BFA]">
                        {p.role}
                      </p>
                      <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        {p.text}
                      </p>
                      <p className="mt-2.5 border-t border-slate-200 pt-2 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        Examiner Note: {p.note}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {activeGuideTab === 'structure' && (
            <div className="mt-5 space-y-3">
              {lesson.structureGuide.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">{s.step}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeGuideTab === 'vocab' && (
            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">
                  High-Band Topic Vocabulary
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {lesson.usefulVocabulary.map((v) => (
                    <div
                      key={v.phrase}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0F172A]"
                    >
                      <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                        {v.phrase}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{v.usage}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">
                  Cohesive Linking Expressions
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {lesson.linkingWords.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => {
                        handleDraftChange(draft ? `${draft} ${word} ` : `${word} `);
                        setActiveGuideTab('editor');
                      }}
                      title="Insert into editor"
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 cursor-pointer hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
                    >
                      + {word}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
