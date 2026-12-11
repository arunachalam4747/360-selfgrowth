import { DISCIPLINE_CHAPTERS_META } from '../chaptersMeta.js';
import chapter01 from './chapter01.js';
import chapter02 from './chapter02.js';
import chapter03 from './chapter03.js';
import chapter04 from './chapter04.js';
import chapter05 from './chapter05.js';
import chapter06 from './chapter06.js';
import chapter07 from './chapter07.js';
import chapter08 from './chapter08.js';
import chapter09 from './chapter09.js';
import chapter10 from './chapter10.js';
import chapter11 from './chapter11.js';
import chapter12 from './chapter12.js';
import chapter13 from './chapter13.js';
import chapter14 from './chapter14.js';
import chapter15 from './chapter15.js';
import chapter16 from './chapter16.js';
import chapter17 from './chapter17.js';
import chapter18 from './chapter18.js';
import chapter19 from './chapter19.js';
import chapter20 from './chapter20.js';
import chapter21 from './chapter21.js';
import chapter22 from './chapter22.js';
import chapter23 from './chapter23.js';
import chapter24 from './chapter24.js';
import chapter25 from './chapter25.js';

export const DISCIPLINE_CHAPTERS = [
  chapter01,
  chapter02,
  chapter03,
  chapter04,
  chapter05,
  chapter06,
  chapter07,
  chapter08,
  chapter09,
  chapter10,
  chapter11,
  chapter12,
  chapter13,
  chapter14,
  chapter15,
  chapter16,
  chapter17,
  chapter18,
  chapter19,
  chapter20,
  chapter21,
  chapter22,
  chapter23,
  chapter24,
  chapter25,
];

export const DISCIPLINE_CHAPTERS_LIST = DISCIPLINE_CHAPTERS;

export const DISCIPLINE_CHAPTERS_BY_ID = Object.fromEntries(
  DISCIPLINE_CHAPTERS.map((ch) => [ch.id, ch])
);

export function getDisciplineChapterById(chapterId) {
  return DISCIPLINE_CHAPTERS_BY_ID[chapterId] || null;
}

export function getDisciplineAdjacentChapters(chapterId) {
  const idx = DISCIPLINE_CHAPTERS_META.findIndex((c) => c.id === chapterId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? DISCIPLINE_CHAPTERS[idx - 1] : null,
    next: idx < DISCIPLINE_CHAPTERS.length - 1 ? DISCIPLINE_CHAPTERS[idx + 1] : null,
  };
}
