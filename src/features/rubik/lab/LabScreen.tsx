import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { CubeLab } from './CubeLab';

/** The free-play cube lab as its own screen, at `practice/rubik/lab`. */
export function LabScreen() {
  return (
    <Screen title={t('Cube lab')} back={{ to: '/practice/rubik/learn', label: t('Learn') }}>
      <p className="px-1 type-body text-muted">
        {t('Turn the cube with the buttons, undo mistakes, and set up any position you like.')}
      </p>
      <CubeLab className="mt-3" />
    </Screen>
  );
}
