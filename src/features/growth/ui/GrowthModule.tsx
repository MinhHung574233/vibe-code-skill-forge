import { Route } from 'react-router';
import { ListRow, Section } from '@/components/Section';
import { LearningModule, type LearningConfig } from '@/features/learning/ui/LearningModule';
import { t } from '@/i18n/core';
import { GROWTH_PATHS } from '../domain/content';
import { CompassScreen } from './CompassScreen';
import { GlossaryScreen } from './GlossaryScreen';
import { InterviewScreen } from './InterviewScreen';
import { TemplatesScreen } from './TemplatesScreen';

/** The toolbox above the learning paths. */
function GrowthIntro() {
  return (
    <Section title={t('Toolbox')} footer={t('Lessons are below. Everything here works offline.')}>
      <ListRow
        title={t('Career compass')}
        subtitle={t('Rate your skills and see whether architect or manager fits you best.')}
        icon="target"
        to="compass"
      />
      <ListRow
        title={t('Glossary')}
        subtitle={t('Architecture and management terms, explained in English and Vietnamese.')}
        icon="book"
        to="glossary"
      />
      <ListRow
        title={t('Interview questions')}
        subtitle={t(
          'Solution architect and engineering manager questions, with what a strong answer covers.',
        )}
        icon="note"
        to="interview"
      />
      <ListRow
        title={t('Templates')}
        subtitle={t('Design doc, ADR, 1:1, post-mortem and more, ready to copy.')}
        icon="bookmark"
        to="templates"
      />
    </Section>
  );
}

const CONFIG: LearningConfig = {
  moduleId: 'growth',
  activityType: 'growth_lesson',
  title: 'Career Growth',
  basePath: '/practice/growth',
  paths: GROWTH_PATHS,
  intro: <GrowthIntro />,
  extraRoutes: (
    <>
      <Route path="compass" element={<CompassScreen />} />
      <Route path="glossary" element={<GlossaryScreen />} />
      <Route path="interview/*" element={<InterviewScreen />} />
      <Route path="templates/*" element={<TemplatesScreen />} />
    </>
  ),
};

/** Module root, mounted at `practice/growth/*`. */
export function GrowthModule() {
  return <LearningModule config={CONFIG} />;
}
