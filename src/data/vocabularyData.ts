import { VocabTopic, VocabWord } from '../types/ielts';
import { vocabPart1 } from './vocabPart1';
import { vocabPart2 } from './vocabPart2';
import { vocabPart3 } from './vocabPart3';

export const vocabularyBank: VocabWord[] = [
  ...vocabPart1,
  ...vocabPart2,
  ...vocabPart3,
];

export const VOCAB_TOPICS: VocabTopic[] = [
  'Education',
  'Technology',
  'Environment',
  'Health',
  'Society',
  'Business',
  'Science',
  'Travel',
  'Culture',
  'Urbanization',
  'Media',
  'Work',
];
