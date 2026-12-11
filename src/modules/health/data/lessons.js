import { publishedChapters } from './catalog.js';
import ch01 from './chapter01.js';
import ch02 from './chapter02.js';
import ch03 from './chapter03.js';
import ch04 from './chapter04.js';
import ch05 from './chapter05.js';
import ch06 from './chapter06.js';
import ch07 from './chapter07.js';
import ch08 from './chapter08.js';
import ch09 from './chapter09.js';
import ch10 from './chapter10.js';
import ch11 from './chapter11.js';
import ch12 from './chapter12.js';
import ch13 from './chapter13.js';
import ch14 from './chapter14.js';
import ch15 from './chapter15.js';
import ch16 from './chapter16.js';
import ch17 from './chapter17.js';
import ch18 from './chapter18.js';
import ch19 from './chapter19.js';
import ch20 from './chapter20.js';
import ch21 from './chapter21.js';
import ch22 from './chapter22.js';
import ch23 from './chapter23.js';
import ch24 from './chapter24.js';
import ch25 from './chapter25.js';
import ch26 from './chapter26.js';
import ch27 from './chapter27.js';
import ch28 from './chapter28.js';
import ch29 from './chapter29.js';
import ch30 from './chapter30.js';

const contents = [
  ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10,
  ch11, ch12, ch13, ch14, ch15, ch16, ch17, ch18, ch19, ch20,
  ch21, ch22, ch23, ch24, ch25, ch26, ch27, ch28, ch29, ch30,
];

export const lessons = contents.map((content, index) => ({
  ...publishedChapters[index],
  ...content,
}));
