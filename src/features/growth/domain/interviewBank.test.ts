import { describe, expect, it } from 'vitest';
import { placeholderMismatches, missingTranslations } from '@/i18n/testing';
import {
  INTERVIEW_LEVELS,
  INTERVIEW_QUESTIONS,
  INTERVIEW_TOPICS,
  INTERVIEW_TRACKS,
  LEVEL_LABELS,
  TRACK_BLURBS,
  TRACK_LABELS,
  isInterviewTrack,
  questionById,
  questionsFor,
} from './interviewBank';

const count = (track: 'sa' | 'em' | 'behavioral') => questionsFor(track).length;

describe('interview bank size', () => {
  it('has at least 130 questions in three tracks of the planned size', () => {
    expect(INTERVIEW_QUESTIONS.length).toBeGreaterThanOrEqual(130);
    expect(count('sa')).toBeGreaterThanOrEqual(55);
    expect(count('em')).toBeGreaterThanOrEqual(40);
    expect(count('behavioral')).toBeGreaterThanOrEqual(22);
  });

  it('only uses the three tracks, and has every level in every track', () => {
    for (const q of INTERVIEW_QUESTIONS) expect(INTERVIEW_TRACKS).toContain(q.track);
    for (const track of INTERVIEW_TRACKS) {
      const levels = new Set(questionsFor(track).map((q) => q.level));
      expect([...levels].sort()).toEqual([...INTERVIEW_LEVELS].sort());
    }
  });

  it('uses declared topics and every topic has questions', () => {
    for (const track of INTERVIEW_TRACKS) {
      const used = new Set(questionsFor(track).map((q) => q.topic));
      for (const topic of used) expect(INTERVIEW_TOPICS[track]).toContain(topic);
      for (const topic of INTERVIEW_TOPICS[track]) {
        expect(used.has(topic), `${track}: no question for ${topic}`).toBe(true);
      }
    }
  });
});

describe('interview question quality', () => {
  it('has unique, well-formed ids that can be looked up', () => {
    const ids = INTERVIEW_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of INTERVIEW_QUESTIONS) {
      expect(q.id).toMatch(/^(sa|em|behavioral)-\d{3}$/);
      expect(q.id.startsWith(q.track)).toBe(true);
      expect(questionById(q.id)).toBe(q);
    }
    expect(questionById('nope')).toBeUndefined();
    expect(isInterviewTrack('sa')).toBe(true);
    expect(isInterviewTrack('x')).toBe(false);
  });

  it('gives each question 3 to 6 strong-answer points, a pitfall and a clean text', () => {
    for (const q of INTERVIEW_QUESTIONS) {
      expect(q.strong.length, q.id).toBeGreaterThanOrEqual(3);
      expect(q.strong.length, q.id).toBeLessThanOrEqual(6);
      for (const text of [
        q.question,
        q.pitfall,
        ...q.strong,
        ...(q.followUp ? [q.followUp] : []),
      ]) {
        expect(text.trim(), q.id).toBe(text);
        expect(text.length, q.id).toBeGreaterThan(15);
      }
      for (const bullet of q.strong) expect(bullet.length, `${q.id} bullet`).toBeGreaterThan(30);
    }
  });

  it('has no duplicate questions, and no duplicate strong-answer bullets', () => {
    const questions = INTERVIEW_QUESTIONS.map((q) => q.question.toLowerCase());
    expect(new Set(questions).size).toBe(questions.length);
    const bullets = INTERVIEW_QUESTIONS.flatMap((q) => q.strong);
    expect(new Set(bullets).size).toBe(bullets.length);
  });

  it('asks questions: every follow-up ends in a question mark', () => {
    for (const q of INTERVIEW_QUESTIONS) {
      if (q.followUp) expect(q.followUp.endsWith('?'), q.id).toBe(true);
    }
  });
});

describe('interview bank Vietnamese', () => {
  const strings = [
    ...INTERVIEW_QUESTIONS.flatMap((q) => [
      q.topic,
      q.question,
      q.pitfall,
      ...q.strong,
      ...(q.followUp ? [q.followUp] : []),
    ]),
    ...Object.values(TRACK_LABELS),
    ...Object.values(TRACK_BLURBS),
    ...Object.values(LEVEL_LABELS),
    ...Object.values(INTERVIEW_TOPICS).flat(),
  ];

  it('translates every question, bullet, pitfall, follow-up, topic and label', () => {
    expect(missingTranslations(strings)).toEqual([]);
  });

  it('keeps the placeholders the same in both languages', () => {
    expect(placeholderMismatches(strings)).toEqual([]);
  });
});
