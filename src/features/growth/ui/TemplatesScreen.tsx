import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { TEMPLATE_GROUPS, TEMPLATES, templateById, type TemplateGroup } from '../domain/templates';

const GROWTH_PATH = '/practice/growth';
const TEMPLATES_PATH = `${GROWTH_PATH}/templates`;

/** Copies text with the Clipboard API. Resolves false when it is missing or refuses. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator === 'undefined' || typeof navigator.clipboard?.writeText !== 'function') {
      return false;
    }
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false; // permission denied, insecure context or no user gesture
  }
}

function TemplatesList() {
  const [group, setGroup] = useState<TemplateGroup | null>(null);
  const shown = group ? [group] : TEMPLATE_GROUPS;
  const count = TEMPLATES.filter((x) => group === null || x.group === group).length;
  return (
    <Screen title={t('Templates')} back={{ to: GROWTH_PATH, label: t('Career Growth') }}>
      <div role="group" aria-label={t('Filter by group')} className="flex flex-wrap gap-2">
        <Chip selected={group === null} onClick={() => setGroup(null)}>
          {t('All')}
        </Chip>
        {TEMPLATE_GROUPS.map((g) => (
          <Chip key={g} selected={group === g} onClick={() => setGroup(group === g ? null : g)}>
            {t(g)}
          </Chip>
        ))}
      </div>
      {shown.map((g) => (
        <Section key={g} title={t(g)}>
          {TEMPLATES.filter((x) => x.group === g).map((x) => (
            <ListRow key={x.id} title={t(x.title)} subtitle={t(x.summary)} to={x.id} />
          ))}
        </Section>
      ))}
      <p className="mt-2 px-4 type-footnote text-muted">{t('{n} templates', { n: count })}</p>
    </Screen>
  );
}

type CopyState = 'idle' | 'copied' | 'failed';

function TemplateDetail() {
  const { templateId } = useParams();
  const template = templateId ? templateById(templateId) : undefined;
  const [state, setState] = useState<CopyState>('idle');
  const bodyRef = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!template) {
    return (
      <Screen title={t('Templates')} back={{ to: TEMPLATES_PATH, label: t('Templates') }}>
        <EmptyState
          icon="bookmark"
          title={t('Template not found')}
          description={t('This template does not exist.')}
        />
      </Screen>
    );
  }

  // What is shown is what is copied: the Vietnamese body in the Vietnamese UI.
  const body = t(template.body);

  const copy = async () => {
    const ok = await copyText(body);
    if (!ok) {
      // Help the reader finish by hand: select the whole text so Ctrl+C or a long press works.
      const el = bodyRef.current;
      const selection = window.getSelection();
      if (el && selection) {
        const range = document.createRange();
        range.selectNodeContents(el);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
    setState(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 4000);
  };

  return (
    <Screen title={t(template.title)} back={{ to: TEMPLATES_PATH, label: t('Templates') }}>
      <div className="flex flex-wrap items-center gap-2">
        <Chip>{t(template.group)}</Chip>
      </div>
      <Card className="mt-4">
        <h2 className="type-footnote font-medium uppercase tracking-wide text-muted">
          {t('When to use')}
        </h2>
        <p className="mt-1 type-body">{t(template.whenToUse)}</p>
      </Card>
      <p className="mt-4 px-1 type-subhead text-muted">
        {t('Replace the [placeholders] with your own details, then copy.')}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={() => void copy()}>
          {t('Copy')}
        </Button>
        <p
          role="status"
          aria-live="polite"
          className={
            state === 'failed' ? 'type-subhead text-danger' : 'type-subhead font-medium text-accent'
          }
        >
          {state === 'copied' && t('Copied')}
          {state === 'failed' && t('Could not copy, select the text instead')}
        </p>
      </div>
      <pre
        ref={bodyRef}
        tabIndex={0}
        aria-label={t('Template text')}
        className="mt-3 max-h-[60vh] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-border bg-surface p-3 font-mono text-[13px]"
      >
        {body}
      </pre>
    </Screen>
  );
}

/** Templates library, mounted at `practice/growth/templates/*`. */
export function TemplatesScreen() {
  return (
    <Routes>
      <Route index element={<TemplatesList />} />
      <Route path=":templateId" element={<TemplateDetail />} />
    </Routes>
  );
}
