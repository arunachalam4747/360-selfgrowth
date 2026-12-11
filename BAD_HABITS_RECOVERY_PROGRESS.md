# Bad Habits Recovery · Progress

Updated: 2026-12-09

## Scope (Updated per Requirement)

- Replaced the canceled 40-chapter draft curriculum with **ONLY the three core chapters** preserved under original lesson IDs and Telugu titles:
  1. `bh-1` (`01`) — **Identifying Bad Habit Triggers** / **చెడు అలవాటుకు కారణమయ్యే ట్రిగ్గర్‌ను గుర్తించడం**
  2. `bh-2` (`02`) — **Replacing Habits Instead of Removing Them** / **అలవాటును తీసేయడం కాదు — మార్చడం**
  3. `bh-3` (`03`) — **Restarting Without Guilt** / **అపరాధ భావం లేకుండా తిరిగి ప్రారంభించడం**
- Archived earlier 5 draft files safely to `src/modules/bad-habits/data/archive/` (not imported into production bundle).

## Implemented Features & Structure

- **Expanded Book-Style Bilingual Content (`chapter01.js`, `chapter02.js`, `chapter03.js`):**
  - Modeled on Mind Mastery Chapters 01–02 benchmark: detailed introductions, learning objectives, definitions, deep explanations, evidence-informed scientific explanations, daily-life importance, causes & real effects, interactive concept diagrams, 10 everyday worked examples, 2 original educational stories per chapter, misconceptions vs realities, common mistakes & practical solutions, step-by-step guidance, 5 safe practical exercises, daily-life applications, reflection questions, professional support guidance, 5 realistic affirmations, takeaways, detailed summaries, and verified NIDA/NIMH/WHO/MedlinePlus/NHS links.
  - Pure bilingual separation verified via `src/modules/bad-habits/utils/validateBadHabitsContent.mjs` (`bh-1`: 5558 EN / 3979 TE; `bh-2`: 5277 EN / 3713 TE; `bh-3`: 5288 EN / 3973 TE).
- **Mind Mastery Reader & UI Reuse (`BadHabitsHome.jsx`, `BadHabitsReader.jsx`, `BadHabitsModule.jsx`, `useBadHabitsProgress.js`, `badHabits.css`):**
  - 3 chapter cards on module homepage, 3-column Mind Mastery book layout on chapter pages (left 3-chapter navigation, center prose & AudioReader/ConceptDiagram/ExerciseCards, right ReadingProgress/BookmarkButton/TableOfContents/PersonalNotes), Previous/Complete/Next/Return navigation, dark & light themes, responsive mobile drawers.
  - Connected to `GrowthContext.jsx` (`sg360_bad_habits_v1` + backward-compatible migration from legacy `sg360_growth_v1` `bh-1..bh-3`).
  - No quizzes, no 90-day plan, no daily challenges, no extra learning levels, no unnecessary interactive tools, no new images.

## Exact Next Task

Wait for user review and approval before starting Career and Skill Development.
