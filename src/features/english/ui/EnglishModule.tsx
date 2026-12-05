import { Route, Routes } from 'react-router';
import { EnglishHome } from './EnglishHome';
import { GrammarScreen } from './GrammarScreen';
import { PracticeScreen } from './PracticeScreens';
import { QuizScreen } from './QuizScreen';
import { ReadingScreen } from './ReadingScreen';
import { ReviewScreen } from './ReviewScreen';
import { TestScreen } from './TestScreen';
import { UsageScreen } from './UsageScreens';
import { WordsScreen } from './WordsScreen';

/** Module root, mounted at `practice/english/*`. */
export function EnglishModule() {
  return (
    <Routes>
      <Route index element={<EnglishHome />} />
      <Route path="review" element={<ReviewScreen />} />
      <Route path="quiz" element={<QuizScreen />} />
      <Route path="words" element={<WordsScreen />} />
      <Route path="cloze" element={<PracticeScreen mode="cloze" />} />
      <Route path="spelling" element={<PracticeScreen mode="spelling" />} />
      <Route path="listening" element={<PracticeScreen mode="listening" />} />
      <Route path="match" element={<PracticeScreen mode="match" />} />
      <Route path="speed" element={<PracticeScreen mode="speed" />} />
      <Route path="weak" element={<PracticeScreen mode="weak" />} />
      <Route path="grammar/*" element={<GrammarScreen />} />
      <Route path="reading/*" element={<ReadingScreen />} />
      <Route path="synonyms" element={<UsageScreen mode="synonyms" />} />
      <Route path="word-forms" element={<UsageScreen mode="word-forms" />} />
      <Route path="collocations" element={<UsageScreen mode="collocations" />} />
      <Route path="odd-one-out" element={<UsageScreen mode="odd-one-out" />} />
      <Route path="test/*" element={<TestScreen />} />
    </Routes>
  );
}
