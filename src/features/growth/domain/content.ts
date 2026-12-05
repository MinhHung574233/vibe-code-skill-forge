import type { Path } from '@/features/learning/domain/learning';
import { CORE_PATHS } from './corePaths';
import { EM_PATHS } from './emPaths';
import { SA_PATHS } from './saPaths';

/** Every Career Growth path: solution architecture, engineering management, core skills. */
export const GROWTH_PATHS: readonly Path[] = [...SA_PATHS, ...EM_PATHS, ...CORE_PATHS];
