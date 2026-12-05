import { Route, Routes } from 'react-router';
import { CaseOfTheDayScreen } from './CaseOfTheDayScreen';
import { CrossTrainerScreen } from './CrossTrainerScreen';
import { LastLayerScreen } from './LastLayerScreen';
import { RecallScreen } from './RecallScreen';
import { RecogniseScreen } from './RecogniseScreen';
import { RoadmapScreen } from './RoadmapScreen';
import { TrainHubScreen } from './TrainHubScreen';

/**
 * Every drill and the roadmap, as routes relative to where this is mounted. Mount it once in
 * the Rubik module with `<Route path="train/*" element={<TrainRoutes />} />`; it serves
 * `train`, `train/recognise`, `train/recall`, `train/last-layer`, `train/cross`, `train/today`
 * and `train/roadmap`. (The `ROADMAP_PATH` and `DRILL_PATHS` in `paths.ts` match these.)
 */
export function TrainRoutes() {
  return (
    <Routes>
      <Route index element={<TrainHubScreen />} />
      <Route path="roadmap" element={<RoadmapScreen />} />
      <Route path="recognise" element={<RecogniseScreen />} />
      <Route path="recall" element={<RecallScreen />} />
      <Route path="last-layer" element={<LastLayerScreen />} />
      <Route path="cross" element={<CrossTrainerScreen />} />
      <Route path="today" element={<CaseOfTheDayScreen />} />
    </Routes>
  );
}
