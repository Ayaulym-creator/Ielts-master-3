import React, { useEffect, useRef, useState } from 'react';
import { FileText, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { DialogueSegment } from '../types/ielts';
import { formatSeconds } from '../utils/scoring';

interface AudioTranscriptPlayerProps {
  title: string;
  accent?: string;
  segments: DialogueSegment[];
  allowTranscriptToggle?: boolean;
}

export function AudioTranscriptPlayer({
  title,
  accent = 'British',
  segments,
  allowTranscriptToggle = true,
}: AudioTranscriptPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [elapsedInSeg, setElapsedInSeg] = useState(0);
  const timerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  const totalSec = segments.reduce((acc, s) => acc + s.durationSec, 0);
  const completedSec =
    segments.slice(0, currentIdx).reduce((acc, s) => acc + s.durationSec, 0) + elapsedInSeg;

  const stopAll = () => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    stopAll();
    setCurrentIdx(0);
    setElapsedInSeg(0);
    setShowTranscript(false);
    return () => stopAll();
  }, [title, segments]);

  const playSegment = (index: number, playbackRate: number) => {
    if (index >= segments.length) {
      stopAll();
      setCurrentIdx(0);
      setElapsedInSeg(0);
      return;
    }

    setCurrentIdx(index);
    setElapsedInSeg(0);

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const seg = segments[index];
    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;

    let speechTriggered = false;
    if (hasSpeech) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(seg.text);
        utter.lang = accent === 'North American' ? 'en-US' : accent === 'Australian' ? 'en-AU' : 'en-GB';
        utter.rate = playbackRate;
        utter.onend = () => {
          if (isPlayingRef.current) {
            playSegment(index + 1, playbackRate);
          }
        };
        utter.onerror = () => {
          // Fallback timer already handles progression if speech errors
        };
        window.speechSynthesis.speak(utter);
        speechTriggered = true;
      } catch {
        speechTriggered = false;
      }
    }

    const stepMs = 250;
    timerRef.current = window.setInterval(() => {
      setElapsedInSeg((prev) => {
        const next = prev + (stepMs / 1000) * playbackRate;
        if (next >= seg.durationSec) {
          if (!speechTriggered || !window.speechSynthesis?.speaking) {
            playSegment(index + 1, playbackRate);
          }
          return seg.durationSec;
        }
        return next;
      });
    }, stepMs);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAll();
    } else {
      isPlayingRef.current = true;
      setIsPlaying(true);
      playSegment(currentIdx, speed);
    }
  };

  const handleRestart = () => {
    stopAll();
    setCurrentIdx(0);
    setElapsedInSeg(0);
  };

  const handleSpeedChange = (newRate: number) => {
    setSpeed(newRate);
    if (isPlaying) {
      playSegment(currentIdx, newRate);
    }
  };

  const progressPct = totalSec > 0 ? Math.min(100, (completedSec / totalSec) * 100) : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0F172A]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause listening audio' : 'Play listening audio'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2347] text-white cursor-pointer transition-colors hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Volume2 className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]" />
              <span className="truncate">{title}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {accent} English · Segment {currentIdx + 1} of {segments.length} ({segments[currentIdx]?.speaker})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-[#151E32]">
            {[0.85, 1, 1.15].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => handleSpeedChange(rate)}
                className={`rounded-md px-2 py-1 text-xs font-mono-tabular cursor-pointer transition-colors ${
                  speed === rate
                    ? 'bg-[#0F2347] text-white dark:bg-[#7C3AED]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart audio from beginning"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          {allowTranscriptToggle && (
            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{showTranscript ? 'Hide Script' : 'Transcript'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Track */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          <span>{formatSeconds(completedSec)}</span>
          <span>{formatSeconds(totalSec)}</span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#7C3AED] transition-all duration-200 dark:bg-[#A78BFA]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {/* Segment Jump Buttons */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {segments.map((seg, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (isPlaying) {
                  playSegment(idx, speed);
                } else {
                  setCurrentIdx(idx);
                  setElapsedInSeg(0);
                }
              }}
              className={`rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                currentIdx === idx
                  ? 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE]'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300'
              }`}
            >
              Part {idx + 1}: {seg.speaker}
            </button>
          ))}
        </div>
      </div>

      {/* Live / Collapsible Script */}
      {showTranscript && (
        <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-3 dark:border-slate-800">
          {segments.map((seg, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-2.5 text-xs leading-relaxed ${
                currentIdx === idx && isPlaying
                  ? 'bg-[#EDE9FE]/70 text-slate-900 dark:bg-[#7C3AED]/20 dark:text-white'
                  : 'bg-white text-slate-700 dark:bg-[#151E32] dark:text-slate-300'
              }`}
            >
              <span className="font-semibold text-[#0F2347] dark:text-[#A78BFA]">
                {seg.speaker}:{' '}
              </span>
              <span>{seg.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
