import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { RUBIK_BASE, DRILL_PATHS, ROADMAP_PATH } from './paths';

/** The list of drills and the roadmap, one tap each. */
export function TrainHubScreen() {
  return (
    <Screen title={t('Drills')} back={{ to: RUBIK_BASE, label: t('Rubik') }}>
      <p className="px-1 type-subhead text-muted">
        {t(
          'Short drills for your own cube. None of them needs a start or stop button: your practice time is counted for you.',
        )}
      </p>
      <Section>
        <ListRow
          title={t('Road to fast solving')}
          subtitle={t('Where you are, what comes next, and a daily routine')}
          icon="target"
          to={ROADMAP_PATH}
        />
      </Section>
      <Section title={t('Algorithm drills')}>
        <ListRow
          title={t('Recognition quiz')}
          subtitle={t('Look at a last-layer picture and name the algorithm')}
          icon="search"
          to={DRILL_PATHS.recognise}
        />
        <ListRow
          title={t('Recall flashcards')}
          subtitle={t('Remember the moves; cases you know come back less often')}
          icon="refresh"
          to={DRILL_PATHS.recall}
        />
        <ListRow
          title={t('Last-layer trainer')}
          subtitle={t('Make a case on your cube and solve it')}
          icon="cube"
          to={DRILL_PATHS['last-layer']}
        />
        <ListRow
          title={t('Case of the day')}
          subtitle={t('One case, the same for everyone today')}
          icon="star"
          to={DRILL_PATHS.today}
        />
      </Section>
      <Section title={t('Cross')}>
        <ListRow
          title={t('Cross trainer')}
          subtitle={t('Plan the cross, then compare with the shortest solution')}
          icon="grid"
          to={DRILL_PATHS.cross}
        />
      </Section>
    </Screen>
  );
}
