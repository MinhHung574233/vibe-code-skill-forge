import { Route, Routes } from 'react-router';
import { LabScreen } from '../lab/LabScreen';
import { ChapterScreen } from '../learn/ChapterScreen';
import { CourseScreen } from '../learn/CourseScreen';
import { TrainRoutes } from '../train/TrainRoutes';
import { AlgorithmsScreen } from './AlgorithmsScreen';
import { RubikHome } from './RubikHome';
import { SolveHistory } from './SolveHistory';

/** Module root, mounted at `practice/rubik/*`. */
export function RubikModule() {
  return (
    <Routes>
      <Route index element={<RubikHome />} />
      <Route path="solves" element={<SolveHistory />} />
      <Route path="algorithms" element={<AlgorithmsScreen />} />
      <Route path="learn" element={<CourseScreen />} />
      <Route path="learn/:chapterId" element={<ChapterScreen />} />
      <Route path="lab" element={<LabScreen />} />
      <Route path="train/*" element={<TrainRoutes />} />
    </Routes>
  );
}
