import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Headphones, Mic, PenTool } from 'lucide-react';
import { AppSection, SkillType } from '../types/ielts';
import { vocabularyBank } from '../data/vocabularyData';
import { listeningLessons } from '../data/listeningData';
import { readingLessons } from '../data/readingData';
import { writingLessons } from '../data/writingData';
import { speakingLessons } from '../data/speakingData';
import { mockTests } from '../data/mockTestsData';
import { useProgress } from '../context/ProgressContext';

interface HomePageProps {
  onNavigate: (section: AppSection, options?: { skill?: SkillType; itemId?: string }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { progress } = useProgress();
  const totalSkillLessons =
    listeningLessons.length +
    readingLessons.length +
    writingLessons.length +
    speakingLessons.length;

  const skillCards: {
    id: SkillType;
    title: string;
    lessonsCount: number;
    targetRange: string;
    description: string;
    highlights: string;
    imageSrc?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'listening',
      title: 'Listening',
      lessonsCount: listeningLessons.length,
      targetRange: 'Sections 1–4',
      description:
        'Train with British, Australian, and North American dialogues, multiple-choice items, and gap-fill dictation.',
      highlights: 'Audio player · Instant answers · Score calculator',
      imageSrc: '/src/assets/images/skill_listening_studio_1795878708605.jpg',
      icon: <Headphones className="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]" />,
    },
    {
      id: 'reading',
      title: 'Reading',
      lessonsCount: readingLessons.length,
      targetRange: 'Academic & General',
      description:
        'Master True / False / Not Given, Matching Headings, and Sentence Completion with paragraph evidence.',
      highlights: 'Timed passages · Automatic scoring · Paragraph notes',
      imageSrc: '/src/assets/images/skill_reading_library_1795878709474.jpg',
      icon: <BookOpen className="h-5 w-5 text-[#1E3A8A] dark:text-blue-400" />,
    },
    {
      id: 'writing',
      title: 'Writing',
      lessonsCount: writingLessons.length,
      targetRange: 'Task 1 & Task 2',
      description:
        'Analyse data charts, craft formal letters and essays, compare Band 8.0 models, and check all four IELTS criteria.',
      highlights: 'Band 7–9 samples · Linking words · Live rubric check',
      imageSrc: '/src/assets/images/skill_writing_speaking_1795878709438.jpg',
      icon: <PenTool className="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]" />,
    },
    {
      id: 'speaking',
      title: 'Speaking',
      lessonsCount: speakingLessons.length,
      targetRange: 'Parts 1, 2 & 3',
      description:
        'Prepare Part 2 cue cards under a 60-second countdown, record your spoken answers, and study Band 8+ responses.',
      highlights: 'Prep timer · Voice recorder · Idioms & expressions',
      icon: <Mic className="h-5 w-5 text-[#1E3A8A] dark:text-blue-400" />,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-semibold tracking-wide text-[#7C3AED] dark:text-[#A78BFA]">
            IELTS Academic &amp; General Training · Band 6.0–9.0 Curriculum
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-[#0F2347] text-balance sm:text-5xl dark:text-white">
            Your Journey to IELTS Success Starts Here
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Structured daily lessons, timed exam simulations, spoken audio practice, and 720+ academic
            words designed for A2–B2 learners aiming for IELTS Band 7.0 to 9.0.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('skills', { skill: 'listening' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2347] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              <span>Start Learning</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-tests', { itemId: 'mock-1' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F2347] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] dark:border-slate-700 dark:bg-[#151E32] dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span>Take a Free Test</span>
            </button>
          </div>

          {progress.completedLessons.length > 0 && (
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                You have completed{' '}
                <strong className="font-semibold tabular-nums">
                  {progress.completedLessons.length}
                </strong>{' '}
                lessons and mastered{' '}
                <strong className="font-semibold tabular-nums">
                  {progress.learnedVocabIds.length}
                </strong>{' '}
                vocabulary words.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="font-semibold text-[#7C3AED] underline-offset-2 hover:underline cursor-pointer dark:text-[#A78BFA]"
              >
                Open Dashboard
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0F2347] via-[#1E3A8A] to-[#6D28D9] sm:h-80 lg:h-full dark:border-slate-800">
            <img
              src="/src/assets/images/hero_ielts_study_1795878708586.jpg"
              alt="University student preparing IELTS academic notes in a bright library"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-width Key Statistics Row */}
      <section
        aria-label="Platform Statistics"
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <button
          type="button"
          onClick={() => onNavigate('vocabulary')}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-[#7C3AED]/50 cursor-pointer dark:border-slate-800 dark:bg-[#151E32] dark:hover:border-[#A78BFA]/50"
        >
          <span className="font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {vocabularyBank.length}+ Vocabulary Words
          </span>
          <span className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            12 IELTS topics with IPA pronunciation, translations, flashcards, and quizzes
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('skills', { skill: 'listening' })}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-[#7C3AED]/50 cursor-pointer dark:border-slate-800 dark:bg-[#151E32] dark:hover:border-[#A78BFA]/50"
        >
          <span className="font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {totalSkillLessons}+ Practice Lessons
          </span>
          <span className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Interactive exercises across Listening, Reading, Writing, and Speaking plus Grammar
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('mock-tests')}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-[#7C3AED]/50 cursor-pointer dark:border-slate-800 dark:bg-[#151E32] dark:hover:border-[#A78BFA]/50"
        >
          <span className="font-display text-3xl font-bold tabular-nums text-[#0F2347] dark:text-white">
            {mockTests.length} Mock Tests
          </span>
          <span className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Timed Academic and General Training simulations with instant objective scoring
          </span>
        </button>
      </section>

      {/* Four Core IELTS Skills */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F2347] sm:text-3xl dark:text-white">
              Four Core IELTS Skills
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Select any module to launch interactive exercises, instant answer explanations, and Band 7.0–9.0 guides.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="text-sm font-semibold text-[#7C3AED] hover:underline cursor-pointer dark:text-[#A78BFA]"
          >
            Open Skills Workspace →
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCards.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-150 hover:border-[#7C3AED]/60 dark:border-slate-800 dark:bg-[#151E32] dark:hover:border-[#A78BFA]/60"
            >
              {card.imageSrc ? (
                <div className="h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={card.imageSrc}
                    alt={`${card.title} study setup`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="flex h-48 w-full flex-col justify-between bg-gradient-to-br from-[#0F2347] via-[#1E3A8A] to-[#5B21B6] p-6 text-white">
                  <div className="flex items-center justify-between text-xs text-blue-100">
                    <span>IELTS Speaking Lab</span>
                    <span className="font-mono-tabular">01:00 Prep · 02:00 Talk</span>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold">
                      Part 1 · Part 2 Cue Cards · Part 3
                    </p>
                    <p className="mt-1 text-xs text-purple-100">
                      Built-in preparation countdown, voice recorder, and Band 8.0 audio models
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {card.targetRange} · {card.lessonsCount} lessons
                    </span>
                    {card.icon}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F2347] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {card.highlights}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('skills', { skill: card.id })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#EDE9FE] px-3.5 py-2 text-xs font-semibold text-[#5B21B6] whitespace-nowrap cursor-pointer transition-colors hover:bg-[#DDD6FE] dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE] dark:hover:bg-[#7C3AED]/40"
                  >
                    <span>Practice {card.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Modules: Vocabulary, Grammar, Mock Tests & Dashboard */}
      <section className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800">
        <h2 className="font-display text-2xl font-bold text-[#0F2347] sm:text-3xl dark:text-white">
          Complete Study System
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Build precision vocabulary and complex grammar alongside timed mock exams and personal progress analytics.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
            <div>
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                12 Topics · Flashcards &amp; Quiz
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2347] dark:text-white">
                720+ Vocabulary Library
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Browse academic and everyday lexis with IPA phonetics, audio playback, synonyms, and bilingual translations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('vocabulary')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] hover:text-[#7C3AED] cursor-pointer dark:text-slate-100 dark:hover:text-[#A78BFA]"
            >
              <span>Explore Vocabulary</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
            <div>
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                8 Lessons · Auto-Checked
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2347] dark:text-white">
                Grammar Mastery
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Tenses, conditionals, passive voice, relative clauses, articles, prepositions, and Band 8 inversion.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('grammar')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] hover:text-[#7C3AED] cursor-pointer dark:text-slate-100 dark:hover:text-[#A78BFA]"
            >
              <span>Study Grammar</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
            <div>
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                4 Full Tests · Timed
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2347] dark:text-white">
                Realistic Mock Exams
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Simulated Listening, Reading, and Writing sections with countdown timers and performance breakdowns.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mock-tests')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] hover:text-[#7C3AED] cursor-pointer dark:text-slate-100 dark:hover:text-[#A78BFA]"
            >
              <span>Start Mock Test</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#151E32]">
            <div>
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                Progress &amp; Recommendations
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2347] dark:text-white">
                Learning Dashboard
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Track completed lessons, quiz scores, vocabulary learned, and personalised next study steps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] hover:text-[#7C3AED] cursor-pointer dark:text-slate-100 dark:hover:text-[#A78BFA]"
            >
              <span>View Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
