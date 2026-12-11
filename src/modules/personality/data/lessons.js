import { publishedChapters } from './catalog.js';
import first from './chapter01.js';
import second from './chapter02.js';
import third from './chapter03.js';
import fourth from './chapter04.js';
import fifth from './chapter05.js';
import sixth from './chapter06.js';
import seventh from './chapter07.js';
import eighth from './chapter08.js';
import ninth from './chapter09.js';
import tenth from './chapter10.js';
import eleventh from './chapter11.js';
import twelfth from './chapter12.js';
import thirteenth from './chapter13.js';
import fourteenth from './chapter14.js';
import fifteenth from './chapter15.js';
import sixteenth from './chapter16.js';
import seventeenth from './chapter17.js';
import eighteenth from './chapter18.js';
import nineteenth from './chapter19.js';
import twentieth from './chapter20.js';
import twentyFirst from './chapter21.js';
import twentySecond from './chapter22.js';
import twentyThird from './chapter23.js';
import twentyFourth from './chapter24.js';
import twentyFifth from './chapter25.js';
import twentySixth from './chapter26.js';
import twentySeventh from './chapter27.js';
import twentyEighth from './chapter28.js';
import twentyNinth from './chapter29.js';
import thirtieth from './chapter30.js';
import thirtyFirst from './chapter31.js';
import thirtySecond from './chapter32.js';
import thirtyThird from './chapter33.js';
import chapter34 from './chapter34.js';
import chapter35 from './chapter35.js';
import chapter36 from './chapter36.js';
import chapter37 from './chapter37.js';
import chapter38 from './chapter38.js';
import chapter39 from './chapter39.js';
import chapter40 from './chapter40.js';
import chapter41 from './chapter41.js';
import chapter42 from './chapter42.js';
import chapter43 from './chapter43.js';
import chapter44 from './chapter44.js';
import chapter45 from './chapter45.js';
import chapter46 from './chapter46.js';
import chapter47 from './chapter47.js';
import chapter48 from './chapter48.js';
import chapter49 from './chapter49.js';
import chapter50 from './chapter50.js';
import { batchBImages } from './batchBImages.js';

export const cover = {
  file: 'personality/cover-3d',
  alt: { en: 'Three students study a model bridge together in a library at dusk', te: 'సాయంత్రం గ్రంథాలయంలో వంతెన నమూనాను కలిసి పరిశీలిస్తున్న ముగ్గురు విద్యార్థులు' },
};

const content = [
  {
    ...first,
    image: {
      file: 'personality/chapter-01-3d',
      alt: { en: 'Two students compare early and improved wooden models in a workshop', te: 'శిక్షణ గదిలో మొదటి చెక్క నమూనాను మెరుగుపరిచిన నమూనాతో పోలుస్తున్న ఇద్దరు విద్యార్థులు' },
    },
  },
  {
    ...second,
    image: {
      file: 'personality/chapter-02-3d',
      alt: { en: 'A student pauses to reflect before writing in her notebook by a window', te: 'కిటికీ పక్కన పుస్తకంలో రాసే ముందు కాసేపు ఆలోచిస్తున్న విద్యార్థిని' },
    },
  },
];

const illustratedLessons = [third, fourth, fifth, sixth].map((lesson, index) => ({
  ...lesson,
  ...batchBImages(publishedChapters[index + content.length].number),
}));

const publishedContent = [
  ...content,
  ...illustratedLessons,
  seventh,
  eighth,
  ninth,
  tenth,
  eleventh,
  twelfth,
  thirteenth,
  fourteenth,
  fifteenth,
  sixteenth,
  seventeenth,
  eighteenth,
  nineteenth,
  twentieth,
  twentyFirst,
  twentySecond,
  twentyThird,
  twentyFourth,
  twentyFifth,
  twentySixth,
  twentySeventh,
  twentyEighth,
  twentyNinth,
  thirtieth,
  thirtyFirst,
  thirtySecond,
  thirtyThird,
  chapter34,
  chapter35,
  chapter36,
  chapter37,
  chapter38,
  chapter39,
  chapter40,
  chapter41,
  chapter42,
  chapter43,
  chapter44,
  chapter45,
  chapter46,
  chapter47,
  chapter48,
  chapter49,
  chapter50,
];

export const lessons = publishedChapters.map((chapter, index) => ({
  ...chapter,
  ...publishedContent[index],
}));
