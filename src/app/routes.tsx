import type { RouteObject } from 'react-router';
import { ShellScreen } from '@/components/ShellScreen';
import { DashboardScreen } from '@/features/dashboard/ui/DashboardScreen';
import { PracticeScreen } from '@/features/practice/ui/PracticeScreen';
import { ProgressScreen } from '@/features/progress/ui/ProgressScreen';
import { WisdomScreen } from '@/features/wisdom/ui/WisdomScreen';
import { SettingsScreen } from '@/features/settings/ui/SettingsScreen';
import { SkillDetailScreen } from '@/features/skills/ui/SkillDetailScreen';
import { SkillsScreen } from '@/features/skills/ui/SkillsScreen';
import { SessionScreen } from '@/features/training/ui/SessionScreen';
import { t } from '@/i18n/core';
import { TabLayout } from './TabLayout';

/** A component (not a constant element) so the title is translated at render time. */
function NotFoundScreen() {
  return <ShellScreen title={t('Not found')} milestone="n/a" />;
}

/**
 * Route table. Module routes will be added as lazy chunks (all precached by the service
 * worker, so lazy never means online-only).
 */
export const routes: RouteObject[] = [
  {
    element: <TabLayout />,
    children: [
      { index: true, element: <DashboardScreen /> },
      { path: 'skills', element: <SkillsScreen /> },
      { path: 'skills/:id', element: <SkillDetailScreen /> },
      { path: 'wisdom', element: <WisdomScreen /> },
      { path: 'practice', element: <PracticeScreen /> },
      { path: 'practice/session', element: <SessionScreen /> },
      {
        path: 'practice/english/*',
        lazy: async () => {
          const { EnglishModule } = await import('@/features/english/ui/EnglishModule');
          return { Component: EnglishModule };
        },
      },
      {
        path: 'practice/java/*',
        lazy: async () => {
          const { JavaModule } = await import('@/features/java/ui/JavaModule');
          return { Component: JavaModule };
        },
      },
      {
        path: 'practice/tools/*',
        lazy: async () => {
          const { ToolsModule } = await import('@/features/tools/ui/ToolsModule');
          return { Component: ToolsModule };
        },
      },
      {
        path: 'practice/growth/*',
        lazy: async () => {
          const { GrowthModule } = await import('@/features/growth/ui/GrowthModule');
          return { Component: GrowthModule };
        },
      },
      {
        path: 'practice/caro/*',
        lazy: async () => {
          const { CaroModule } = await import('@/features/caro/ui/CaroModule');
          return { Component: CaroModule };
        },
      },
      {
        path: 'practice/chess/*',
        lazy: async () => {
          const { ChessModule } = await import('@/features/chess/ui/ChessModule');
          return { Component: ChessModule };
        },
      },
      {
        path: 'practice/go/*',
        lazy: async () => {
          const { GoModule } = await import('@/features/go/ui/GoModule');
          return { Component: GoModule };
        },
      },
      {
        path: 'practice/rubik/*',
        lazy: async () => {
          const { RubikModule } = await import('@/features/rubik/ui/RubikModule');
          return { Component: RubikModule };
        },
      },
      { path: 'progress', element: <ProgressScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      {
        // Developer-only design-system gallery; not linked from the UI.
        path: 'dev/components',
        lazy: async () => {
          const { ComponentGallery } = await import('./dev/ComponentGallery');
          return { Component: ComponentGallery };
        },
      },
      { path: '*', element: <NotFoundScreen /> },
    ],
  },
];
