import { useState } from 'react';
import { Link } from 'react-router';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { toLocalDate } from '@/core/time/localDate';
import { t } from '@/i18n/core';
import { AlgorithmPlayer } from '../lab/AlgorithmPlayer';
import { MoveText } from '../lab/MoveText';
import { caseOfTheDay } from './cases';
import { ALGORITHMS_PATH, TRAIN_PATH } from './paths';
import { CasePicture, DrillHeading } from './parts';

/** One last-layer case per day, the same on every device. No timer, no score. */
export function CaseOfTheDayScreen() {
  const [today] = useState(() => toLocalDate(Date.now()));
  const [theCase] = useState(() => caseOfTheDay(today));
  const { alg } = theCase;

  return (
    <Screen title={t('Case of the day')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      <p className="px-1 type-subhead text-muted">
        {t(
          'One last-layer case a day. Make it on your cube, solve it a few times, and you are done.',
        )}
      </p>

      <Card className="mt-4">
        <DrillHeading>{today}</DrillHeading>
        <h2 className="mt-1 type-title-2">{t(alg.name)}</h2>
        <CasePicture diagram={theCase.diagram} />
        <p className="type-subhead text-muted">{t(alg.recognise)}</p>
      </Card>

      <Card className="mt-3">
        <h2 className="type-headline">{t('On your cube')}</h2>
        <ol className="mt-2 list-decimal space-y-3 pl-5 type-subhead">
          <li>{t('Start with a solved cube: yellow on top, green in front.')}</li>
          <li>
            {t('Do these moves to make the case:')}
            <div className="mt-2">
              <MoveText moves={theCase.setup} label={t('Setup moves')} />
            </div>
          </li>
          <li>
            {t('Solve it with the algorithm:')}
            <div className="mt-2">
              <MoveText moves={theCase.solution} label={t('Solution moves')} />
            </div>
          </li>
        </ol>
      </Card>

      <Card className="mt-3">
        <h2 className="type-headline">{t('Watch it')}</h2>
        <div className="mt-2">
          <AlgorithmPlayer setup={theCase.setup} algorithm={theCase.solution} title={t(alg.name)} />
        </div>
      </Card>

      <Link
        to={ALGORITHMS_PATH}
        className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-accent-soft px-4 type-headline text-accent"
      >
        {t('Open the algorithm list')}
      </Link>
    </Screen>
  );
}
