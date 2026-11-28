export function estimateBandFromAccuracy(correct: number, total: number): number {
  if (total <= 0) return 5.0;
  const ratio = correct / total;
  if (ratio >= 0.95) return 9.0;
  if (ratio >= 0.88) return 8.5;
  if (ratio >= 0.8) return 8.0;
  if (ratio >= 0.7) return 7.5;
  if (ratio >= 0.6) return 7.0;
  if (ratio >= 0.5) return 6.5;
  if (ratio >= 0.4) return 6.0;
  if (ratio >= 0.25) return 5.5;
  return 5.0;
}

export function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function isObjectiveAnswerCorrect(
  userAnswer: string | undefined,
  correctAnswer: string,
  acceptableAnswers?: string[]
): boolean {
  if (!userAnswer) return false;
  const normUser = normalizeAnswer(userAnswer);
  if (!normUser) return false;
  const candidates = [correctAnswer, ...(acceptableAnswers ?? [])].map(normalizeAnswer);
  return candidates.includes(normUser);
}

export function formatSeconds(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface WritingAnalysis {
  wordCount: number;
  paragraphCount: number;
  sentenceCount: number;
  avgWordsPerSentence: number;
  linkingMatches: string[];
  academicWordRatio: number;
  complexMarkerCount: number;
  criteriaNotes: {
    criterion: string;
    status: 'Strong' | 'Developing' | 'Needs Focus';
    feedback: string;
  }[];
  estimatedBandRange: string;
}

const LINKING_BANK = [
  'overall',
  'however',
  'conversely',
  'moreover',
  'furthermore',
  'consequently',
  'therefore',
  'nevertheless',
  'admittedly',
  'meanwhile',
  'whereas',
  'although',
  'despite',
  'in contrast',
  'by contrast',
  'for instance',
  'for example',
  'in conclusion',
  'on balance',
  'specifically',
  'notably',
];

const COMPLEX_MARKERS = [
  'which',
  'who',
  'whose',
  'although',
  'whereas',
  'while',
  'unless',
  'provided that',
  'should',
  'not only',
  'because',
  'since',
];

export function analyzeWritingDraft(text: string, minWords: number): WritingAnalysis {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/) : [];
  const wordCount = words.length;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0) : [];
  const paragraphCount = paragraphs.length;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 2)
    : [];
  const sentenceCount = Math.max(sentences.length, wordCount > 0 ? 1 : 0);
  const avgWordsPerSentence = sentenceCount > 0 ? Math.round((wordCount / sentenceCount) * 10) / 10 : 0;

  const lower = trimmed.toLowerCase();
  const linkingMatches = LINKING_BANK.filter((term) => lower.includes(term));
  const complexMarkerCount = COMPLEX_MARKERS.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(lower)).length;

  const longWords = words.filter((w) => w.replace(/[^a-zA-Z]/g, '').length >= 7).length;
  const academicWordRatio = wordCount > 0 ? Math.round((longWords / wordCount) * 100) : 0;

  const taStatus =
    wordCount >= minWords && paragraphCount >= 3
      ? 'Strong'
      : wordCount >= minWords * 0.7
        ? 'Developing'
        : 'Needs Focus';

  const ccStatus =
    linkingMatches.length >= 3 && paragraphCount >= 3
      ? 'Strong'
      : linkingMatches.length >= 1
        ? 'Developing'
        : 'Needs Focus';

  const lrStatus =
    academicWordRatio >= 22 && wordCount >= 80
      ? 'Strong'
      : academicWordRatio >= 14 && wordCount >= 40
        ? 'Developing'
        : 'Needs Focus';

  const grStatus =
    complexMarkerCount >= 3 && avgWordsPerSentence >= 14
      ? 'Strong'
      : complexMarkerCount >= 1
        ? 'Developing'
        : 'Needs Focus';

  const strongCount = [taStatus, ccStatus, lrStatus, grStatus].filter((s) => s === 'Strong').length;
  const estimatedBandRange =
    wordCount < 40
      ? 'Draft too short to estimate'
      : strongCount === 4
        ? '7.5–8.5 (Self-Check Estimate)'
        : strongCount >= 2
          ? '6.5–7.5 (Self-Check Estimate)'
          : '5.5–6.5 (Self-Check Estimate)';

  return {
    wordCount,
    paragraphCount,
    sentenceCount,
    avgWordsPerSentence,
    linkingMatches,
    academicWordRatio,
    complexMarkerCount,
    criteriaNotes: [
      {
        criterion: 'Task Achievement / Response',
        status: taStatus,
        feedback:
          wordCount >= minWords
            ? `Meets the ${minWords}-word minimum (${wordCount} words across ${paragraphCount} paragraphs).`
            : `Write at least ${minWords} words (${Math.max(0, minWords - wordCount)} remaining) organised into 3–4 clear paragraphs.`,
      },
      {
        criterion: 'Coherence and Cohesion',
        status: ccStatus,
        feedback:
          linkingMatches.length > 0
            ? `Detected ${linkingMatches.length} cohesive devices (${linkingMatches.slice(0, 4).join(', ')}). Ensure each paragraph opens with one clear topic sentence.`
            : 'Add signposting connectors such as Overall, Conversely, Consequently, or Admittedly between paragraphs.',
      },
      {
        criterion: 'Lexical Resource',
        status: lrStatus,
        feedback: `${academicWordRatio}% of your words are 7+ character academic terms. Replace repeated basic verbs with precise collocations from the vocabulary drawer.`,
      },
      {
        criterion: 'Grammatical Range and Accuracy',
        status: grStatus,
        feedback: `Average sentence length is ${avgWordsPerSentence} words with ${complexMarkerCount} subordination/relative clause markers detected. Mix crisp short claims with complex clauses.`,
      },
    ],
    estimatedBandRange,
  };
}

export function speakPhrase(text: string, rate = 0.95) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore if speech synthesis is blocked
  }
}
