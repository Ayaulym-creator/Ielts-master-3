import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VOCAB_TOPICS, vocabularyBank } from '../data/vocabularyData';
import { VocabTopic, VocabWord } from '../types/ielts';
import { useProgress } from '../context/ProgressContext';
import { estimateBandFromAccuracy, speakPhrase } from '../utils/scoring';

interface VocabularyViewProps {
  initialSearch?: string;
}

const PAGE_SIZE = 24;

interface VocabQuizQuestion {
  word: VocabWord;
  prompt: string;
  options: string[];
  correctAnswer: string;
}

function buildQuiz(pool: VocabWord[]): VocabQuizQuestion[] {
  const source = pool.length >= 4 ? pool : vocabularyBank;
  const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, 8);
  return shuffled.map((target) => {
    const distractors = [...vocabularyBank]
      .filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((d) => d.word);
    const options = [target.word, ...distractors].sort(() => Math.random() - 0.5);
    return {
      word: target,
      prompt: target.definition,
      options,
      correctAnswer: target.word,
    };
  });
}

export function VocabularyView({ initialSearch = '' }: VocabularyViewProps) {
  const { progress, toggleVocabLearned, toggleVocabBookmarked, recordQuizScore } = useProgress();
  const [mode, setMode] = useState<'library' | 'flashcards' | 'quiz'>('library');
  const [topicFilter, setTopicFilter] = useState<'All' | VocabTopic>('All');
  const [cefrFilter, setCefrFilter] = useState<'All' | 'B1' | 'B2' | 'C1'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Learned' | 'Bookmarked'>('All');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [page, setPage] = useState(1);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<VocabQuizQuestion[]>(() => buildQuiz(vocabularyBank));
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (initialSearch) {
      setSearchQuery(initialSearch);
      setMode('library');
      setPage(1);
    }
  }, [initialSearch]);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vocabularyBank.filter((item) => {
      if (topicFilter !== 'All' && item.topic !== topicFilter) return false;
      if (cefrFilter !== 'All' && item.cefr !== cefrFilter) return false;
      if (statusFilter === 'Learned' && !progress.learnedVocabIds.includes(item.id)) return false;
      if (statusFilter === 'Bookmarked' && !progress.bookmarkedVocabIds.includes(item.id)) return false;
      if (q) {
        const hit =
          item.word.toLowerCase().includes(q) ||
          item.definition.toLowerCase().includes(q) ||
          item.translation.toLowerCase().includes(q) ||
          item.synonyms.some((s) => s.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [topicFilter, cefrFilter, statusFilter, searchQuery, progress.learnedVocabIds, progress.bookmarkedVocabIds]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleWords = filteredWords.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
    setCardIdx(0);
    setFlipped(false);
  }, [topicFilter, cefrFilter, statusFilter, searchQuery]);

  const deck = filteredWords.length > 0 ? filteredWords : vocabularyBank;
  const activeCard = deck[cardIdx % deck.length];

  const startFreshQuiz = () => {
    setQuizQuestions(buildQuiz(filteredWords));
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const score = quizQuestions.filter((q, idx) => quizAnswers[idx] === q.correctAnswer).length;
    const band = estimateBandFromAccuracy(score, quizQuestions.length);
    setQuizSubmitted(true);
    recordQuizScore({
      moduleType: 'vocabulary',
      moduleId: `vocab-${topicFilter}`,
      title: `Vocabulary Quiz (${topicFilter})`,
      score,
      total: quizQuestions.length,
      estimatedBand: band,
    });
  };

  const quizScore = quizQuestions.filter((q, idx) => quizAnswers[idx] === q.correctAnswer).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            {vocabularyBank.length} Words Across {VOCAB_TOPICS.length} IELTS Topics ·{' '}
            <span className="font-mono-tabular">{progress.learnedVocabIds.length}</span> Mastered
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
            IELTS Vocabulary Library
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#151E32]">
          {(
            [
              { id: 'library', label: 'Word Explorer' },
              { id: 'flashcards', label: 'Flashcards' },
              { id: 'quiz', label: 'Vocabulary Quiz' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                if (tab.id === 'quiz' && quizSubmitted) startFreshQuiz();
              }}
              className={`min-h-[38px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                mode === tab.id
                  ? 'bg-white text-[#0F2347] shadow-xs dark:bg-[#7C3AED] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#151E32]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search words, definitions, translations, synonyms..."
              aria-label="Filter vocabulary words"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value as 'All' | VocabTopic)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
            >
              <option value="All">All 12 Topics ({vocabularyBank.length})</option>
              {VOCAB_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t} (60)
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by CEFR level"
              value={cefrFilter}
              onChange={(e) => setCefrFilter(e.target.value as 'All' | 'B1' | 'B2' | 'C1')}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
            >
              <option value="All">All Levels</option>
              <option value="B1">B1 (Band 6.0–6.5)</option>
              <option value="B2">B2 (Band 7.0–7.5)</option>
              <option value="C1">C1 (Band 8.0–9.0)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by study status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Learned' | 'Bookmarked')}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100"
            >
              <option value="All">All Status</option>
              <option value="Learned">Learned ({progress.learnedVocabIds.length})</option>
              <option value="Bookmarked">Saved ({progress.bookmarkedVocabIds.length})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mode 1: Word Explorer Grid */}
      {mode === 'library' && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
              Showing{' '}
              <strong className="font-mono-tabular text-slate-900 dark:text-white">
                {filteredWords.length}
              </strong>{' '}
              matching words · Page{' '}
              <span className="font-mono-tabular">
                {currentPage} of {totalPages}
              </span>
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-[#151E32]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-[#151E32]"
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {visibleWords.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#151E32]">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No vocabulary words match your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTopicFilter('All');
                  setCefrFilter('All');
                  setStatusFilter('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleWords.map((item) => {
                const isLearned = progress.learnedVocabIds.includes(item.id);
                const isSaved = progress.bookmarkedVocabIds.includes(item.id);

                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#7C3AED]/40 dark:border-slate-800 dark:bg-[#151E32]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {item.topic} · {item.pos} · {item.cefr} · {item.band}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <h3 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                              {item.word}
                            </h3>
                            <button
                              type="button"
                              onClick={() => speakPhrase(item.word)}
                              aria-label={`Pronounce ${item.word}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 cursor-pointer hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-slate-700 dark:text-slate-300"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 font-mono-tabular text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                            {item.ipa}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleVocabBookmarked(item.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark word'}
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                            isSaved
                              ? 'border-[#7C3AED] bg-[#EDE9FE] text-[#5B21B6] dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE]'
                              : 'border-slate-200 text-slate-400 hover:text-slate-700 dark:border-slate-700 dark:hover:text-slate-200'
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {item.definition}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.translation}
                      </p>

                      <p className="mt-3 rounded-lg bg-slate-50 p-2.5 text-xs italic leading-relaxed text-slate-700 dark:bg-[#0F172A] dark:text-slate-300">
                        &ldquo;{item.example}&rdquo;
                      </p>

                      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                        Synonyms:{' '}
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {item.synonyms.join(', ')}
                        </span>
                      </p>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => toggleVocabLearned(item.id)}
                        className={`inline-flex w-full min-h-[36px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          isLearned
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{isLearned ? 'Mastered' : 'Mark as Learned'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Interactive Flashcards */}
      {mode === 'flashcards' && activeCard && (
        <div className="mx-auto mt-8 max-w-xl space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>
              Card <strong className="font-mono-tabular">{(cardIdx % deck.length) + 1}</strong> of{' '}
              <strong className="font-mono-tabular">{deck.length}</strong> · {activeCard.topic}
            </span>
            <button
              type="button"
              onClick={() => {
                setCardIdx(Math.floor(Math.random() * deck.length));
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Random Card</span>
            </button>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            aria-label="Flip vocabulary flashcard"
            className="perspective-1000 cursor-pointer"
          >
            <div
              className={`relative min-h-[290px] w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition-transform duration-300 preserve-3d dark:border-slate-700 dark:bg-[#151E32] ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center text-center backface-hidden">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeCard.topic} · {activeCard.pos} · {activeCard.band}
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold text-[#0F2347] dark:text-white">
                  {activeCard.word}
                </h2>
                <p className="mt-2 font-mono-tabular text-sm text-[#7C3AED] dark:text-[#A78BFA]">
                  {activeCard.ipa}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakPhrase(activeCard.word);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Hear Pronunciation</span>
                </button>
                <p className="mt-6 text-xs text-slate-400">Click card to reveal definition &amp; example</p>
              </div>

              {/* Back */}
              <div className="absolute inset-0 flex flex-col justify-center rounded-2xl bg-white p-8 backface-hidden rotate-y-180 dark:bg-[#151E32]">
                <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  {activeCard.word} ({activeCard.pos})
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  {activeCard.definition}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {activeCard.translation}
                </p>
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs italic leading-relaxed text-slate-700 dark:bg-[#0F172A] dark:text-slate-300">
                  &ldquo;{activeCard.example}&rdquo;
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Synonyms: {activeCard.synonyms.join(', ')}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i - 1 + deck.length) % deck.length);
                setFlipped(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>

            <button
              type="button"
              onClick={() => {
                toggleVocabLearned(activeCard.id);
                setCardIdx((i) => (i + 1) % deck.length);
                setFlipped(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F2347] px-5 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {progress.learnedVocabIds.includes(activeCard.id)
                  ? 'Mastered · Next'
                  : 'Know It · Mark Learned'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % deck.length);
                setFlipped(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-200"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: Interactive Vocabulary Quiz */}
      {mode === 'quiz' && (
        <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#151E32]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F2347] dark:text-white">
                Vocabulary Mastery Quiz ({topicFilter})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Match each IELTS definition to the exact academic or topical word.
              </p>
            </div>
            <button
              type="button"
              onClick={startFreshQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> New Questions
            </button>
          </div>

          <form onSubmit={handleQuizSubmit} className="mt-5 space-y-5">
            {quizQuestions.map((q, idx) => {
              const selected = quizAnswers[idx];
              const isCorrect = selected === q.correctAnswer;
              return (
                <div
                  key={`${q.word.id}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0F172A]/70"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-2 font-mono-tabular font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                        {idx + 1}.
                      </span>
                      {q.prompt}
                    </p>
                    {quizSubmitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" /> Wrong
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt}
                        className={`flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                          selected === opt
                            ? 'border-[#7C3AED] bg-[#EDE9FE]/60 font-semibold text-[#0F2347] dark:border-[#A78BFA] dark:bg-[#7C3AED]/25 dark:text-white'
                            : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`vq-${idx}`}
                          value={opt}
                          checked={selected === opt}
                          disabled={quizSubmitted}
                          onChange={() => setQuizAnswers((prev) => ({ ...prev, [idx]: opt }))}
                          className="accent-[#7C3AED]"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>

                  {quizSubmitted && (
                    <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-[#0F2347] dark:text-[#A78BFA]">
                        {q.correctAnswer}
                      </strong>{' '}
                      {q.word.ipa} — &ldquo;{q.word.example}&rdquo;
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {!quizSubmitted ? (
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[#1E3A8A] dark:bg-[#7C3AED]"
                >
                  Check Quiz Answers
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-[#0F2347] dark:text-white">
                    Score:{' '}
                    <span className="font-mono-tabular">
                      {quizScore} / {quizQuestions.length}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={startFreshQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#6D28D9]"
                  >
                    Try Another Quiz
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
