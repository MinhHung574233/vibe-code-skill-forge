import { caro } from './caro';
import { caroHandbook } from './caroHandbook';
import { chess } from './chess';
import { common } from './common';
import { english } from './english';
import { englishGloss } from './englishGloss';
import { growthUI } from './growthUI';
import { growthSA } from './growthSA';
import { growthMgmt } from './growthMgmt';
import { growthCore } from './growthCore';
import { growthInterview } from './growthInterview';
import { growthKB } from './growthKB';
import { growthCompass } from './growthCompass';
import { englishWordsA } from './englishWordsA';
import { englishWordsB } from './englishWordsB';
import { englishWordsC } from './englishWordsC';
import { englishWordsD } from './englishWordsD';
import { englishGrammar } from './englishGrammar';
import { englishReading } from './englishReading';
import { englishUsage } from './englishUsage';
import { englishExercise } from './englishExercise';
import { go } from './go';
import { java } from './java';
import { rubik } from './rubik';
import { rubikLearn } from './rubikLearn';
import { rubikTrain } from './rubikTrain';
import { shell } from './shell';
import { tools } from './tools';
import { training } from './training';

/** All Vietnamese strings. Key = the exact English source string used in the code. */
export const VI: Readonly<Record<string, string>> = {
  ...common,
  ...shell,
  ...training,
  ...rubik,
  ...rubikLearn,
  ...rubikTrain,
  ...english,
  ...englishGloss,
  ...growthUI,
  ...growthSA,
  ...growthMgmt,
  ...growthCore,
  ...growthInterview,
  ...growthKB,
  ...growthCompass,
  ...englishWordsA,
  ...englishWordsB,
  ...englishWordsC,
  ...englishWordsD,
  ...englishGrammar,
  ...englishReading,
  ...englishUsage,
  ...englishExercise,
  ...java,
  ...tools,
  ...caro,
  ...caroHandbook,
  ...chess,
  ...go,
};
