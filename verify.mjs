import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const dir = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const require = createRequire(import.meta.url);
const katex = require(path.join(dir, 'vendor', 'katex', 'katex.min.js'));
const {
  fmt,
  questionType,
  questionWeight,
  parseNumericAnswer,
  gradeQuestion,
  gradeQuizQuestion,
  getCalcTopicQuestions,
  buildFinalMockExam,
} = require(path.join(dir, 'app.js'));

const sandbox = { window: { KPDL_LESSONS: [], katex } };
vm.createContext(sandbox);

for (let i = 1; i <= 10; i++) {
  const file = path.join(dir, 'data', `lesson${String(i).padStart(2, '0')}.js`);
  assert.ok(fs.existsSync(file), `Missing ${file}`);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
}
const exFile = path.join(dir, 'data', 'exercises.js');
assert.ok(fs.existsSync(exFile), 'Missing data/exercises.js');
vm.runInContext(fs.readFileSync(exFile, 'utf8'), sandbox, { filename: exFile });

const quizFile = path.join(dir, 'data', 'quizzes.js');
assert.ok(fs.existsSync(quizFile), 'Missing data/quizzes.js');
vm.runInContext(fs.readFileSync(quizFile, 'utf8'), sandbox, { filename: quizFile });

const lessons = sandbox.window.KPDL_LESSONS;
const EX = sandbox.window.KPDL_EXERCISES;
const QUIZZES = sandbox.window.KPDL_QUIZZES;
assert.equal(lessons.length, 10, 'Expected exactly 10 theory lessons');

// Strict LaTeX validator for both inline $...$ and display formulas
let inlineMathCount = 0;
let displayMathCount = 0;
function validateInlineMathAndMarkdown(str, loc) {
  if (typeof str !== 'string') return;
  const cleaned = str.replace(/\\\$/g, '').replace(/`[^`]+`/g, '');
  const dollarMatches = cleaned.match(/\$/g) || [];
  assert.equal(dollarMatches.length % 2, 0, `Unbalanced $ in ${loc}: ${str.slice(0, 100)}`);
  for (const m of cleaned.matchAll(/\$([^\n$]+?)\$/g)) {
    katex.renderToString(m[1], { displayMode: false, throwOnError: true, strict: 'ignore' });
    inlineMathCount++;
  }
  const rendered = fmt(str);
  assert.ok(!rendered.includes('**'), `Stray ** markdown at ${loc}: ${str.slice(0, 80)}`);
  assert.ok(!rendered.includes('katex-error'), `KaTeX render error at ${loc}: ${str.slice(0, 80)}`);
}

const seenLessonIds = new Set();
let totalSections = 0;
let totalExamples = 0;
let totalGifs = 0;
let totalImgs = 0;

for (const lesson of lessons) {
  assert.ok(lesson.id && !seenLessonIds.has(lesson.id), `Duplicate/missing lesson id: ${lesson.id}`);
  seenLessonIds.add(lesson.id);
  assert.equal(lesson.questions, undefined, `Theory lesson ${lesson.id} should not embed old questions`);
  assert.ok(Array.isArray(lesson.sections) && lesson.sections.length >= 2, `Too few sections in ${lesson.id}`);

  validateInlineMathAndMarkdown(lesson.summary, lesson.id);
  if (lesson.objectives) lesson.objectives.forEach((o) => validateInlineMathAndMarkdown(o, `${lesson.id}/obj`));

  let lessonExamples = 0;
  let lessonGifs = 0;
  let lessonImgs = 0;

  for (const sec of lesson.sections) {
    assert.ok(sec.id && sec.title && Array.isArray(sec.blocks) && sec.blocks.length > 0, `Invalid section in ${lesson.id}`);
    totalSections++;
    for (const b of sec.blocks) {
      if (b.type === 'example') lessonExamples++;
      if (b.type === 'figure') {
        const assetPath = path.join(dir, b.src);
        assert.ok(fs.existsSync(assetPath) && fs.statSync(assetPath).size > 200, `Missing/empty figure ${b.src} in ${lesson.id}`);
        if (b.src.endsWith('.gif')) { lessonGifs++; totalGifs++; }
        else { lessonImgs++; totalImgs++; }
        validateInlineMathAndMarkdown(b.title, `${lesson.id}/${sec.id}/fig`);
        validateInlineMathAndMarkdown(b.caption, `${lesson.id}/${sec.id}/fig`);
      }
      if (b.type === 'formula') {
        assert.ok(!b.expr, `Legacy Word-style expr found in ${lesson.id}/${sec.id} — must use LaTeX`);
        const fItems = Array.isArray(b.items) ? b.items : [{ tex: b.tex }];
        assert.ok(fItems.length > 0, `Empty formula in ${lesson.id}/${sec.id}`);
        for (const it of fItems) {
          assert.ok(it.tex && it.tex.length > 0, `Missing tex in ${lesson.id}/${sec.id}`);
          katex.renderToString(it.tex, { displayMode: true, throwOnError: true, strict: 'ignore' });
          displayMathCount++;
          validateInlineMathAndMarkdown(it.label, `${lesson.id}/${sec.id}/formula`);
          validateInlineMathAndMarkdown(it.desc, `${lesson.id}/${sec.id}/formula`);
        }
      }
      for (const k of ['text', 'title', 'note', 'problem', 'result', 'name']) {
        validateInlineMathAndMarkdown(b[k], `${lesson.id}/${sec.id}/${k}`);
      }
      for (const arr of [b.items, b.steps, b.headers]) {
        if (arr && typeof arr[0] === 'string') arr.forEach((x) => validateInlineMathAndMarkdown(x, `${lesson.id}/${sec.id}`));
      }
      if (b.rows) b.rows.forEach((r) => r.forEach((x) => validateInlineMathAndMarkdown(x, `${lesson.id}/${sec.id}`)));
    }
  }
  assert.ok(lessonGifs >= 1, `Expected >=1 animated GIF in ${lesson.id}, got ${lessonGifs}`);
  assert.ok(lessonImgs >= 1, `Expected >=1 illustration image in ${lesson.id}, got ${lessonImgs}`);
  totalExamples += lessonExamples;
}
assert.ok(totalExamples >= 10, `Expected >=10 worked examples across calculation lessons, got ${totalExamples}`);

// Verify final-exam-aligned exercise suite (1,018 Q = 566 single + 166 True/False + 286 numeric; ZERO multi-select!)
assert.equal(EX.questions.length, 1018, 'Expected 1,018 exercises');
const counts = [0, 0, 0];
EX.questions.forEach((q) => {
  const t = questionType(q);
  counts[t]++;
  if (t === 0) assert.equal(q.a.length, 1, `Single-choice #${q.id + 1} must have exactly 1 answer`);
  if (t === 1) assert.equal(q.tf.length, q.o.length, `True/False #${q.id + 1} tf length mismatch`);
});
assert.deepEqual(counts, [566, 166, 286], `Unexpected question type split: ${counts}`);
const guideGroups = Object.keys(EX.manualData).length;
const guideCount = Object.values(EX.manualData).reduce((s, a) => s + a.length, 0);
const scCount = Object.values(EX.selfCheckBook).reduce((s, a) => s + a.length, 0);
assert.equal(guideGroups, 11, 'Expected all 11 final-exam calculation guide groups');
assert.equal(guideCount, 57, 'Expected 57 worked guides');
assert.equal(scCount, 65, 'Expected 65 self-check scenarios');
// Ensure ZERO multi-select left in selfCheckBook
for (const u of Object.values(EX.selfCheckBook).flat()) {
  assert.ok(Array.isArray(u.tf) || u.key.length === 1, `Self-check "${u.title}" must be single-choice or Đúng/Sai`);
}
// Verify all 11 calculation topics have >= 6 numeric questions
assert.equal(EX.finalExamSpec.calcTopics.length, 11, 'Expected 11 calculation topics');
for (const ct of EX.finalExamSpec.calcTopics) {
  assert.ok(getCalcTopicQuestions(EX.questions, ct).length >= 6, `Too few numeric Qs for calc topic ${ct.id}`);
}

// Unit-test grading across all 3 official exam formats + 40q weighted final mock exam
assert.equal(parseNumericAnswer('7,4'), 7.4);
assert.equal(parseNumericAnswer('-0.625'), -0.625);
assert.ok(Number.isNaN(parseNumericAnswer('7/4')));
assert.ok(gradeQuestion(EX.questions[0], EX.questions[0].a), 'Single-choice correct answer should pass');
assert.ok(!gradeQuestion(EX.questions[0], [(EX.questions[0].a[0] + 1) % 4]), 'Single-choice wrong answer should fail');
const qTf = EX.questions.find((q) => questionType(q) === 1);
const qTfRight = Object.fromEntries(qTf.tf.map((v, i) => [i, v]));
const qTfWrong = { ...qTfRight, 0: !qTf.tf[0] };
assert.ok(gradeQuestion(qTf, qTfRight), 'True/False all-correct should pass');
assert.ok(!gradeQuestion(qTf, qTfWrong), 'True/False with 1 flipped statement should fail');
const qNum = EX.questions.find((q) => q.id === 360);
assert.ok(gradeQuestion(qNum, '7,4') && gradeQuestion(qNum, '7.4004'), 'Numeric comma/tolerance should pass');
assert.ok(!gradeQuestion(qNum, '7.45'), 'Numeric outside tolerance should fail');

const finalMock = buildFinalMockExam(EX.questions, EX.finalExamSpec);
assert.equal(finalMock.length, 40, 'Final mock exam must have 40 questions');
assert.equal(finalMock.filter((q) => questionType(q) === 2).length, 15, 'Final mock must have 15 numeric questions');
assert.equal(finalMock.filter((q) => questionType(q) === 0).length, 15, 'Final mock must have 15 single-choice questions');
assert.equal(finalMock.filter((q) => questionType(q) === 1).length, 10, 'Final mock must have 10 True/False questions');
assert.equal(finalMock.reduce((s, q) => s + questionWeight(q), 0), 55, 'Final mock must total 55 points');
const mockTheoryLow = finalMock.filter((q) => questionType(q) !== 2 && [6, 7, 8].includes(q.lesson)).length;
assert.ok(mockTheoryLow <= 3, `DL/NLP/RS theory questions should be fewer (${mockTheoryLow})`);

// Verify 8 classroom quizzes strictly use the 3 official formats (numeric, single, tf — ZERO multi/essay)
assert.equal(QUIZZES.length, 8, 'Expected 8 classroom quizzes');
const quizLessonNums = [...new Set(QUIZZES.map((qz) => qz.lessonNumber))].sort((a, b) => a - b);
assert.deepEqual(quizLessonNums, [2, 3, 4, 5, 6, 7], 'Only lessons 2..7 should have quizzes');
let totalQuizQuestions = 0;
for (const qz of QUIZZES) {
  validateInlineMathAndMarkdown(qz.instructions, qz.id);
  for (const cb of qz.contextBlocks || []) {
    validateInlineMathAndMarkdown(cb.title, qz.id);
    validateInlineMathAndMarkdown(cb.text, qz.id);
  }
  for (const q of qz.questions) {
    totalQuizQuestions++;
    assert.ok(['numeric', 'single', 'tf'].includes(q.type), `Quiz ${qz.id}/q${q.num} must use numeric|single|tf, got ${q.type}`);
    validateInlineMathAndMarkdown(q.prompt, `${qz.id}/q${q.num}`);
    validateInlineMathAndMarkdown(q.explanation, `${qz.id}/q${q.num}`);
    if (q.type === 'numeric') {
      assert.ok(gradeQuizQuestion(q, String(q.answer)), `Exact numeric answer should pass ${qz.id}/q${q.num}`);
      assert.ok(gradeQuizQuestion(q, String(q.answer).replace('.', ',')), `Comma decimal should pass ${qz.id}/q${q.num}`);
      assert.ok(!gradeQuizQuestion(q, String(q.answer + (q.margin || 0) + 1)), `Wrong numeric should fail ${qz.id}/q${q.num}`);
    } else if (q.type === 'single') {
      assert.equal(q.answer.length, 1, `Quiz single ${qz.id}/q${q.num} must have 1 answer`);
      assert.ok(gradeQuizQuestion(q, q.answer), `Correct single option should pass ${qz.id}/q${q.num}`);
      assert.ok(!gradeQuizQuestion(q, []), `Empty option should fail ${qz.id}/q${q.num}`);
    } else if (q.type === 'tf') {
      const rightMap = Object.fromEntries(q.tf.map((v, i) => [i, v]));
      assert.ok(gradeQuizQuestion(q, rightMap), `Correct Đúng/Sai map should pass ${qz.id}/q${q.num}`);
      assert.ok(!gradeQuizQuestion(q, { ...rightMap, 0: !q.tf[0] }), `Flipped Đúng/Sai should fail ${qz.id}/q${q.num}`);
    }
  }
}
assert.equal(totalQuizQuestions, 58, 'Expected 58 total questions across 8 quizzes');

// Verify HTML, CSS, KaTeX font assets
const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (const m of indexHtml.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert.ok(fs.existsSync(path.join(dir, m[1])), `Broken asset ref in index.html: ${m[1]}`);
}
const katexCss = fs.readFileSync(path.join(dir, 'vendor', 'katex', 'katex.min.css'), 'utf8');
for (const m of katexCss.matchAll(/url\((fonts\/[^)]+)\)/g)) {
  assert.ok(fs.existsSync(path.join(dir, 'vendor', 'katex', m[1])), `Missing KaTeX font: ${m[1]}`);
}
assert.ok(fs.readFileSync(path.join(dir, 'styles.css'), 'utf8').includes('color-scheme: dark;'), 'Dark theme required');

// Full UI flow smoke test across Theory + Practice Bank + Session + Guides + Self-Check + Quiz
const listeners = { navT: {}, navP: {}, navQ: {}, root: {} };
const mkEl = (bucket) => ({
  innerHTML: '',
  textContent: '',
  classList: { toggle() {} },
  addEventListener(ev, fn) { bucket[ev] = fn; },
  focus() {},
  setSelectionRange() {},
});
const els = {
  'nav-theory': mkEl(listeners.navT),
  'nav-practice': mkEl(listeners.navP),
  'nav-quiz': mkEl(listeners.navQ),
  'app-root': mkEl(listeners.root),
};
const uiBox = {
  window: { KPDL_LESSONS: lessons, KPDL_EXERCISES: EX, KPDL_QUIZZES: QUIZZES, katex, scrollTo() {}, confirm: () => true },
  document: { getElementById: (id) => els[id] || null },
  localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } },
  setInterval: () => 1,
  clearInterval: () => {},
  Date, Math, Number, String, Array, Map, Object, JSON, RegExp,
};
vm.createContext(uiBox);
vm.runInContext(fs.readFileSync(path.join(dir, 'app.js'), 'utf8'), uiBox, { filename: 'app.js' });

// 1. Theory view renders KaTeX + GIF + SVG
assert.ok(els['app-root'].innerHTML.includes('katex') && els['app-root'].innerHTML.includes('kdd-pipeline.gif') && els['app-root'].innerHTML.includes('bi-pyramid.svg'), 'Lesson 1 must render KaTeX, GIF, and SVG');

// 2. Switch to Practice tab -> default Đề cương & Từng bài view with all 11 calc topics + 6 lesson groups
const clickRoot = (dataset) => listeners.root.click({ target: { closest: () => ({ dataset }) } });
listeners.navP.click();
assert.ok(els['app-root'].innerHTML.includes('Bag-of-Words và TF-IDF') && els['app-root'].innerHTML.includes('Thi thử chuẩn cuối kỳ (40 câu'), 'Syllabus view should show all 11 calc topics and final mock exam');
assert.ok(!els['app-root'].innerHTML.includes('Chọn nhiều'), 'No multi-select label should appear anywhere');

// 3. Switch to Bank subtab & search #361
clickRoot({ action: 'practice-tab', tab: 'bank' });
assert.ok(els['app-root'].innerHTML.includes('1018') && els['app-root'].innerHTML.includes('#1'), 'Practice bank should render 1,018 questions');
listeners.root.input({ target: { id: 'bank-search', value: '#361', selectionStart: 4 } });
assert.ok(els['app-root'].innerHTML.includes('Khớp 1 câu') && els['app-root'].innerHTML.includes('#361'), 'Bank search #361 should match exact question');

// 4. Launch 40q final mock exam (55 pts), submit
clickRoot({ action: 'start-final-mock' });
assert.ok(els['app-root'].innerHTML.includes('Câu 1 / 40') && els['app-root'].innerHTML.includes('0 / 55 điểm'), '40q/55pt final mock exam should render');
clickRoot({ action: 'session-submit' });
assert.ok(els['app-root'].innerHTML.includes('KẾT QUẢ') && els['app-root'].innerHTML.includes('Đúng / Sai (1đ)'), 'Submitted session should show summary with 3 official types');

// 5. Switch to Guides (57 across 11 topics) and Self-Check (65)
clickRoot({ action: 'practice-tab', tab: 'guides' });
assert.ok(els['app-root'].innerHTML.includes('57 Bài mẫu') && els['app-root'].innerHTML.includes('11 chuyên đề'), 'Guides tab should render 57 guides across 11 topics');
clickRoot({ action: 'practice-tab', tab: 'selfcheck' });
assert.ok(els['app-root'].innerHTML.includes('65 Tình huống') && els['app-root'].innerHTML.includes('Từ dữ liệu đến tri thức'), 'Self-check tab should render');

// 6. Switch to Quiz tab -> verify sidebar omits lessons without quizzes, select Quiz 10, answer numeric + Đúng/Sai & submit
listeners.navQ.click();
assert.ok(els['app-root'].innerHTML.includes('Quiz 3: Hiểu dữ liệu') && els['app-root'].innerHTML.includes('Quiz 10: Phân lớp (2)'), 'Quiz tab should list all 8 quizzes');
assert.ok(!els['app-root'].innerHTML.includes('Bài 1 ·') && !els['app-root'].innerHTML.includes('Bài 8 ·') && !els['app-root'].innerHTML.includes('Bài 9 ·') && !els['app-root'].innerHTML.includes('Bài 10 ·'), 'Lessons without quizzes must not appear in Quiz sidebar');
clickRoot({ action: 'select-quiz', id: 'quiz-10' });
assert.ok(els['app-root'].innerHTML.includes('Node N5 (30)') && els['app-root'].innerHTML.includes('Đúng / Sai'), 'Quiz 10 should render decision-tree SVG and Đúng/Sai questions');
listeners.root.input({ target: { dataset: { quizInput: '0' }, value: '0.6292' } });
clickRoot({ action: 'quiz-pick-tf', q: '6', orig: '0', val: '0' });
clickRoot({ action: 'quiz-submit' });
assert.ok(els['app-root'].innerHTML.includes('KẾT QUẢ · QUIZ 10') && els['app-root'].innerHTML.includes('2.2 / 10 điểm'), 'Quiz 10 submit should grade Q1 (1pt) + Q7 Đúng/Sai (1.2pt) = 2.2/10');

console.log(`PASS: 10 lessons + 1,018 exercises (566 single, 166 Đúng/Sai, 286 numeric, 0 multi-select) + 11 calc guides (57 worked examples) + 65 scenarios + 8 quizzes (58 Qs) verified.`);
