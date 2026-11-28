import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { mockTests } from '../data/mockTestsData';
import { MockTest } from '../types/ielts';
import { AudioTranscriptPlayer } from './AudioTranscriptPlayer';
import { SimpleChart } from './SimpleChart';
import {
  analyzeWritingDraft,
  estimateBandFromAccuracy,
  formatSeconds,
  isObjectiveAnswerCorrect,
} from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface MockTestsViewProps {
  initialTestId?: string;
}

export function MockTestsView({ initialTestId }: MockTestsViewProps) {
  const { progress, recordMockResult, recordQuizScore } = useProgress();
  const [selectedTestId, setSelectedTestId] = useState<string | null>(initialTestId || null);
  const [examStage, setExamStage] = useState<'lobby' | 'active' | 'results'>(
    initialTestId ? 'active' : 'lobby'
  );
  const [sectionTab, setSectionTab] = useState<'listening' | 'reading' | 'writing'>('listening');

  const activeTest: MockTest | undefined = useMemo(
    () => mockTests.find((m) => m.id === selectedTestId),
    [selectedTestId]
  );

  const [listeningAns, setListeningAns] = useState<Record<string, string>>({});
  const [readingAns, setReadingAns] = useState<Record<string, string>>({});
  const [task1Text, setTask1Text] = useState('');
  const [task2Text, setTask2Text] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);

  useEffect(() => {
    if (initialTestId && mockTests.some((m) => m.id === initialTestId)) {
      startTest(mockTests.find((m) => m.id === initialTestId)!);
    }
  }, [initialTestId]);

  const startTest = (test: MockTest) => {
    setSelectedTestId(test.id);
    setListeningAns({});
    setReadingAns({});
    setTask1Text('');
    setTask2Text('');
    setSecondsLeft(test.totalMinutes * 60);
    setSectionTab('listening');
    setExamStage('active');
  };

  useEffect(() => {
    if (examStage !== 'active') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [examStage]);

  const submitExam = () => {
    if (!activeTest) return;
    const lScore = activeTest.listening.questions.filter((q) =>
      isObjectiveAnswerCorrect(listeningAns[q.id], q.correctAnswer, q.acceptableAnswers)
    ).length;
    const lTotal = activeTest.listening.questions.length;
    const lBand = estimateBandFromAccuracy(lScore, lTotal);

    const rScore = activeTest.reading.questions.filter((q) =>
      isObjectiveAnswerCorrect(readingAns[q.id], q.correctAnswer, q.acceptableAnswers)
    ).length;
    const rTotal = activeTest.reading.questions.length;
    const rBand = estimateBandFromAccuracy(rScore, rTotal);

    const w1Words = task1Text.trim() ? task1Text.trim().split(/\s+/).length : 0;
    const w2Words = task2Text.trim() ? task2Text.trim().split(/\s+/).length : 0;
    const rawAvg = (lBand + rBand) / 2;
    const overall = Math.round(rawAvg * 2) / 2;

    recordMockResult({
      testId: activeTest.id,
      testTitle: activeTest.title,
      trackType: activeTest.trackType,
      listeningScore: lScore,
      listeningTotal: lTotal,
      listeningBand: lBand,
      readingScore: rScore,
      readingTotal: rTotal,
      readingBand: rBand,
      writingWordsTotal: w1Words + w2Words,
      estimatedOverallBand: overall,
    });

    recordQuizScore({
      moduleType: 'mock',
      moduleId: activeTest.id,
      title: activeTest.title,
      score: lScore + rScore,
      total: lTotal + rTotal,
      estimatedBand: overall,
    });

    setExamStage('results');
  };

  // Lobby View (4 Complete Mock Tests)
  if (examStage === 'lobby' || !activeTest) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
          <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            4 Full IELTS Practice Simulations · Listening, Reading &amp; Writing
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
            IELTS Mock Tests
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Practise under realistic timed exam conditions. Objective Listening and Reading answers are scored automatically, while Writing includes live word tracking and rubric guidance.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {mockTests.map((test, idx) => {
            const pastAttempt = progress.mockResults.find((r) => r.testId === test.id);
            return (
              <article
                key={test.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Test 0{idx + 1} · {test.trackType} · {test.difficulty}
                    </span>
                    <span className="font-mono-tabular">{test.totalMinutes} min</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#0F2347] dark:text-white">
                    {test.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {test.description}
                  </p>
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                    Includes: Listening ({test.listening.questions.length} Qs) · Reading (
                    {test.reading.questions.length} Qs) · Writing (Task 1 &amp; Task 2)
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {pastAttempt ? (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Last Practice Est.: Band {pastAttempt.estimatedOverallBand.toFixed(1)}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500 dark:text-slate-400">Not yet taken</span>
                  )}

                  <button
                    type="button"
                    onClick={() => startTest(test)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                  >
                    <span>{pastAttempt ? 'Retake Mock Test' : 'Start Mock Test'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    );
  }

  // Active Exam Runner
  if (examStage === 'active') {
    const lAnswered = activeTest.listening.questions.filter((q) => (listeningAns[q.id] ?? '').trim()).length;
    const rAnswered = activeTest.reading.questions.filter((q) => (readingAns[q.id] ?? '').trim()).length;

    return (
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Realistic Exam Control Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                Exam Simulation · {activeTest.trackType}
              </p>
              <h1 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                {activeTest.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-mono-tabular font-bold text-[#0F2347] dark:border-slate-700 dark:bg-[#0F172A] dark:text-white">
                <Clock className="h-4 w-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                <span>{formatSeconds(secondsLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setExamStage('lobby')}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
              >
                Exit Test
              </button>

              <button
                type="button"
                onClick={submitExam}
                className="rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
              >
                Submit &amp; View Results
              </button>
            </div>
          </div>

          {/* Section Switcher */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSectionTab('listening')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                sectionTab === 'listening'
                  ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0F172A] dark:text-slate-300'
              }`}
            >
              1. Listening ({lAnswered}/{activeTest.listening.questions.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('reading')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                sectionTab === 'reading'
                  ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0F172A] dark:text-slate-300'
              }`}
            >
              2. Reading ({rAnswered}/{activeTest.reading.questions.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('writing')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                sectionTab === 'writing'
                  ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0F172A] dark:text-slate-300'
              }`}
            >
              3. Writing (Task 1 &amp; 2)
            </button>
          </div>
        </div>

        {/* Section 1: Listening */}
        {sectionTab === 'listening' && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
            <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
              Section 1: Listening — {activeTest.listening.title}
            </h2>
            <div className="mt-4">
              <AudioTranscriptPlayer
                title={activeTest.listening.title}
                segments={activeTest.listening.transcript}
                allowTranscriptToggle={true}
              />
            </div>

            <div className="mt-6 space-y-4">
              {activeTest.listening.questions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                      Q{q.number}.
                    </span>
                    {q.prompt}
                  </p>
                  {q.type === 'mcq' && q.options ? (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className={`flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                            listeningAns[q.id] === opt
                              ? 'border-[#7C3AED] bg-[#EDE9FE]/60 font-semibold text-[#0F2347] dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-white'
                              : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt}
                            checked={listeningAns[q.id] === opt}
                            onChange={() =>
                              setListeningAns((prev) => ({ ...prev, [q.id]: opt }))
                            }
                            className="accent-[#7C3AED]"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={listeningAns[q.id] ?? ''}
                      onChange={(e) =>
                        setListeningAns((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Type exact answer..."
                      className="mt-3 h-10 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSectionTab('reading')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
              >
                <span>Next: Reading Section</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Section 2: Reading */}
        {sectionTab === 'reading' && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
              <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                Section 2: Reading — {activeTest.reading.title}
              </h2>
              {activeTest.reading.headingBank && (
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-[#0F172A]">
                  <p className="font-semibold text-[#0F2347] dark:text-white">Heading List</p>
                  <ul className="mt-1 space-y-1 text-slate-600 dark:text-slate-300">
                    {activeTest.reading.headingBank.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-4 space-y-4">
                {activeTest.reading.paragraphs.map((p) => (
                  <p key={p.label} className="text-sm leading-7 text-slate-800 dark:text-slate-200">
                    <strong className="mr-2 font-mono-tabular text-[#0F2347] dark:text-[#A78BFA]">
                      [{p.label}]
                    </strong>
                    {p.text}
                  </p>
                ))}
              </div>
            </article>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
              <h3 className="text-base font-bold text-[#0F2347] dark:text-white">
                Reading Questions
              </h3>
              <div className="mt-4 space-y-4">
                {activeTest.reading.questions.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                        Q{q.number}.
                      </span>
                      {q.prompt}
                    </p>
                    {q.type === 'sentence-completion' ? (
                      <input
                        type="text"
                        value={readingAns[q.id] ?? ''}
                        onChange={(e) =>
                          setReadingAns((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        placeholder="Word(s) from passage..."
                        className="mt-3 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                      />
                    ) : (
                      <div className="mt-3 space-y-2">
                        {(q.options ?? []).map((opt) => (
                          <label
                            key={opt}
                            className={`flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                              readingAns[q.id] === opt
                                ? 'border-[#7C3AED] bg-[#EDE9FE]/60 font-semibold text-[#0F2347] dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-white'
                                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt}
                              checked={readingAns[q.id] === opt}
                              onChange={() =>
                                setReadingAns((prev) => ({ ...prev, [q.id]: opt }))
                              }
                              className="accent-[#7C3AED]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSectionTab('writing')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
                >
                  <span>Next: Writing Section</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Writing */}
        {sectionTab === 'writing' && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
              <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                Writing Task 1 (150+ words)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeTest.writing.task1Prompt}
              </p>
              {activeTest.writing.task1Chart && (
                <div className="mt-4">
                  <SimpleChart chart={activeTest.writing.task1Chart} />
                </div>
              )}
              <textarea
                rows={9}
                value={task1Text}
                onChange={(e) => setTask1Text(e.target.value)}
                placeholder="Write your Task 1 response..."
                className="mt-4 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
              />
              <p className="mt-2 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                Word Count: {task1Text.trim() ? task1Text.trim().split(/\s+/).length : 0} / 150+
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
              <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                Writing Task 2 (250+ words)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeTest.writing.task2Prompt}
              </p>
              <textarea
                rows={13}
                value={task2Text}
                onChange={(e) => setTask2Text(e.target.value)}
                placeholder="Write your Task 2 essay..."
                className="mt-4 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  Word Count: {task2Text.trim() ? task2Text.trim().split(/\s+/).length : 0} / 250+
                </span>
                <button
                  type="button"
                  onClick={submitExam}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
                >
                  Submit Full Mock Test
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  // Results View
  const lCorrect = activeTest.listening.questions.filter((q) =>
    isObjectiveAnswerCorrect(listeningAns[q.id], q.correctAnswer, q.acceptableAnswers)
  ).length;
  const lTotal = activeTest.listening.questions.length;
  const lBand = estimateBandFromAccuracy(lCorrect, lTotal);

  const rCorrect = activeTest.reading.questions.filter((q) =>
    isObjectiveAnswerCorrect(readingAns[q.id], q.correctAnswer, q.acceptableAnswers)
  ).length;
  const rTotal = activeTest.reading.questions.length;
  const rBand = estimateBandFromAccuracy(rCorrect, rTotal);

  const estOverall = Math.round(((lBand + rBand) / 2) * 2) / 2;
  const t1Analysis = analyzeWritingDraft(task1Text, 150);
  const t2Analysis = analyzeWritingDraft(task2Text, 250);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#151E32]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Mock Exam Performance Report · {activeTest.trackType}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
              {activeTest.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => startTest(activeTest)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Retake
            </button>
            <button
              type="button"
              onClick={() => setExamStage('lobby')}
              className="rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
            >
              All Mock Tests
            </button>
          </div>
        </div>

        {/* Unofficial Score Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Unofficial Practice Score Notice:</strong> Band scores shown here are automated
            estimates calculated from your objective Listening and Reading accuracy plus structural
            Writing checks. Official IELTS scores can only be issued by accredited Cambridge/IDP/British Council examiners.
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Est. Practice Band</p>
            <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#7C3AED] dark:text-[#A78BFA]">
              {estOverall.toFixed(1)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Listening</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-[#0F2347] dark:text-white">
              {lCorrect}/{lTotal} · Band {lBand.toFixed(1)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Reading</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-[#0F2347] dark:text-white">
              {rCorrect}/{rTotal} · Band {rBand.toFixed(1)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Writing Output</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-[#0F2347] dark:text-white">
              {t1Analysis.wordCount + t2Analysis.wordCount} words
            </p>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="mt-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
              Listening Answer Review
            </h2>
            <div className="mt-3 space-y-3">
              {activeTest.listening.questions.map((q) => {
                const ok = isObjectiveAnswerCorrect(
                  listeningAns[q.id],
                  q.correctAnswer,
                  q.acceptableAnswers
                );
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="text-slate-900 dark:text-slate-100">
                        Q{q.number}. {q.prompt}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 ${
                          ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        {ok ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-600 dark:text-slate-300">
                      Your answer: <strong>{listeningAns[q.id] || '—'}</strong> · Key:{' '}
                      <strong>{q.correctAnswer}</strong>
                    </p>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
              Reading Answer Review
            </h2>
            <div className="mt-3 space-y-3">
              {activeTest.reading.questions.map((q) => {
                const ok = isObjectiveAnswerCorrect(
                  readingAns[q.id],
                  q.correctAnswer,
                  q.acceptableAnswers
                );
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="text-slate-900 dark:text-slate-100">
                        Q{q.number}. {q.prompt}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 ${
                          ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        {ok ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-600 dark:text-slate-300">
                      Your answer: <strong>{readingAns[q.id] || '—'}</strong> · Key:{' '}
                      <strong>{q.correctAnswer}</strong> (Paragraph {q.evidenceParagraph})
                    </p>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
              Writing Structural Check
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-[#0F172A]">
                <p className="font-bold text-[#0F2347] dark:text-white">
                  Task 1 ({t1Analysis.wordCount} words)
                </p>
                <p className="mt-1 text-[#7C3AED] dark:text-[#A78BFA]">
                  {t1Analysis.estimatedBandRange}
                </p>
                <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                  {t1Analysis.criteriaNotes.map((c) => (
                    <li key={c.criterion}>
                      <strong>{c.criterion}:</strong> {c.status}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-[#0F172A]">
                <p className="font-bold text-[#0F2347] dark:text-white">
                  Task 2 ({t2Analysis.wordCount} words)
                </p>
                <p className="mt-1 text-[#7C3AED] dark:text-[#A78BFA]">
                  {t2Analysis.estimatedBandRange}
                </p>
                <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                  {t2Analysis.criteriaNotes.map((c) => (
                    <li key={c.criterion}>
                      <strong>{c.criterion}:</strong> {c.status}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
