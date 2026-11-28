import React, { createContext, useContext, useEffect, useState } from 'react';
import { MockTestResult, QuizScoreRecord, StudentProgress } from '../types/ielts';

const STORAGE_KEY = 'bandcraft_student_progress_v1';
const THEME_KEY = 'bandcraft_theme_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  targetBand: 7.5,
  completedLessons: [],
  learnedVocabIds: [],
  bookmarkedVocabIds: [],
  quizHistory: [],
  mockResults: [],
  writingDrafts: {},
};

interface ProgressContextValue {
  progress: StudentProgress;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTargetBand: (band: number) => void;
  markLessonComplete: (lessonId: string) => void;
  toggleVocabLearned: (wordId: string) => void;
  toggleVocabBookmarked: (wordId: string) => void;
  recordQuizScore: (entry: Omit<QuizScoreRecord, 'id' | 'timestamp'>) => void;
  recordMockResult: (result: Omit<MockTestResult, 'completedAt'>) => void;
  saveWritingDraft: (lessonId: string, text: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        completedLessons: parsed.completedLessons ?? [],
        learnedVocabIds: parsed.learnedVocabIds ?? [],
        bookmarkedVocabIds: parsed.bookmarkedVocabIds ?? [],
        quizHistory: parsed.quizHistory ?? [],
        mockResults: parsed.mockResults ?? [],
        writingDrafts: parsed.writingDrafts ?? {},
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage failure
    }
  }, [progress]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTargetBand = (band: number) => {
    setProgress((prev) => ({ ...prev, targetBand: band }));
  };

  const markLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  };

  const toggleVocabLearned = (wordId: string) => {
    setProgress((prev) => {
      const exists = prev.learnedVocabIds.includes(wordId);
      return {
        ...prev,
        learnedVocabIds: exists
          ? prev.learnedVocabIds.filter((id) => id !== wordId)
          : [...prev.learnedVocabIds, wordId],
      };
    });
  };

  const toggleVocabBookmarked = (wordId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedVocabIds.includes(wordId);
      return {
        ...prev,
        bookmarkedVocabIds: exists
          ? prev.bookmarkedVocabIds.filter((id) => id !== wordId)
          : [...prev.bookmarkedVocabIds, wordId],
      };
    });
  };

  const recordQuizScore = (entry: Omit<QuizScoreRecord, 'id' | 'timestamp'>) => {
    const newRecord: QuizScoreRecord = {
      ...entry,
      id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      quizHistory: [newRecord, ...prev.quizHistory].slice(0, 40),
    }));
  };

  const recordMockResult = (result: Omit<MockTestResult, 'completedAt'>) => {
    const fullResult: MockTestResult = {
      ...result,
      completedAt: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      mockResults: [fullResult, ...prev.mockResults].slice(0, 20),
    }));
  };

  const saveWritingDraft = (lessonId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      writingDrafts: { ...prev.writingDrafts, [lessonId]: text },
    }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        theme,
        toggleTheme,
        setTargetBand,
        markLessonComplete,
        toggleVocabLearned,
        toggleVocabBookmarked,
        recordQuizScore,
        recordMockResult,
        saveWritingDraft,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
