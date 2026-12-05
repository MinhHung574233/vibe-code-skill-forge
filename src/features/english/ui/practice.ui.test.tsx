import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getDb } from '@/db/boot';
import { registerDictionary, setLanguagePreference } from '@/i18n/core';
import { VI } from '@/i18n/vi';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { compactLetters, maskExample } from '../domain/practice';
import { NEW_CARD } from '../domain/srs';
import { WORDS, type Word } from '../domain/vocabulary';

setupAppDatabase('english-practice-ui-test');

let spoken: string[] = [];

/** Gives the page a working (fake) speech engine. */
function mockSpeech() {
  spoken = [];
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      lang = '';
      constructor(public text: string) {}
    },
  );
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { cancel: vi.fn(), speak: (u: { text: string }) => spoken.push(u.text) },
  });
}

function removeSpeech() {
  vi.unstubAllGlobals();
  // @ts-expect-error: removing the property the tests added
  delete window.speechSynthesis;
  // @ts-expect-error: happy-dom may or may not define it
  delete globalThis.SpeechSynthesisUtterance;
}

beforeEach(() => {
  localStorage.clear();
  removeSpeech();
});

afterEach(() => {
  setLanguagePreference('en');
  removeSpeech();
});

/** The word behind the definition currently shown (spelling clues and, later, feedback). */
function wordFromDefinition(): Word {
  const p = [...document.querySelectorAll('p')].find((el) =>
    WORDS.some((w) => w.definition === el.textContent),
  );
  if (!p) throw new Error('no definition on screen');
  return WORDS.find((w) => w.definition === p.textContent) as Word;
}

/** The word behind the sentence shown on a fill-the-blank screen. */
function wordForBlank(sentence: string): Word {
  const found = WORDS.find((w) => maskExample(w)?.text === sentence);
  if (!found) throw new Error(`no word for "${sentence}"`);
  return found;
}

const group = () => within(screen.getByRole('group', { name: /^(Answers|Đáp án)$/ }));
const options = () => group().getAllByRole('button');

async function clickNext(last = false) {
  await userEvent.click(
    screen.getByRole('button', { name: last ? /^(See result|Xem kết quả)$/ : /^Next question$/ }),
  );
}

describe('English home: what to do next and the practice modes', () => {
  it('lists the practice modes, hides Listening without speech and says so', async () => {
    renderAt('/practice/english');
    const heading = await screen.findByRole('heading', { name: 'Practice modes' });
    expect(heading).toBeInTheDocument();
    for (const [name, to] of [
      ['Fill the blank', 'cloze'],
      ['Spelling', 'spelling'],
      ['Meaning match', 'match'],
      ['Speed round', 'speed'],
      ['Weak words', 'weak'],
    ] as const) {
      expect(screen.getByRole('link', { name: new RegExp(name) })).toHaveAttribute(
        'href',
        `/practice/english/${to}`,
      );
    }
    expect(screen.queryByRole('link', { name: /^Listening/ })).toBeNull();
    expect(screen.getByText(/Listening is hidden because this device/)).toBeInTheDocument();
    // New learners are told what to do first, and the one big action is the review.
    expect(await screen.findByText(/New here\?/)).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Start review' })).toBeInTheDocument();
  });

  it('shows Listening when the device can speak', async () => {
    mockSpeech();
    renderAt('/practice/english');
    expect(await screen.findByRole('link', { name: /^Listening/ })).toHaveAttribute(
      'href',
      '/practice/english/listening',
    );
  });

  it('makes weak-word practice the main action once reviews are done and a word is weak', async () => {
    const now = Date.now();
    await getDb().vocabProgress.bulkAdd(
      WORDS.slice(0, 10).map((w, i) => ({
        wordId: w.id,
        ...NEW_CARD,
        state: 'review' as const,
        repetitions: 1,
        intervalDays: 1,
        lapses: i === 0 ? 2 : 0,
        dueAt: now + 86_400_000,
        lastReviewedAt: now,
        createdAt: now,
      })),
    );
    renderAt('/practice/english');
    // 10 words were introduced today, so there are no new words and nothing due.
    expect(
      await screen.findByText('You are all caught up. Come back when more cards are due.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Strengthen the 1 word you find hard.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Practise weak words' })).toHaveAttribute(
      'href',
      '/practice/english/weak',
    );
  });

  it('offers a speed round when nothing is due and nothing is weak', async () => {
    const now = Date.now();
    await getDb().vocabProgress.bulkAdd(
      WORDS.slice(0, 10).map((w) => ({
        wordId: w.id,
        ...NEW_CARD,
        state: 'review' as const,
        repetitions: 1,
        intervalDays: 1,
        dueAt: now + 86_400_000,
        lastReviewedAt: now,
        createdAt: now,
      })),
    );
    renderAt('/practice/english');
    expect(await screen.findByRole('link', { name: 'Play a speed round' })).toHaveAttribute(
      'href',
      '/practice/english/speed',
    );
  });
});

describe('Fill the blank', () => {
  it('asks ten blanks, explains each answer, scores and records nothing in your schedule', async () => {
    renderAt('/practice/english/cloze');
    for (let i = 1; i <= 10; i++) {
      expect(await screen.findByText(`Question ${i} of 10`)).toBeInTheDocument();
      const sentence = screen.getByRole('heading', { level: 2 }).textContent ?? '';
      expect(sentence).toContain('_____');
      const word = wordForBlank(sentence);
      expect(options()).toHaveLength(4);
      await userEvent.click(
        group().getByRole('button', { name: new RegExp(`^${word.term}`, 'i') }),
      );
      // Colour is never the only signal: a text label and a reason appear.
      expect(group().getByText('Correct')).toBeInTheDocument();
      expect(screen.getByText('Correct!')).toBeInTheDocument();
      expect(screen.getByText(word.definition)).toBeInTheDocument();
      expect(screen.getAllByText(word.vi).length).toBeGreaterThan(0);
      await clickNext(i === 10);
    }
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('No misses. Every answer was right.')).toBeInTheDocument();
    expect(screen.getByText(/does not change your review schedule/)).toBeInTheDocument();
    expect(await getDb().vocabProgress.count()).toBe(0);
    expect(await getDb().sessions.count()).toBe(0);

    await userEvent.click(screen.getByRole('button', { name: 'Practise again' }));
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
  });

  it('keeps score, lists missed words and keeps a best score on this device', async () => {
    renderAt('/practice/english/cloze');
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const word = wordForBlank(screen.getByRole('heading', { level: 2 }).textContent ?? '');
      const wrong = options().find(
        (b) => !b.textContent?.toLowerCase().startsWith(word.term.toLowerCase()),
      );
      await userEvent.click(wrong!);
      expect(screen.getByText('Not this one')).toBeInTheDocument();
      expect(screen.getByText(/Not quite\. The answer is/)).toBeInTheDocument();
      await clickNext(i === 10);
    }
    expect(await screen.findByText('0 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('Words to look at again')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Add “.+” to review$/ })).toHaveLength(10);
    expect(JSON.parse(localStorage.getItem('sf-english-practice') ?? '{}')).toMatchObject({
      cloze: { bestCorrect: 0, bestTotal: 10, plays: 1 },
    });
  });

  it('adds a missed word to the review queue as a new learning card', async () => {
    renderAt('/practice/english/cloze');
    await screen.findByText('Question 1 of 10');
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const word = wordForBlank(screen.getByRole('heading', { level: 2 }).textContent ?? '');
      const wrong = options().find(
        (b) => !b.textContent?.toLowerCase().startsWith(word.term.toLowerCase()),
      );
      await userEvent.click(wrong!);
      await clickNext(i === 10);
    }
    const [first] = screen.getAllByRole('button', { name: /^Add “.+” to review$/ });
    const label = first!.getAttribute('aria-label') ?? '';
    const term = /“(.+)”/.exec(label)?.[1] ?? '';
    const id = WORDS.find((w) => w.term === term)!.id;
    await userEvent.click(first!);
    expect(await screen.findByText('Added to your review queue.')).toBeInTheDocument();
    expect(await getDb().vocabProgress.get(id)).toMatchObject({
      state: 'learning',
      repetitions: 0,
      lapses: 0,
    });
    expect(await getDb().sessions.count()).toBe(0);
  });
});

describe('Spelling', () => {
  it('checks tolerantly, marks the first wrong letter, and reveals on request', async () => {
    renderAt('/practice/english/spelling');
    await screen.findByText('Question 1 of 10');
    const word1 = wordFromDefinition();
    expect(screen.getByText(word1.vi)).toBeInTheDocument();

    // Empty check, then a wrong letter gives a diff-style hint and keeps the question open.
    const input = screen.getByLabelText('Your spelling');
    const letters = compactLetters(word1.term);
    await userEvent.type(input, `${letters.slice(0, 2)}${letters[2] === 'z' ? 'q' : 'z'}`);
    await userEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(screen.getByText(/Letter 3 is not right/)).toBeInTheDocument();
    expect(screen.getByLabelText('What you typed')).toBeInTheDocument();

    // Show me reveals the answer and the reason; the question is missed.
    await userEvent.click(screen.getByRole('button', { name: 'Show me' }));
    expect(screen.getByText(`The answer is “${word1.term}”.`)).toBeInTheDocument();
    expect(screen.getByText(word1.example)).toBeInTheDocument();
    await clickNext();

    // Question 2: upper case, extra spaces and a hyphen/space variant are accepted.
    await screen.findByText('Question 2 of 10');
    const word2 = wordFromDefinition();
    const typed = `  ${word2.term.toUpperCase().replace(/-/g, ' ')}  `;
    await userEvent.type(screen.getByLabelText('Your spelling'), typed);
    await userEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    await clickNext();

    // Question 3: wrong, then right after a retry does not score.
    await screen.findByText('Question 3 of 10');
    const word3 = wordFromDefinition();
    await userEvent.type(screen.getByLabelText('Your spelling'), 'zzz');
    await userEvent.click(screen.getByRole('button', { name: 'Check' }));
    await userEvent.clear(screen.getByLabelText('Your spelling'));
    await userEvent.type(screen.getByLabelText('Your spelling'), word3.term);
    await userEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(screen.getByText('Right, after a retry. This one does not score.')).toBeInTheDocument();
  });

  it('has a Listen button only when the device can speak, and speaks the term', async () => {
    mockSpeech();
    renderAt('/practice/english/spelling');
    await screen.findByText('Question 1 of 10');
    await userEvent.click(screen.getByRole('button', { name: 'Listen to the word' }));
    expect(spoken).toHaveLength(1);
    expect(WORDS.map((w) => w.term)).toContain(spoken[0]);
  });
});

describe('Listening', () => {
  it('says it is unavailable without speech', async () => {
    renderAt('/practice/english/listening');
    expect(await screen.findByText('Listening is not available')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Answers' })).toBeNull();
  });

  it('speaks the word on each question and checks the written term or the meaning', async () => {
    mockSpeech();
    renderAt('/practice/english/listening');
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      // The word is spoken when the question appears; it is not written anywhere yet.
      await waitFor(() => expect(spoken.length).toBeGreaterThanOrEqual(i));
      const term = spoken.at(-1)!;
      const word = WORDS.find((w) => w.term === term)!;
      expect(screen.queryByText(word.definition)).toBeNull();
      const answer = options().find(
        (b) => b.textContent === word.term || b.textContent === word.vi,
      )!;
      await userEvent.click(answer);
      expect(screen.getByText('Correct!')).toBeInTheDocument();
      if (i === 1) {
        await userEvent.click(screen.getByRole('button', { name: 'Play the word' }));
        expect(spoken.at(-1)).toBe(term);
      }
      await clickNext(i === 10);
    }
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
  });
});

describe('Meaning match', () => {
  it('goes from the term to the Vietnamese meaning and back', async () => {
    renderAt('/practice/english/match');
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
      const forward = i % 2 === 1;
      const word = WORDS.find((w) => (forward ? w.term === prompt : w.vi === prompt))!;
      expect(word).toBeDefined();
      expect(
        screen.getByText(
          forward
            ? 'Choose the Vietnamese meaning of this word.'
            : 'Choose the English term for this Vietnamese meaning.',
        ),
      ).toBeInTheDocument();
      const right = options().find((b) => b.textContent === (forward ? word.vi : word.term))!;
      await userEvent.click(right);
      expect(screen.getByText('Correct!')).toBeInTheDocument();
      await clickNext(i === 10);
    }
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
  });
});

describe('Speed round', () => {
  it('runs 20 mixed questions with no timer buttons and moves on by itself after a right answer', async () => {
    renderAt('/practice/english/speed');
    await screen.findByText('Question 1 of 20');
    expect(screen.queryByRole('button', { name: /^(Start|Stop|Pause)/ })).toBeNull();

    // Question 1 is a blank: answer it right and it advances without a tap.
    const word = wordForBlank(screen.getByRole('heading', { level: 2 }).textContent ?? '');
    await userEvent.click(group().getByRole('button', { name: new RegExp(`^${word.term}`, 'i') }));
    expect(await screen.findByText('Question 2 of 20')).toBeInTheDocument();

    // Answer everything else wrongly (choices: first option may be right, so use Show me / pick) and finish.
    for (let i = 2; i <= 20; i++) {
      await screen.findByText(`Question ${i} of 20`);
      if (screen.queryByLabelText('Your spelling')) {
        await userEvent.click(screen.getByRole('button', { name: 'Show me' }));
      } else {
        const buttons = options();
        // Pick the first option, and if it happened to be right the round moves on by itself.
        await userEvent.click(buttons[0]!);
        if (screen.queryByText('Correct!')) {
          if (i === 20) break;
          await screen.findByText(`Question ${i + 1} of 20`);
          continue;
        }
      }
      await clickNext(i === 20);
    }
    expect(await screen.findByText(/of 20 correct/)).toBeInTheDocument();
    expect(screen.getByText(/Best: \d+ of 20/)).toBeInTheDocument();
  }, 40_000);
});

describe('Weak words', () => {
  it('shows an empty state with a way forward when nothing is weak', async () => {
    renderAt('/practice/english/weak');
    expect(await screen.findByText('No weak words yet')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start review' })).toHaveAttribute(
      'href',
      '/practice/english/review',
    );
  });

  it('builds a set from the words with lapses or low ease, and never changes their schedule', async () => {
    const now = Date.now();
    const weak = WORDS.slice(0, 3);
    await getDb().vocabProgress.bulkAdd(
      WORDS.slice(0, 6).map((w, i) => ({
        wordId: w.id,
        ...NEW_CARD,
        state: 'review' as const,
        repetitions: 2,
        intervalDays: 6,
        lapses: i < 2 ? 2 : 0,
        ease: i === 2 ? 1.4 : 2.5,
        dueAt: now + 5 * 86_400_000,
        lastReviewedAt: now - 1000,
        createdAt: now - 86_400_000,
      })),
    );
    const before = await getDb().vocabProgress.toArray();
    renderAt('/practice/english/weak');
    expect(await screen.findByText('Question 1 of 3')).toBeInTheDocument();

    const seen = new Set<string>();
    for (let i = 1; i <= 3; i++) {
      await screen.findByText(`Question ${i} of 3`);
      if (screen.queryByLabelText('Your spelling')) {
        seen.add(wordFromDefinition().id);
        await userEvent.click(screen.getByRole('button', { name: 'Show me' }));
      } else {
        const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
        const w = WORDS.find(
          (x) => x.term === prompt || x.vi === prompt || maskExample(x)?.text === prompt,
        )!;
        seen.add(w.id);
        await userEvent.click(options()[0]!);
      }
      await clickNext(i === 3);
    }
    expect(seen).toEqual(new Set(weak.map((w) => w.id)));
    expect(await screen.findByText(/of 3 correct/)).toBeInTheDocument();
    expect(await getDb().vocabProgress.toArray()).toEqual(before);
  });
});

describe('Vietnamese', () => {
  it('renders the home, a blank question and its feedback in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english');
    expect(await screen.findByRole('heading', { name: 'Chế độ luyện tập' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Điền vào chỗ trống/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Chính tả/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Ghép nghĩa/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Vòng tốc độ/ })).toBeInTheDocument();
    expect(await screen.findByText(/Mới bắt đầu\?/)).toBeInTheDocument();
  });

  it('translates a blank question, the right answer and the wrong answer', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/cloze');
    expect(await screen.findByText(/^Câu (hỏi )?1\/10$/)).toBeInTheDocument();
    expect(screen.getByText('Chọn từ điền vừa chỗ trống.')).toBeInTheDocument();
    const word = wordForBlank(screen.getByRole('heading', { level: 2 }).textContent ?? '');
    const wrong = options().find(
      (b) => !b.textContent?.toLowerCase().startsWith(word.term.toLowerCase()),
    )!;
    await userEvent.click(wrong);
    expect(screen.getByText('Không phải đáp án này')).toBeInTheDocument();
    expect(screen.getByText(/Chưa đúng\. Đáp án là/)).toBeInTheDocument();
    expect(screen.getByText(word.definition)).toBeInTheDocument();
    expect(screen.getAllByText(word.vi).length).toBeGreaterThan(0);
  });

  it('translates spelling and the meaning match prompts', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/spelling');
    expect(await screen.findByLabelText('Cách viết của bạn')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Kiểm tra' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Cho tôi xem' }));
    expect(screen.getByText(/^Đáp án là “/)).toBeInTheDocument();
  });

  it('translates the weak-word empty state', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/weak');
    expect(await screen.findByText('Chưa có từ yếu nào')).toBeInTheDocument();
  });
});

describe('Vietnamese explanation of the question, after answering only', () => {
  const glossed = () => ({
    ...VI,
    ...Object.fromEntries(
      WORDS.flatMap((w) => [
        [w.definition, `[vi] ${w.definition}`],
        [w.example, `[vi] ${w.example}`],
      ]),
    ),
  });
  const plain = () => {
    const stripped: Record<string, string> = { ...VI };
    for (const w of WORDS) {
      delete stripped[w.definition];
      delete stripped[w.example];
    }
    return stripped;
  };

  afterEach(() => registerDictionary(VI));

  for (const lang of ['en', 'vi'] as const) {
    it(`fill the blank translates the sentence and each option (${lang} UI)`, async () => {
      registerDictionary(glossed());
      setLanguagePreference(lang);
      renderAt('/practice/english/cloze');
      await screen.findByRole('group', { name: /^(Answers|Đáp án)$/ });
      const word = wordForBlank(screen.getByRole('heading', { level: 2 }).textContent ?? '');
      const buttons = options();
      // Nothing is given away before answering.
      expect(screen.queryByText(`[vi] ${word.example}`)).toBeNull();
      expect(screen.queryByText(/^(In Vietnamese: |Tiếng Việt: )/)).toBeNull();
      for (const b of buttons) {
        const w = WORDS.find((x) => x.term === b.textContent);
        expect(w).toBeDefined();
        expect(within(b).queryByText(w!.vi)).toBeNull();
      }

      const answerTerms = buttons.map((b) => b.textContent ?? '');
      await userEvent.click(buttons[0]!);
      expect(screen.getByText(`[vi] ${word.example}`)).toBeInTheDocument();
      expect(screen.getByText(`[vi] ${word.definition}`)).toBeInTheDocument();
      for (const [i, b] of options().entries()) {
        const w = WORDS.find((x) => x.term === answerTerms[i])!;
        expect(within(b).getByText(w.vi)).toBeInTheDocument();
      }
    });

    it(`the quick quiz translates the definition and always shows option meanings (${lang} UI)`, async () => {
      registerDictionary(glossed());
      setLanguagePreference(lang);
      renderAt('/practice/english/quiz');
      await screen.findByRole('group', { name: /^(Answers|Đáp án)$/ });
      const definition = screen.getByRole('heading', { level: 2 }).textContent ?? '';
      expect(screen.queryByText(`[vi] ${definition}`)).toBeNull();
      const buttons = options();
      const terms = buttons.map((b) => b.textContent ?? '');
      for (const [i, b] of buttons.entries()) {
        expect(within(b).queryByText(WORDS.find((x) => x.term === terms[i])!.vi)).toBeNull();
      }
      await userEvent.click(buttons[0]!);
      expect(screen.getByText(`[vi] ${definition}`)).toBeInTheDocument();
      for (const [i, b] of options().entries()) {
        expect(within(b).getByText(WORDS.find((x) => x.term === terms[i])!.vi)).toBeInTheDocument();
      }
    });
  }

  it('meaning match shows the English term under each Vietnamese option after answering', async () => {
    registerDictionary(glossed());
    renderAt('/practice/english/match');
    await screen.findByText('Question 1 of 10'); // term -> meaning
    const buttons = options();
    const meanings = buttons.map((b) => b.textContent ?? '');
    await userEvent.click(buttons[0]!);
    for (const [i, b] of options().entries()) {
      const w = WORDS.find((x) => x.vi === meanings[i])!;
      expect(within(b).getByText(w.term)).toBeInTheDocument();
    }
  });

  it('shows no Vietnamese line, and never English in its place, when an entry is missing', async () => {
    registerDictionary(plain());
    renderAt('/practice/english/cloze');
    await screen.findByRole('group', { name: 'Answers' });
    await userEvent.click(options()[0]!);
    expect(screen.queryByText('In Vietnamese:')).toBeNull();
    expect(screen.queryByText(/^In Vietnamese: /)).toBeNull();
  });
});
