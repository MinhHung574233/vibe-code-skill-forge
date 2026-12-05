import { withShuffledOptions, type ExerciseQuestion } from './exercise';
import {
  GRAMMAR_ITEMS,
  GRAMMAR_TOPIC_IDS,
  type GrammarItem,
  type GrammarTopicId,
} from './grammarItems';
import { shuffle } from './quiz';

export { GRAMMAR_ITEMS, GRAMMAR_TOPIC_IDS };
export type { GrammarItem, GrammarTopicId };

export interface GrammarTopic {
  id: GrammarTopicId;
  /** English label; the Vietnamese one is in the dictionary under the same text. */
  label: string;
  description: string;
}

export const GRAMMAR_TOPICS: readonly GrammarTopic[] = [
  {
    id: 'articles',
    label: 'Articles',
    description: 'A, an, the or nothing: the small words Vietnamese does not have.',
  },
  {
    id: 'countable',
    label: 'Countable and uncountable nouns',
    description: 'Why “information” and “software” never take -s, and when to use much or many.',
  },
  {
    id: 'prepositions',
    label: 'Prepositions of time and place',
    description: 'In, on, at, by, for and since with times, days and places.',
  },
  {
    id: 'present-tenses',
    label: 'Present simple and continuous',
    description: 'Habits and facts versus actions happening now.',
  },
  {
    id: 'past-perfect',
    label: 'Past simple and present perfect',
    description: 'Finished past times versus experiences and results connected to now.',
  },
  {
    id: 'future',
    label: 'Future forms',
    description: 'Will, going to and the present continuous for plans and predictions.',
  },
  {
    id: 'conditionals',
    label: 'Conditionals',
    description: 'If sentences: real situations, unreal situations and past regrets.',
  },
  {
    id: 'passive',
    label: 'Passive voice',
    description: 'When the action matters more than who did it: “The bug was fixed”.',
  },
  {
    id: 'modals',
    label: 'Modal verbs',
    description: 'Should, must, have to, might and can: advice, rules and possibility.',
  },
  {
    id: 'comparatives',
    label: 'Comparatives and superlatives',
    description: 'Faster, more reliable, the best: comparing things correctly.',
  },
  {
    id: 'relative-linking',
    label: 'Relative clauses and linking words',
    description: 'Who, which, whose, although, despite and however.',
  },
  {
    id: 'questions',
    label: 'Question forms and word order',
    description: 'Do, does and did, question tags and indirect questions.',
  },
  {
    id: 'gerund-infinitive',
    label: 'Gerund or infinitive',
    description: 'When a verb is followed by -ing and when by “to” plus a verb.',
  },
  {
    id: 'agreement-plurals',
    label: 'Subject–verb agreement and plurals',
    description: 'Is or are, has or have, and plural forms.',
  },
  {
    id: 'reported-speech',
    label: 'Reported speech',
    description: 'Said, told and asked: what changes when you report what someone said.',
  },
  {
    id: 'polite-register',
    label: 'Polite and professional English',
    description: 'Requests, emails, thanks and apologies at work.',
  },
];

/** The kind label shown above each question (translated by the runner). */
const KIND = 'Grammar';

export function isGrammarTopic(id: string): id is GrammarTopicId {
  return (GRAMMAR_TOPIC_IDS as readonly string[]).includes(id);
}

export function grammarTopic(id: string): GrammarTopic | undefined {
  return GRAMMAR_TOPICS.find((topic) => topic.id === id);
}

/** How many questions exist, in one topic or in all of them. */
export function grammarCount(topic?: GrammarTopicId): number {
  return topic === undefined
    ? GRAMMAR_ITEMS.length
    : GRAMMAR_ITEMS.filter((item) => item.topic === topic).length;
}

/**
 * A set of grammar questions: items are shuffled and never repeat inside one set, and the options
 * of each question are shuffled too. Without a topic the set mixes every topic. If fewer items
 * exist than asked for, the set is as long as the pool.
 */
export function buildGrammarSet(
  count: number,
  random: () => number = Math.random,
  topic?: GrammarTopicId,
): ExerciseQuestion[] {
  const pool =
    topic === undefined ? GRAMMAR_ITEMS : GRAMMAR_ITEMS.filter((item) => item.topic === topic);
  const wanted = Math.max(0, Math.floor(count));
  return shuffle(pool, random)
    .slice(0, wanted)
    .map((item) =>
      withShuffledOptions(
        {
          id: `grammar-${item.id}`,
          kind: KIND,
          instruction: item.instruction,
          prompt: item.prompt,
          options: item.options,
          answer: item.answer,
          explanation: item.explanation,
        },
        random,
      ),
    );
}
