# SpeakUp — Hindi to Professional English

An original, responsive, offline-friendly static learning app for Hindi-speaking learners (A1 foundations to B1/B2-oriented professional practice). No installation and no paid API required.

## Run

Open `index.html` directly, or serve from the repository root:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Chrome/Edge are recommended for speech recognition; microphone permission and internet may be required. Speech synthesis depends on installed browser/system voices. Hindi phonetic spelling is a learning aid, not an exact pronunciation transcription.

## Curriculum

12 weeks: foundations, sentence formation, 12 tenses, modal verbs (can/could/should/would/may/might/must/shall and perfect modals), prepositions, conjunctions, natural spoken expressions, passive voice, reported speech, conditionals, professional English and MERN interviews. Each grammar lesson has Hindi definition, usage, pattern, natural examples with Hindi pronunciation, a common mistake and two quiz questions. Stories include English text, Hindi per-line meaning, text-to-speech and comprehension. Vocabulary includes searchable Hindi explanations, English examples, Hindi pronunciation guides and review/flashcard tools. Conversations are scripted practice with a model answer; they are not an AI tutor.

## Learning

Recommended routine: 30 min grammar, 20 min vocabulary, 20 min stories, 30 min speaking/listening, 20 min interview/quiz. Progress, XP, review list, preferences, streak and estimated active study time are stored locally in your browser. An exact-match exercise cannot recognize all valid alternative translations; compare with the model answer. Speech-to-text compares recognized words, not pronunciation quality. Model interview answers must be adapted to your actual experience and education status. The course covers the main foundational and intermediate/advanced English topics but is not an exhaustive dictionary or guarantee of CEFR certification or fluency.

## Files
- `index.html` — app shell
- `styles.css` — responsive UI and themes
- `curriculum.js` — grammar content
- `practice-data.js` — vocabulary, stories, conversations, interviews
- `app.js` — routing, practice, browser voice, progress

## Verify content

```bash
node --test tests/content.test.cjs
```

Current content: 106 lessons, 269 word/phrase/verb-form cards, 12 stories, 15 role-play conversations, 20 interview questions and generated practice quizzes.

## Reading Library

Six original graded mini-books (A1–B1) with 24 connected chapters, 72 bilingual passages, 72 glossary entries and 48 comprehension questions. Includes a searchable library, level/genre filters, Hindi on/off, text size, browser read-aloud, chapter resume and completed chapter progress. Complete both questions to earn 10 XP once per chapter. The books are original short readers for language practice, not published full-length novels.
