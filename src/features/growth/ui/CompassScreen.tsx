import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import {
  COMPASS_SKILLS,
  GROUPS,
  GROUP_LABELS,
  PATH_NAMES,
  PREFERENCE_ITEMS,
  TOOL_PATHS,
  pathUrl,
  scoreCompass,
  skillById,
  type Choice,
  type CompassTool,
  type Lean,
  type SkillGroup,
  type Track,
} from '../domain/compass';
import {
  latestSnapshot,
  loadCompass,
  localDate,
  saveSnapshot,
  type CompassState,
} from '../data/compassStore';

type Step =
  { kind: 'intro' } | { kind: 'rate'; page: number } | { kind: 'prefs' } | { kind: 'results' };

const TOTAL_STEPS = GROUPS.length + 1;
const SCALE = [1, 2, 3, 4, 5] as const;

const trackName = (track: Track) =>
  track === 'sa' ? t('Solution Architect') : t('Engineering Manager');

const TOOL_ROWS: Record<CompassTool, { title: () => string; subtitle: () => string }> = {
  glossary: {
    title: () => t('Glossary'),
    subtitle: () => t('Architecture and management terms, explained in English and Vietnamese.'),
  },
  interview: {
    title: () => t('Interview questions'),
    subtitle: () =>
      t('Solution architect and engineering manager questions, with what a strong answer covers.'),
  },
  templates: {
    title: () => t('Templates'),
    subtitle: () => t('Design doc, ADR, 1:1, post-mortem and more, ready to copy.'),
  },
};

interface RadioOption<T extends string | number> {
  value: T;
  ariaLabel: string;
  content: ReactNode;
}

/** Radiogroup with a roving tab stop (the first option is reachable while nothing is chosen). */
function Radios<T extends string | number>({
  labelledBy,
  options,
  value,
  onChange,
  className,
  optionClassName,
}: {
  labelledBy: string;
  options: readonly RadioOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  className: string;
  optionClassName: (selected: boolean) => string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((o) => o.value === value);
  const tabbable = selectedIndex === -1 ? 0 : selectedIndex;

  const move = (from: number, delta: number) => {
    const next = options[(from + delta + options.length) % options.length];
    if (!next) return;
    onChange(next.value);
    refs.current[options.indexOf(next)]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      move(index, 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      move(index, -1);
    }
  };

  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className={className}>
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.ariaLabel}
            tabIndex={index === tabbable ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={optionClassName(selected)}
          >
            {option.content}
          </button>
        );
      })}
    </div>
  );
}

function SkillRating({
  skillId,
  value,
  onChange,
}: {
  skillId: string;
  value: number | undefined;
  onChange: (rating: number) => void;
}) {
  const skill = skillById(skillId);
  const labelId = useId();
  if (!skill) return null;
  return (
    <Card className="mt-3">
      <h3 id={labelId} className="break-words type-headline">
        {t(skill.label)}
      </h3>
      <p className="mt-1 break-words type-subhead text-muted">{t(skill.description)}</p>
      <Radios
        labelledBy={labelId}
        value={value}
        onChange={onChange}
        options={SCALE.map((n) => ({
          value: n,
          ariaLabel: t('{n} out of 5', { n }),
          content: String(n),
        }))}
        className="mt-3 flex w-full gap-1 rounded-[10px] bg-border/60 p-0.5"
        optionClassName={(selected) =>
          cn(
            'min-h-[44px] flex-1 rounded-[8px] type-headline transition-[background-color] duration-200',
            selected ? 'bg-accent text-on-accent' : 'text-muted',
          )
        }
      />
    </Card>
  );
}

function PreferenceQuestion({
  item,
  value,
  onChange,
}: {
  item: (typeof PREFERENCE_ITEMS)[number];
  value: Choice | undefined;
  onChange: (choice: Choice) => void;
}) {
  const labelId = useId();
  return (
    <Card className="mt-3">
      <h3 id={labelId} className="break-words type-headline">
        {t(item.prompt)}
      </h3>
      <Radios
        labelledBy={labelId}
        value={value}
        onChange={onChange}
        options={(['a', 'b'] as const).map((choice) => ({
          value: choice,
          ariaLabel: t(item[choice].label),
          content: t(item[choice].label),
        }))}
        className="mt-3 flex flex-col gap-2"
        optionClassName={(selected) =>
          cn(
            'min-h-[48px] w-full break-words rounded-xl border px-4 py-2.5 text-left type-body transition-colors',
            selected
              ? 'border-accent bg-accent-soft text-text'
              : 'border-border bg-surface text-text',
          )
        }
      />
    </Card>
  );
}

function StepNav({
  onBack,
  onNext,
  nextLabel,
  canContinue,
  hint,
}: {
  onBack: () => void;
  onNext: () => void;
  nextLabel: string;
  canContinue: boolean;
  hint: string;
}) {
  return (
    <div className="mt-6">
      {!canContinue && <p className="mb-3 type-footnote text-muted">{hint}</p>}
      <div className="flex gap-3">
        <Button variant="secondary" size="sm" onClick={onBack} className="shrink-0">
          {t('Previous step')}
        </Button>
        <Button fullWidth size="sm" onClick={onNext} disabled={!canContinue}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
}

function leanTitle(lean: Lean): string {
  if (lean === 'sa') return t('You lean towards Solution Architect');
  if (lean === 'em') return t('You lean towards Engineering Manager');
  return t('Both paths fit you');
}

function ReadinessRow({ track, value }: { track: Track; value: number }) {
  return (
    <div className="px-4 py-3">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="min-w-0 break-words type-body">
          {t('Readiness: {track}', { track: trackName(track) })}
        </span>
        <span className="shrink-0 type-headline">{value}%</span>
      </div>
      <ProgressBar
        value={value / 100}
        label={t('Readiness: {track}', { track: trackName(track) })}
        color={track === 'sa' ? 'var(--accent)' : 'var(--success)'}
      />
    </div>
  );
}

function Results({ state, onRetake }: { state: CompassState; onRetake: () => void }) {
  const latest = latestSnapshot(state);
  if (!latest) return null;
  const result = scoreCompass(latest.ratings, latest.preferences);
  const order: Track[] = result.lean === 'em' ? ['em', 'sa'] : ['sa', 'em'];
  const tools = new Set<CompassTool>();
  for (const track of order)
    for (const tool of result.recommendations[track].tools) tools.add(tool);
  const shownTools = (['glossary', 'interview', 'templates'] as const).filter((x) => tools.has(x));

  return (
    <>
      <Card className="mt-2">
        <h2 className="break-words type-title-2">{leanTitle(result.lean)}</h2>
        <p className="mt-2 break-words type-body text-muted">{result.summary}</p>
      </Card>

      <Section
        title={t('How ready you are')}
        footer={t(
          'Readiness is the weighted share of the top score across the skills that matter for each track.',
        )}
      >
        <ReadinessRow track="sa" value={result.readiness.sa} />
        <ReadinessRow track="em" value={result.readiness.em} />
      </Section>

      <Section title={t('Average rating by area')}>
        {GROUPS.map((group: SkillGroup) => (
          <div key={group} className="flex items-baseline justify-between gap-3 px-4 py-3">
            <span className="min-w-0 break-words type-body">{t(GROUP_LABELS[group])}</span>
            <span className="shrink-0 type-headline">
              {t('{avg} / 5', { avg: result.groups[group] })}
            </span>
          </div>
        ))}
      </Section>

      {order.map((track) => (
        <Section
          key={track}
          title={t('Biggest gaps: {track}', { track: trackName(track) })}
          footer={
            track === order[order.length - 1]
              ? t(
                  'A gap weighs how much a skill matters for the track against how far your rating is from 5.',
                )
              : undefined
          }
        >
          {result.gaps[track].length === 0 ? (
            <p className="px-4 py-3 type-body text-muted">
              {t('Nothing to improve here: you rated every skill that matters 5.')}
            </p>
          ) : (
            result.gaps[track].map((gap) => {
              const skill = skillById(gap.skillId);
              if (!skill) return null;
              return (
                <div key={gap.skillId} className="px-4 py-3">
                  <p className="break-words type-body">{t(skill.label)}</p>
                  <p className="type-footnote text-muted">
                    {t('Rated {rating} of 5', { rating: gap.rating })}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-4">
                    {skill.paths.map((id) => (
                      <Link
                        key={id}
                        to={pathUrl(id)}
                        className="flex min-h-[44px] items-center break-words type-subhead text-accent"
                      >
                        {t('Study: {path}', { path: t(PATH_NAMES[id]) })}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </Section>
      ))}

      <Section title={t('Lessons to study next')}>
        {order.flatMap((track) =>
          result.recommendations[track].paths
            .slice(0, 3)
            .map((id) => (
              <ListRow
                key={`${track}-${id}`}
                title={t(PATH_NAMES[id])}
                subtitle={t('For the gaps in {track}', { track: trackName(track) })}
                to={pathUrl(id)}
              />
            )),
        )}
      </Section>

      {shownTools.length > 0 && (
        <Section title={t('Also useful')}>
          {shownTools.map((tool) => (
            <ListRow
              key={tool}
              title={TOOL_ROWS[tool].title()}
              subtitle={TOOL_ROWS[tool].subtitle()}
              to={TOOL_PATHS[tool]}
            />
          ))}
        </Section>
      )}

      <Section title={t('Your history')}>
        {[...state.snapshots].reverse().map((s) => (
          <p key={s.date} className="px-4 py-3 type-body">
            {t('Rated {date}: SA {sa}, EM {em}', { date: s.date, sa: s.sa, em: s.em })}
          </p>
        ))}
      </Section>

      <div className="mt-6">
        <Button fullWidth variant="secondary" onClick={onRetake}>
          {t('Retake the compass')}
        </Button>
        <p className="mt-2 px-1 type-footnote text-muted">
          {t('Retaking starts from your previous ratings, so you only change what has moved.')}
        </p>
      </div>
    </>
  );
}

/** The career compass, mounted at `practice/growth/compass`. */
export function CompassScreen() {
  const [state, setState] = useState<CompassState>(() => loadCompass());
  const [step, setStep] = useState<Step>(() =>
    latestSnapshot(loadCompass()) ? { kind: 'results' } : { kind: 'intro' },
  );
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [prefs, setPrefs] = useState<Record<string, Choice>>({});
  const hasResult = latestSnapshot(state) !== null;

  const start = (fromPrevious: boolean) => {
    const latest = latestSnapshot(state);
    setRatings(fromPrevious && latest ? { ...latest.ratings } : {});
    setPrefs(fromPrevious && latest ? { ...latest.preferences } : {});
    setStep({ kind: 'rate', page: 0 });
  };

  const finish = () => {
    const scored = scoreCompass(ratings, prefs);
    setState(
      saveSnapshot({
        ratings,
        preferences: prefs,
        sa: scored.readiness.sa,
        em: scored.readiness.em,
        date: localDate(),
      }),
    );
    setStep({ kind: 'results' });
  };

  const back = { to: '/practice/growth', label: t('Career Growth') };

  if (step.kind === 'intro') {
    return (
      <Screen title={t('Career compass')} back={back}>
        <Card className="mt-2">
          <h2 className="type-title-2">{t('Find your direction')}</h2>
          <p className="mt-2 break-words type-body text-muted">
            {t(
              'Rate {skills} skills from 1 to 5, then answer {items} short questions about what energises you. It takes about 10 minutes.',
              { skills: COMPASS_SKILLS.length, items: PREFERENCE_ITEMS.length },
            )}
          </p>
          <p className="mt-2 break-words type-body text-muted">
            {t(
              'The result is a mirror, not a verdict. Many people do both, as a tech lead, staff engineer or principal.',
            )}
          </p>
          <p className="mt-2 break-words type-footnote text-muted">
            {t('Your answers stay on this device and everything works offline.')}
          </p>
        </Card>
        <div className="mt-6">
          <Button fullWidth onClick={() => start(false)}>
            {t('Start the compass')}
          </Button>
          {hasResult && (
            <Button
              fullWidth
              variant="ghost"
              className="mt-2"
              onClick={() => setStep({ kind: 'results' })}
            >
              {t('See your last result')}
            </Button>
          )}
        </div>
      </Screen>
    );
  }

  if (step.kind === 'rate') {
    const group = GROUPS[step.page] ?? GROUPS[0]!;
    const skills = COMPASS_SKILLS.filter((s) => s.group === group);
    const done = skills.filter((s) => ratings[s.id] !== undefined).length;
    const last = step.page === GROUPS.length - 1;
    return (
      <Screen title={t('Career compass')} back={back}>
        <p className="type-footnote font-medium uppercase tracking-wide text-muted">
          {t('Part {n} of {total}: {group}', {
            n: step.page + 1,
            total: TOTAL_STEPS,
            group: t(GROUP_LABELS[group]),
          })}
        </p>
        <p className="mt-2 break-words type-subhead text-muted">
          {t(
            'Rate each skill from 1 (not yet) to 5 (could teach it). The line under each skill shows what a 5 looks like.',
          )}
        </p>
        {skills.map((skill) => (
          <SkillRating
            key={skill.id}
            skillId={skill.id}
            value={ratings[skill.id]}
            onChange={(rating) => setRatings((r) => ({ ...r, [skill.id]: rating }))}
          />
        ))}
        <StepNav
          onBack={() =>
            setStep(
              step.page === 0
                ? { kind: hasResult ? 'results' : 'intro' }
                : { kind: 'rate', page: step.page - 1 },
            )
          }
          onNext={() => setStep(last ? { kind: 'prefs' } : { kind: 'rate', page: step.page + 1 })}
          nextLabel={t('Next step')}
          canContinue={done === skills.length}
          hint={t('Rate every skill to continue ({done} of {total} rated).', {
            done,
            total: skills.length,
          })}
        />
      </Screen>
    );
  }

  if (step.kind === 'prefs') {
    const answered = PREFERENCE_ITEMS.filter((p) => prefs[p.id] !== undefined).length;
    return (
      <Screen title={t('Career compass')} back={back}>
        <p className="type-footnote font-medium uppercase tracking-wide text-muted">
          {t('Part {n} of {total}: {group}', {
            n: TOTAL_STEPS,
            total: TOTAL_STEPS,
            group: t('What energises you'),
          })}
        </p>
        <p className="mt-2 break-words type-subhead text-muted">
          {t('Pick the option that sounds more like you. There are no right answers.')}
        </p>
        {PREFERENCE_ITEMS.map((item) => (
          <PreferenceQuestion
            key={item.id}
            item={item}
            value={prefs[item.id]}
            onChange={(choice) => setPrefs((p) => ({ ...p, [item.id]: choice }))}
          />
        ))}
        <StepNav
          onBack={() => setStep({ kind: 'rate', page: GROUPS.length - 1 })}
          onNext={finish}
          nextLabel={t('See your result')}
          canContinue={answered === PREFERENCE_ITEMS.length}
          hint={t('Answer every question to see your result ({done} of {total} answered).', {
            done: answered,
            total: PREFERENCE_ITEMS.length,
          })}
        />
      </Screen>
    );
  }

  return (
    <Screen title={t('Career compass')} back={back}>
      <Results state={state} onRetake={() => start(true)} />
    </Screen>
  );
}
