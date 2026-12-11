import chapter01 from './chapters/chapter01.js';
import chapter02 from './chapters/chapter02.js';
import chapter03 from './chapters/chapter03.js';

export const chapters = [chapter01, chapter02, chapter03];

export const CHAPTERS_BY_ID = Object.fromEntries(chapters.map((ch) => [ch.id, ch]));
