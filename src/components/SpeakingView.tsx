import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Mic, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { speakingLessons } from '../data/speakingData';
import { formatSeconds, speakPhrase } from '../utils/scoring';
import { useProgress } from '../context/ProgressContext';

interface SpeakingViewProps {
  initialLessonId?: string;
}

export function SpeakingView({ initialLessonId }: SpeakingViewProps) {
  const { progress, markLessonComplete } = useProgress();
  const [selectedId, setSelectedId] = useState(initialLessonId || speakingLessons[0].id);
  const [activePart, setActivePart] = useState<'part1' | 'part2' | 'part3'>('part2');
  const [showSample, setShowSample] = useState(false);

  // Cue card prep & speak timer
  const lesson = speakingLessons.find((s) => s.id === selectedId) || speakingLessons[0];
  const [timerMode, setTimerMode] = useState<'idle' | 'prep' | 'speak'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(lesson.part2CueCard.prepSeconds);

  // Real audio recorder state
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [recordDuration, setRecordDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (initialLessonId && speakingLessons.some((s) => s.id === initialLessonId)) {
      setSelectedId(initialLessonId);
    }
  }, [initialLessonId]);

  useEffect(() => {
    setTimerMode('idle');
    setSecondsLeft(lesson.part2CueCard.prepSeconds);
    setShowSample(false);
    setRecordError(null);
  }, [lesson.id, lesson.part2CueCard.prepSeconds]);

  useEffect(() => {
    if (timerMode === 'idle') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerMode === 'prep') {
            setTimerMode('speak');
            return lesson.part2CueCard.speakSeconds;
          }
          setTimerMode('idle');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerMode, lesson.part2CueCard.speakSeconds]);

  useEffect(() => {
    if (!isRecording) return;
    const id = window.setInterval(() => {
      setRecordDuration((d) => d + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  const startRecording = async () => {
    setRecordError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setRecordError('Microphone recording is not supported in this browser environment.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      setRecordDuration(0);
      recorder.start();
      setIsRecording(true);
    } catch {
      setRecordError('Microphone permission was declined or unavailable. You can still use the prep timer and read aloud.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const currentSample = lesson.samples[activePart];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Topic Selector */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
          <h3 className="text-sm font-bold text-[#0F2347] dark:text-white">
            Speaking Modules ({speakingLessons.length})
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Part 1 · Part 2 Cue Cards · Part 3 Discussion
          </p>
          <div className="mt-3 space-y-2">
            {speakingLessons.map((item, idx) => {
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
                      0{idx + 1}. {item.topic} · {item.level}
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

      {/* Main Speaking Lab */}
      <div className="lg:col-span-8 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {lesson.topic} · Level {lesson.level} · Target Band {lesson.targetBand}
            </span>
            <button
              type="button"
              onClick={() => markLessonComplete(lesson.id)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {progress.completedLessons.includes(lesson.id)
                  ? 'Completed'
                  : 'Mark Speaking Lesson Complete'}
              </span>
            </button>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold text-[#0F2347] dark:text-white">
            {lesson.title}
          </h2>

          {/* Part Switcher */}
          <div className="mt-4 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
            {(
              [
                { id: 'part1', label: 'Part 1: Interview' },
                { id: 'part2', label: 'Part 2: Cue Card & Timer' },
                { id: 'part3', label: 'Part 3: Discussion' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActivePart(tab.id);
                  setShowSample(false);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activePart === tab.id
                    ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0F172A] dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Part 1 */}
          {activePart === 'part1' && (
            <div className="mt-5 space-y-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Answer each question directly in 2–4 natural sentences with one specific example.
              </p>
              {lesson.part1Questions.map((q, i) => (
                <div
                  key={q}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                      {i + 1}.
                    </span>
                    {q}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakPhrase(q, 0.95)}
                    aria-label={`Listen to question ${i + 1}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-200"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Part 2 Cue Card */}
          {activePart === 'part2' && (
            <div className="mt-5 space-y-5">
              <div className="rounded-xl border border-[#7C3AED]/30 bg-[#EDE9FE]/40 p-5 dark:border-[#A78BFA]/30 dark:bg-[#7C3AED]/15">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#5B21B6] dark:text-[#DDD6FE]">
                    IELTS Candidate Cue Card
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono-tabular font-semibold text-[#0F2347] dark:text-white">
                    <Clock className="h-4 w-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                    <span>
                      {timerMode === 'prep'
                        ? `Preparation: ${formatSeconds(secondsLeft)}`
                        : timerMode === 'speak'
                          ? `Speaking Time: ${formatSeconds(secondsLeft)}`
                          : `Ready (1:00 Prep → 2:00 Speak)`}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2347] dark:text-white">
                  {lesson.part2CueCard.topic}
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  You should say:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-800 dark:text-slate-200">
                  {lesson.part2CueCard.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTimerMode('prep');
                      setSecondsLeft(lesson.part2CueCard.prepSeconds);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0F2347] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Start 1-Min Prep Timer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerMode('speak');
                      setSecondsLeft(lesson.part2CueCard.speakSeconds);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>Start 2-Min Talk Timer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerMode('idle');
                      setSecondsLeft(lesson.part2CueCard.prepSeconds);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Part 3 */}
          {activePart === 'part3' && (
            <div className="mt-5 space-y-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Develop abstract, society-wide arguments using contrast ("Whereas...", "Admittedly...") and concrete examples.
              </p>
              {lesson.part3Questions.map((q, i) => (
                <div
                  key={q}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                      {i + 1}.
                    </span>
                    {q}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakPhrase(q, 0.95)}
                    aria-label={`Listen to discussion question ${i + 1}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-200"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Voice Recorder Widget */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">
                  Speaking Practice Recorder
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Record your answer, play it back to check fluency and pronunciation, and compare with the Band 8 model.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!isRecording ? (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#6D28D9]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Record Answer</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-rose-700"
                  >
                    <Square className="h-3.5 w-3.5" />
                    <span className="font-mono-tabular">Stop ({formatSeconds(recordDuration)})</span>
                  </button>
                )}
              </div>
            </div>

            {recordError && (
              <p className="mt-3 text-xs text-amber-700 dark:text-amber-400">{recordError}</p>
            )}

            {recordedUrl && (
              <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                <audio controls src={recordedUrl} className="h-9 max-w-full flex-1" />
                <a
                  href={recordedUrl}
                  download={`${lesson.id}-${activePart}.webm`}
                  className="text-xs font-semibold text-[#7C3AED] hover:underline dark:text-[#A78BFA]"
                >
                  Download Audio
                </a>
              </div>
            )}
          </div>

          {/* Band 8+ Sample Answer Toggle */}
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowSample((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F2347] cursor-pointer hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
              >
                <span>{showSample ? 'Hide Band 8.0 Sample Answer' : 'View Band 8.0 Sample Answer'}</span>
              </button>

              {showSample && (
                <button
                  type="button"
                  onClick={() => speakPhrase(currentSample.band8Response, 0.94)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Listen to Model Answer</span>
                </button>
              )}
            </div>

            {showSample && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F172A]">
                <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  Question: {currentSample.question}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {currentSample.band8Response}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Key Band 8 Expressions: {currentSample.keyExpressions.join(' · ')}
                </p>
              </div>
            )}
          </div>

          {/* Useful Expressions */}
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <h4 className="text-sm font-bold text-[#0F2347] dark:text-white">
              Useful Expressions &amp; Idioms
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {lesson.usefulExpressions.map((exp) => (
                <div
                  key={exp.expression}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0F2347] dark:text-white">
                      {exp.expression}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakPhrase(exp.example)}
                      aria-label={`Hear expression ${exp.expression}`}
                      className="text-slate-500 hover:text-[#7C3AED] cursor-pointer dark:text-slate-400"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{exp.meaning}</p>
                  <p className="mt-1.5 text-xs italic text-slate-700 dark:text-slate-300">
                    &ldquo;{exp.example}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
