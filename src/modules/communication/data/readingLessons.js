import { publishedReadingChapters } from './readingCatalog.js';
import { communicationImage } from './images.js';
import first from './chapters/reading-01.js';
import second from './chapters/reading-02.js';
import third from './chapters/reading-03.js';
import fourth from './chapters/reading-04.js';
import fifth from './chapters/reading-05.js';
import sixth from './chapters/reading-06.js';
import seventh from './chapters/reading-07.js';
import eighth from './chapters/reading-08.js';
import ninth from './chapters/reading-09.js';
import tenth from './chapters/reading-10.js';
import eleventh from './chapters/reading-11.js';
import twelfth from './chapters/reading-12.js';
import thirteenth from './chapters/reading-13.js';
import fourteenth from './chapters/reading-14.js';
import fifteenth from './chapters/reading-15.js';
import sixteenth from './chapters/reading-16.js';
import seventeenth from './chapters/reading-17.js';
import eighteenth from './chapters/reading-18.js';
import nineteenth from './chapters/reading-19.js';
import twentieth from './chapters/reading-20.js';
import twentyFirst from './chapters/reading-21.js';
import twentySecond from './chapters/reading-22.js';
import twentyThird from './chapters/reading-23.js';
import twentyFourth from './chapters/reading-24.js';
import twentyFifth from './chapters/reading-25.js';
import twentySixth from './chapters/reading-26.js';
import twentySeventh from './chapters/reading-27.js';
import twentyEighth from './chapters/reading-28.js';
import twentyNinth from './chapters/reading-29.js';
import thirtieth from './chapters/reading-30.js';
import thirtyFirst from './chapters/reading-31.js';
import thirtySecond from './chapters/reading-32.js';
import thirtyThird from './chapters/reading-33.js';
import thirtyFourth from './chapters/reading-34.js';
import thirtyFifth from './chapters/reading-35.js';
import thirtySixth from './chapters/reading-36.js';
import thirtySeventh from './chapters/reading-37.js';
import thirtyEighth from './chapters/reading-38.js';
import thirtyNinth from './chapters/reading-39.js';
import fortieth from './chapters/reading-40.js';

const copy = [
  first, second, third, fourth, fifth, sixth, seventh, eighth,
  ninth, tenth, eleventh, twelfth, thirteenth, fourteenth, fifteenth, sixteenth,
  seventeenth, eighteenth, nineteenth, twentieth, twentyFirst, twentySecond, twentyThird, twentyFourth,
  twentyFifth, twentySixth, twentySeventh, twentyEighth, twentyNinth, thirtieth, thirtyFirst, thirtySecond,
  thirtyThird, thirtyFourth, thirtyFifth, thirtySixth, thirtySeventh, thirtyEighth, thirtyNinth, fortieth,
];

export const readingLessons = publishedReadingChapters.map((chapter, index) => {
  const source = { number: index + 1 };
  return {
    ...chapter,
    readingTimeMin: 14,
    ...copy[index],
    photos: index < 2
      ? {
          hero: communicationImage(source),
          concept: communicationImage(source, 'conversation-1'),
          stories: [communicationImage(source, 'story-1'), communicationImage(source, 'story-2')],
          practice: communicationImage(source, 'exercise'),
        }
      : undefined,
  };
});

export const readingLessonsById = Object.assign(Object.create(null), Object.fromEntries(
  readingLessons.map(chapter => [chapter.id, chapter]),
));
