export type AppSection =
  | 'home'
  | 'skills'
  | 'vocabulary'
  | 'grammar'
  | 'mock-tests'
  | 'dashboard';

export type SkillType = 'listening' | 'reading' | 'writing' | 'speaking';

export interface DialogueSegment {
  speaker: string;
  text: string;
  durationSec: number;
}

export interface ListeningQuestion {
  id: string;
  number: number;
  type: 'mcq' | 'gap';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  explanation: string;
}

export interface ListeningLesson {
  id: string;
  title: string;
  sectionLabel: string;
  trackType: 'Academic' | 'General Training' | 'Both';
  level: 'A2–B1' | 'B1–B2' | 'B2–C1';
  targetBand: string;
  durationMinutes: number;
  context: string;
  accent: 'British' | 'Australian' | 'North American';
  transcript: DialogueSegment[];
  questions: ListeningQuestion[];
}

export interface ReadingParagraph {
  label: string;
  text: string;
}

export type ReadingQuestionType =
  | 'mcq'
  | 'tfng'
  | 'matching-heading'
  | 'sentence-completion';

export interface ReadingQuestion {
  id: string;
  number: number;
  type: ReadingQuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  evidenceParagraph: string;
  explanation: string;
}

export interface ReadingLesson {
  id: string;
  title: string;
  category: string;
  trackType: 'Academic' | 'General Training';
  level: 'B1' | 'B2' | 'C1';
  targetBand: string;
  recommendedMinutes: number;
  subtitle: string;
  headingBank?: string[];
  paragraphs: ReadingParagraph[];
  questions: ReadingQuestion[];
}

export interface WritingChartSeries {
  label: string;
  values: number[];
  color: string;
}

export interface WritingChartData {
  kind: 'bar' | 'line';
  title: string;
  unit: string;
  labels: string[];
  series: WritingChartSeries[];
}

export interface WritingAnnotatedParagraph {
  role: string;
  text: string;
  note: string;
}

export interface WritingSampleAnswer {
  band: string;
  wordCount: number;
  paragraphs: WritingAnnotatedParagraph[];
}

export interface WritingLesson {
  id: string;
  title: string;
  taskType: 'Task 1' | 'Task 2';
  trackType: 'Academic' | 'General Training';
  category: string;
  level: 'B1–B2' | 'B2–C1';
  recommendedMinutes: number;
  minWords: number;
  prompt: string;
  chartData?: WritingChartData;
  structureGuide: { step: string; detail: string }[];
  usefulVocabulary: { phrase: string; usage: string }[];
  linkingWords: string[];
  sampleAnswers: WritingSampleAnswer[];
}

export interface SpeakingSampleAnswer {
  question: string;
  band8Response: string;
  keyExpressions: string[];
}

export interface SpeakingLesson {
  id: string;
  title: string;
  topic: string;
  level: 'B1' | 'B2' | 'C1' | 'B1–B2' | 'B2–C1';
  targetBand: string;
  part1Questions: string[];
  part2CueCard: {
    topic: string;
    bullets: string[];
    prepSeconds: number;
    speakSeconds: number;
  };
  part3Questions: string[];
  usefulExpressions: { expression: string; meaning: string; example: string }[];
  samples: {
    part1: SpeakingSampleAnswer;
    part2: SpeakingSampleAnswer;
    part3: SpeakingSampleAnswer;
  };
}

export type VocabTopic =
  | 'Education'
  | 'Technology'
  | 'Environment'
  | 'Health'
  | 'Society'
  | 'Business'
  | 'Science'
  | 'Travel'
  | 'Culture'
  | 'Urbanization'
  | 'Media'
  | 'Work';

export interface VocabWord {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  cefr: 'B1' | 'B2' | 'C1';
  band: string;
  topic: VocabTopic;
  definition: string;
  translation: string;
  example: string;
  synonyms: string[];
}

export interface GrammarExercise {
  id: string;
  type: 'mcq' | 'fill';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  explanation: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  category: string;
  level: 'A2–B1' | 'A2–B2' | 'B1–B2' | 'B2–C1';
  bandImpact: string;
  summary: string;
  rules: {
    heading: string;
    explanation: string;
    formula?: string;
    commonMistake: string;
    bandUpgrade: string;
  }[];
  exercises: GrammarExercise[];
}

export interface MockTest {
  id: string;
  title: string;
  trackType: 'Academic' | 'General Training';
  difficulty: string;
  description: string;
  totalMinutes: number;
  listening: {
    title: string;
    durationMinutes: number;
    transcript: DialogueSegment[];
    questions: ListeningQuestion[];
  };
  reading: {
    title: string;
    durationMinutes: number;
    paragraphs: ReadingParagraph[];
    headingBank?: string[];
    questions: ReadingQuestion[];
  };
  writing: {
    durationMinutes: number;
    task1Prompt: string;
    task1Chart?: WritingChartData;
    task2Prompt: string;
  };
}

export interface QuizScoreRecord {
  id: string;
  moduleType: 'listening' | 'reading' | 'grammar' | 'vocabulary' | 'mock';
  moduleId: string;
  title: string;
  score: number;
  total: number;
  estimatedBand: number;
  timestamp: string;
}

export interface MockTestResult {
  testId: string;
  testTitle: string;
  trackType: 'Academic' | 'General Training';
  listeningScore: number;
  listeningTotal: number;
  listeningBand: number;
  readingScore: number;
  readingTotal: number;
  readingBand: number;
  writingWordsTotal: number;
  estimatedOverallBand: number;
  completedAt: string;
}

export interface StudentProgress {
  targetBand: number;
  completedLessons: string[];
  learnedVocabIds: string[];
  bookmarkedVocabIds: string[];
  quizHistory: QuizScoreRecord[];
  mockResults: MockTestResult[];
  writingDrafts: Record<string, string>;
}
