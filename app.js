(function () {
  const LETTERS = ['A', 'B', 'C', 'D'];
  const STMT_LETTERS = 'abcdefghijk'.split('');
  const Q_TYPES = ['Trắc nghiệm (1 đáp án)', 'Đúng / Sai', 'Điền số'];
  const STORAGE_PRACTICE_LOG = 'kpdl_practice_log_v1';
  const STORAGE_SELFCHECK = 'kpdl_selfcheck_v1';
  const STORAGE_QUIZ_SCORES = 'kpdl_quiz_scores_v1';
  const BANK_PAGE_SIZE = 20;

  function getKatex() {
    if (typeof window !== 'undefined' && window.katex) return window.katex;
    if (typeof require === 'function') {
      try { return require('./vendor/katex/katex.min.js'); } catch (_) { return null; }
    }
    return null;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(tex, displayMode) {
    const katex = getKatex();
    if (!katex) return '<code>' + esc(tex) + '</code>';
    return katex.renderToString(String(tex || ''), {
      displayMode: !!displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
  }

  function fmt(str) {
    const tokens = [];
    const hold = (html) => '\u0000TOK' + (tokens.push(html) - 1) + '\u0000';
    let s = String(str == null ? '' : str).replace(/\\\$/g, () => hold('$'));
    s = s.replace(/`([^`]+)`/g, (_, code) => hold('<code>' + esc(code) + '</code>'));
    s = s.replace(/\$([^\n$]+?)\$/g, (_, tex) => hold(renderMath(tex, false)));
    s = esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s([{"'“])\*([^\s*](?:[^*]*?[^\s*])?)\*(?=$|[\s)\]}"'”,.;:!?])/g, '$1<em>$2</em>')
      .replace(/\n/g, '<br>');
    return s.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  }

  function shuffle(arr, rng) {
    const rand = rng || Math.random;
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function questionType(q) {
    if (!q.o || q.o.length === 0) return 2;
    if (Array.isArray(q.tf)) return 1;
    return 0;
  }

  function questionWeight(q) {
    return questionType(q) === 2 ? 2 : 1;
  }

  function parseNumericAnswer(raw) {
    const t = String(raw == null ? '' : raw).trim();
    if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(t)) return NaN;
    return Number(t.replace(',', '.'));
  }

  function gradeQuestion(q, ans) {
    const t = questionType(q);
    if (t === 2) {
      const v = parseNumericAnswer(ans);
      return Number.isFinite(v) && Math.abs(v - Number(q.a)) <= 0.000500000001;
    }
    if (t === 1) {
      return !!(ans && typeof ans === 'object' && q.tf.every((truth, idx) => ans[idx] === truth));
    }
    const picked = Array.isArray(ans) ? ans : [];
    return picked.length === q.a.length && q.a.every((i) => picked.includes(i));
  }

  function formatNumVi(val) {
    return Number(Number(val).toFixed(3)).toLocaleString('vi-VN', {
      maximumFractionDigits: 3,
      useGrouping: false,
    });
  }

  function getCalcTopicQuestions(questions, ct) {
    const re = ct.kw ? new RegExp(ct.kw, 'i') : null;
    return questions.filter(
      (q) =>
        questionType(q) === 2 &&
        ct.topicIds.includes(q.t) &&
        (!re || re.test(q.q + ' ' + (q.formula || '')))
    );
  }

  // Final exam 40-question simulation (55 pts):
  // Part I: 15 numeric questions covering ALL 11 calculation topics
  // Part II: 15 single-choice + 10 True/False (fewer from DL/NLP/Recommendation)
  function buildFinalMockExam(questions, finalExamSpec, rng) {
    const pickedNum = [];
    const usedIds = new Set();
    const calcTopics = (finalExamSpec && finalExamSpec.calcTopics) || [];

    // 1 question from each of the 11 calculation topics first
    calcTopics.forEach((ct) => {
      const pool = shuffle(getCalcTopicQuestions(questions, ct), rng).filter((q) => !usedIds.has(q.id));
      if (pool.length) {
        pickedNum.push(pool[0]);
        usedIds.add(pool[0].id);
      }
    });
    // Top up to 15 numeric questions
    const extraNums = shuffle(questions.filter((q) => questionType(q) === 2 && !usedIds.has(q.id)), rng);
    while (pickedNum.length < 15 && extraNums.length) {
      const q = extraNums.shift();
      pickedNum.push(q);
      usedIds.add(q.id);
    }

    const isLowWeight = (q) => q.lesson === 6 || q.lesson === 7 || q.lesson === 8;
    const takeWeighted = (typeCode, totalCount, maxLow) => {
      const lowPool = shuffle(questions.filter((q) => questionType(q) === typeCode && isLowWeight(q) && !usedIds.has(q.id)), rng);
      const corePool = shuffle(questions.filter((q) => questionType(q) === typeCode && !isLowWeight(q) && !usedIds.has(q.id)), rng);
      const out = [];
      // Ensure Kiến thức chung (lesson 0) is represented
      const genIdx = corePool.findIndex((q) => q.lesson === 0);
      if (genIdx >= 0) {
        const g = corePool.splice(genIdx, 1)[0];
        out.push(g);
        usedIds.add(g.id);
      }
      const lowTake = lowPool.slice(0, maxLow);
      lowTake.forEach((q) => { out.push(q); usedIds.add(q.id); });
      for (const q of corePool) {
        if (out.length >= totalCount) break;
        out.push(q);
        usedIds.add(q.id);
      }
      return shuffle(out, rng);
    };

    const pickedSingle = takeWeighted(0, 15, 2);
    const pickedTf = takeWeighted(1, 10, 1);
    return pickedNum.concat(pickedSingle, pickedTf);
  }

  function gradeQuizQuestion(q, ans) {
    if (q.type === 'tf') {
      return !!(ans && typeof ans === 'object' && q.tf.every((truth, idx) => ans[idx] === truth));
    }
    if (q.type === 'numeric') {
      const v = parseNumericAnswer(ans);
      const tol = Math.max(Number(q.margin || 0), 1e-9) + 1e-9;
      return Number.isFinite(v) && Math.abs(v - Number(q.answer)) <= tol;
    }
    const picked = Array.isArray(ans) ? ans : [];
    return picked.length === q.answer.length && q.answer.every((i) => picked.includes(i));
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      fmt,
      renderMath,
      questionType,
      questionWeight,
      parseNumericAnswer,
      gradeQuestion,
      gradeQuizQuestion,
      formatNumVi,
      getCalcTopicQuestions,
      buildFinalMockExam,
    };
  }

  if (typeof document === 'undefined') return;

  function loadStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // ignore localStorage restrictions under file://
    }
  }

  const LESSONS = (window.KPDL_LESSONS || []).slice().sort((a, b) => a.number - b.number);
  const EX = window.KPDL_EXERCISES || {
    sourceUrl: '',
    lessons: [],
    lessonInfo: [],
    topics: [],
    files: [],
    questions: [],
    manualTopics: [],
    manualData: {},
    selfCheckNames: [],
    selfCheckBook: {},
    selfCheckGiven: {},
    selfCheckFigs: {},
  };
  const Q_BY_ID = new Map(EX.questions.map((q) => [q.id, q]));
  const QUIZZES = (window.KPDL_QUIZZES || []).slice().sort((a, b) => a.quizNumber - b.quizNumber);

  const state = {
    mainTab: 'theory', // 'theory' | 'practice' | 'quiz'
    selectedLessonId: LESSONS[0] ? LESSONS[0].id : null,
    sidebarQuery: '',
    // Quiz page state (only lessons with quizzes)
    selectedQuizId: QUIZZES[0] ? QUIZZES[0].id : null,
    quizAnswers: {}, // { [quizId]: { [qIdx]: string | number[] } }
    quizSubmitted: {}, // { [quizId]: boolean }
    quizScores: loadStore(STORAGE_QUIZ_SCORES, {}),
    // Practice section state
    practiceTab: 'syllabus', // 'syllabus' | 'bank' | 'session' | 'guides' | 'selfcheck'
    practiceLog: loadStore(STORAGE_PRACTICE_LOG, {}),
    selfCheckLog: loadStore(STORAGE_SELFCHECK, {}),
    filter: {
      lesson: -1,
      topic: -1,
      type: -1,
      level: 'all', // 'all' | 'basic' | 'advanced'
      status: 'all', // 'all' | 'unseen' | 'ok' | 'bad'
      query: '',
      page: 0,
    },
    session: null,
    guideGroup: 1,
    guideIndex: 0,
    guideQuery: '',
    scGroup: 1,
    scIndex: 0,
    scFigIdx: 0,
    scOrder: [0, 1, 2, 3],
    scDraft: [],
    scTfDraft: {},
    scChecked: false,
    timerId: null,
  };

  function exLessonLabel(idx) {
    const name = EX.lessons[idx] || '';
    return (idx < 9 ? 'Bài ' + (idx + 1) : 'Bổ trợ ' + (idx - 8)) + ' · ' + name;
  }

  function highlightNeg(text) {
    return esc(text).replace(/\b(SAI|ĐÚNG|KHÔNG|NGOẠI TRỪ)\b/g, '<u class="neg-hi">$1</u>');
  }

  function renderSimpleTable(rows) {
    if (!Array.isArray(rows) || !rows.length) return '';
    const head = '<thead><tr>' + rows[0].map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead>';
    const body = '<tbody>' + rows.slice(1).map((r) => '<tr>' + r.map((c) => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody>';
    return '<div class="block table-wrap"><table class="data-table">' + head + body + '</table></div>';
  }

  // Shared True/False (Đúng / Sai) statement rows used by Practice Session, Self-Check & Quiz
  function renderTfList(options, tfTruth, order, userMap, locked, actionName, extraAttrs, useFmt) {
    const map = userMap && typeof userMap === 'object' ? userMap : {};
    const ord = Array.isArray(order) && order.length === options.length ? order : options.map((_, i) => i);
    const singleStmt = options.length === 1;
    const renderTxt = useFmt ? fmt : esc;
    return (
      '<div class="tf-list">' +
      ord
        .map((origIdx, dispIdx) => {
          const picked = map[origIdx];
          const truth = tfTruth[origIdx];
          let rowCls = 'tf-row';
          if (locked) rowCls += picked === truth ? ' tf-ok' : ' tf-bad';

          const mkBtn = (val, label) => {
            let cls = 'tf-btn';
            if (locked) {
              if (val === truth) cls += ' correct';
              else if (picked === val) cls += ' wrong';
            } else if (picked === val) {
              cls += ' selected';
            }
            return (
              '<button type="button" class="' + cls + '"' + (locked ? ' disabled' : '') +
              ' data-action="' + actionName + '" data-orig="' + origIdx + '" data-val="' + (val ? '1' : '0') + '"' +
              (extraAttrs || '') + '>' + label + '</button>'
            );
          };

          const prefix = singleStmt ? '' : '<span class="option-letter">' + (STMT_LETTERS[dispIdx] || (dispIdx + 1)) + '</span>';
          return (
            '<div class="' + rowCls + '">' +
            '<div class="tf-stmt">' + prefix + '<span>' + renderTxt(options[origIdx]) + '</span></div>' +
            '<div class="tf-btns">' + mkBtn(true, 'Đúng') + mkBtn(false, 'Sai') + '</div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  // ==================== THEORY RENDERING ====================

  function renderFormulaBlock(block) {
    let body = '';
    if (Array.isArray(block.items) && block.items.length > 0) {
      body =
        '<div class="formula-list">' +
        block.items
          .map(
            (it) =>
              '<div class="formula-item">' +
              (it.label ? '<div class="formula-item-label">' + fmt(it.label) + '</div>' : '') +
              '<div class="formula-math">' + renderMath(it.tex, true) + '</div>' +
              (it.desc ? '<div class="formula-item-desc">' + fmt(it.desc) + '</div>' : '') +
              '</div>'
          )
          .join('') +
        '</div>';
    } else if (block.tex) {
      body = '<div class="formula-math">' + renderMath(block.tex, true) + '</div>';
    } else if (block.expr) {
      body = '<div class="formula-expr">' + esc(block.expr) + '</div>';
    }
    return (
      '<div class="block formula-box">' +
      '<div class="formula-name">' + fmt(block.name) + '</div>' +
      body +
      (block.note ? '<div class="formula-note">' + fmt(block.note) + '</div>' : '') +
      '</div>'
    );
  }

  function renderBlock(block) {
    switch (block.type) {
      case 'text':
        return '<div class="block"><p class="block-text">' + fmt(block.text) + '</p></div>';
      case 'intuition':
        return (
          '<div class="block intuition-box">' +
          '<div class="intuition-title">' + fmt(block.title || 'Hiểu đơn giản') + '</div>' +
          '<p class="block-text">' + fmt(block.text) + '</p>' +
          '</div>'
        );
      case 'figure': {
        const isGif = block.kind === 'gif' || String(block.src || '').toLowerCase().endsWith('.gif');
        const badgeCls = isGif ? 'fig-badge fig-badge-gif' : 'fig-badge fig-badge-img';
        const badgeTxt = isGif ? 'GIF minh họa động' : 'Hình minh họa';
        return (
          '<figure class="block figure-card">' +
          '<div class="figure-head">' +
          '<span class="' + badgeCls + '">' + badgeTxt + '</span>' +
          (block.title ? '<span class="figure-title">' + fmt(block.title) + '</span>' : '') +
          '</div>' +
          '<div class="figure-media"><img src="' + esc(block.src) + '" alt="' + esc(block.alt || block.title || '') + '" loading="lazy"></div>' +
          (block.caption ? '<figcaption class="figure-caption">' + fmt(block.caption) + '</figcaption>' : '') +
          '</figure>'
        );
      }
      case 'list': {
        const tag = block.ordered ? 'ol' : 'ul';
        const title = block.title ? '<div class="block-list-title">' + fmt(block.title) + '</div>' : '';
        const items = block.items.map((it) => '<li>' + fmt(it) + '</li>').join('');
        return '<div class="block">' + title + '<' + tag + '>' + items + '</' + tag + '></div>';
      }
      case 'formula':
        return renderFormulaBlock(block);
      case 'table': {
        const cap = block.caption ? '<caption>' + fmt(block.caption) + '</caption>' : '';
        const head = '<thead><tr>' + block.headers.map((h) => '<th>' + fmt(h) + '</th>').join('') + '</tr></thead>';
        const body = '<tbody>' + block.rows.map((r) => '<tr>' + r.map((c) => '<td>' + fmt(c) + '</td>').join('') + '</tr>').join('') + '</tbody>';
        return '<div class="block table-wrap"><table class="data-table">' + cap + head + body + '</table></div>';
      }
      case 'guide': {
        const steps = block.steps.map((s) => '<li>' + fmt(s) + '</li>').join('');
        return '<div class="block guide-box"><div class="guide-title">Các bước thực hiện: ' + fmt(block.title) + '</div><ol>' + steps + '</ol></div>';
      }
      case 'example': {
        const steps = (block.steps || []).map((s) => '<li>' + fmt(s) + '</li>').join('');
        return (
          '<div class="block example-box">' +
          '<div class="example-title">Ví dụ minh họa: ' + fmt(block.title) + '</div>' +
          (block.problem ? '<div class="example-problem"><strong>Đề bài / Dữ liệu:</strong> ' + fmt(block.problem) + '</div>' : '') +
          (steps ? '<ol>' + steps + '</ol>' : '') +
          (block.result ? '<div class="example-result">Kết luận: ' + fmt(block.result) + '</div>' : '') +
          '</div>'
        );
      }
      case 'tip': {
        const items = block.items.map((it) => '<li>' + fmt(it) + '</li>').join('');
        return '<div class="block tip-box"><div class="tip-title">' + fmt(block.title || 'Điểm cần nhớ khi thi') + '</div><ul>' + items + '</ul></div>';
      }
      default:
        return '';
    }
  }

  function renderTheoryView() {
    const query = state.sidebarQuery.trim().toLowerCase();
    const filteredLessons = LESSONS.filter((l) => {
      if (!query) return true;
      return (
        l.title.toLowerCase().includes(query) ||
        l.shortTitle.toLowerCase().includes(query) ||
        l.sourceFile.toLowerCase().includes(query) ||
        l.summary.toLowerCase().includes(query)
      );
    });
    const activeLesson = LESSONS.find((l) => l.id === state.selectedLessonId) || LESSONS[0];
    if (!activeLesson) return '<div class="card">Chưa có dữ liệu bài học.</div>';

    const sidebarItems = filteredLessons
      .map((l) => {
        const active = l.id === activeLesson.id ? ' active' : '';
        return (
          '<button type="button" class="lesson-item' + active + '" data-action="select-lesson" data-id="' + esc(l.id) + '">' +
          '<div class="lesson-item-top"><span class="lesson-num">Bài ' + l.number + '</span><span class="lesson-count">' + l.sections.length + ' mục</span></div>' +
          '<span class="lesson-name">' + esc(l.shortTitle) + '</span>' +
          '<span class="lesson-file">' + esc(l.sourceFile) + '</span>' +
          '</button>'
        );
      })
      .join('');

    const totalSections = LESSONS.reduce((sum, l) => sum + l.sections.length, 0);
    const objectivesHtml = activeLesson.objectives && activeLesson.objectives.length
      ? '<div class="objectives-box"><h3>Sau bài này bạn sẽ nắm được</h3><ul>' + activeLesson.objectives.map((o) => '<li>' + fmt(o) + '</li>').join('') + '</ul></div>'
      : '';

    const headerCard =
      '<div class="card">' +
      '<div class="lesson-header-meta">' +
      '<span class="badge badge-primary">Bài ' + activeLesson.number + ' / ' + LESSONS.length + '</span>' +
      '<span class="badge">Nguồn: ' + esc(activeLesson.sourceFile) + '</span>' +
      '<span class="badge">' + activeLesson.sections.length + ' phần lý thuyết</span>' +
      '</div>' +
      '<h2 class="lesson-title">' + esc(activeLesson.title) + '</h2>' +
      '<p class="lesson-summary">' + fmt(activeLesson.summary) + '</p>' +
      objectivesHtml +
      '</div>';

    const toc = activeLesson.sections
      .map((s, i) => '<a class="toc-link" href="#sec-' + esc(s.id) + '">' + (i + 1) + '. ' + esc(s.title) + '</a>')
      .join('');
    const sectionsHtml = activeLesson.sections
      .map(
        (s, i) =>
          '<section id="sec-' + esc(s.id) + '" class="card section-card">' +
          '<h3 class="section-heading">' + (i + 1) + '. ' + esc(s.title) + '</h3>' +
          s.blocks.map(renderBlock).join('') +
          '</section>'
      )
      .join('');

    return (
      '<div class="study-layout">' +
      '<aside class="sidebar">' +
      '<div class="sidebar-head"><h2>Danh sách bài (' + LESSONS.length + ')</h2><span class="badge">' + totalSections + ' mục</span></div>' +
      '<input id="sidebar-search" class="sidebar-search" type="search" placeholder="Tìm bài học, chủ đề..." value="' + esc(state.sidebarQuery) + '">' +
      '<div class="lesson-list">' + (sidebarItems || '<div class="empty-msg">Không tìm thấy bài phù hợp.</div>') + '</div>' +
      '</aside>' +
      '<div class="content-panel">' + headerCard + '<div class="toc-bar">' + toc + '</div>' + sectionsHtml + '</div>' +
      '</div>'
    );
  }

  // ==================== PRACTICE SECTION (1,000 Q + 50 GUIDES + 65 SELF-CHECK) ====================

  function getFilteredQuestions() {
    const f = state.filter;
    const rawQ = f.query.trim().toLowerCase();
    const numId = /^#?\d+$/.test(rawQ) ? Number(rawQ.replace('#', '')) - 1 : -1;

    return EX.questions.filter((q) => {
      if (f.lesson >= 0 && q.lesson !== f.lesson) return false;
      if (f.topic >= 0 && q.t !== f.topic) return false;
      if (f.type >= 0 && questionType(q) !== f.type) return false;
      if (f.level === 'basic' && q.id >= 600) return false;
      if (f.level === 'advanced' && q.id < 600) return false;
      const logged = state.practiceLog[q.id];
      if (f.status === 'unseen' && logged !== undefined) return false;
      if (f.status === 'ok' && logged !== true) return false;
      if (f.status === 'bad' && logged !== false) return false;
      if (rawQ) {
        if (numId >= 0) return q.id === numId;
        const hay = (q.q + ' ' + (q.o || []).join(' ') + ' ' + (EX.topics[q.t] || '') + ' ' + (EX.lessons[q.lesson] || '')).toLowerCase();
        if (!hay.includes(rawQ)) return false;
      }
      return true;
    });
  }

  function startSession(questionsList, title, isExam, startPos) {
    if (!questionsList || questionsList.length === 0) return;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.session = {
      title: title || 'Luyện tập',
      isExam: !!isExam,
      startedAt: Date.now(),
      endedAt: null,
      pos: Math.max(0, Math.min(startPos || 0, questionsList.length - 1)),
      done: false,
      reviewing: false,
      hint: '',
      items: questionsList.map((q) => {
        const t = questionType(q);
        return {
          id: q.id,
          order: t === 2 ? [] : (t === 1 && q.o.length === 1 ? [0] : shuffle(q.o.map((_, idx) => idx))),
          ans: t === 2 ? '' : (t === 1 ? {} : []),
          ok: undefined,
          flag: false,
        };
      }),
    };
    state.practiceTab = 'session';
    state.timerId = setInterval(() => {
      const el = document.getElementById('session-clock');
      if (el && state.session) el.textContent = formatElapsed(state.session);
    }, 1000);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatElapsed(sess) {
    const secs = Math.max(0, Math.floor(((sess.endedAt || Date.now()) - sess.startedAt) / 1000));
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function isItemFilled(item) {
    const q = Q_BY_ID.get(item.id);
    if (!q) return false;
    const t = questionType(q);
    if (t === 2) return String(item.ans || '').trim().length > 0;
    if (t === 1) return item.ans && typeof item.ans === 'object' && Object.keys(item.ans).length === q.o.length;
    return Array.isArray(item.ans) && item.ans.length > 0;
  }

  function sessionScore(sess) {
    let earned = 0;
    let maxPts = 0;
    let correctCount = 0;
    sess.items.forEach((it) => {
      const q = Q_BY_ID.get(it.id);
      if (!q) return;
      const w = questionWeight(q);
      maxPts += w;
      if (it.ok) {
        earned += w;
        correctCount++;
      }
    });
    return { earned, maxPts, correctCount, total: sess.items.length };
  }

  function gradeSessionItem(item) {
    const q = Q_BY_ID.get(item.id);
    if (!q) return;
    item.ok = gradeQuestion(q, item.ans);
    state.practiceLog[q.id] = item.ok;
    saveStore(STORAGE_PRACTICE_LOG, state.practiceLog);
  }

  function submitSession() {
    const sess = state.session;
    if (!sess || sess.done) return;
    sess.items.forEach((it) => {
      if (it.ok === undefined) gradeSessionItem(it);
    });
    sess.done = true;
    sess.reviewing = false;
    sess.endedAt = Date.now();
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPracticeNav() {
    const manCount = Object.values(EX.manualData).reduce((s, a) => s + a.length, 0);
    const manGroups = Object.keys(EX.manualData).length;
    const scCount = Object.values(EX.selfCheckBook).reduce((s, a) => s + a.length, 0);
    const numCnt = EX.questions.filter((q) => questionType(q) === 2).length;
    const sglCnt = EX.questions.filter((q) => questionType(q) === 0).length;
    const tfCnt = EX.questions.filter((q) => questionType(q) === 1).length;
    const tabs = [
      ['syllabus', 'Đề cương & Từng bài'],
      ['bank', 'Ngân hàng (' + EX.questions.length + ' câu)'],
      ['session', 'Phòng luyện tập' + (state.session ? ' (' + state.session.items.length + ')' : '')],
      ['guides', 'Hướng dẫn (' + manGroups + ' dạng · ' + manCount + ' bài mẫu)'],
      ['selfcheck', 'Tự kiểm tra (' + scCount + ' tình huống)'],
    ];
    return (
      '<div class="card practice-subnav">' +
      '<div class="subtabs-row">' +
      tabs
        .map(
          ([id, label]) =>
            '<button type="button" class="subtab-btn' + (state.practiceTab === id ? ' active' : '') + '" data-action="practice-tab" data-tab="' + id + '">' + label + '</button>'
        )
        .join('') +
      '</div>' +
      '<div class="practice-source-note">Chuẩn thi cuối kỳ (3 dạng): <strong>' + numCnt + '</strong> Điền số · <strong>' + sglCnt + '</strong> Chọn 1 đáp án · <strong>' + tfCnt + '</strong> Đúng / Sai</div>' +
      '</div>'
    );
  }

  function renderPracticeSyllabus() {
    const spec = EX.finalExamSpec || { title: '', dateNote: '', calcTopics: [], lessonGroups: [] };
    const badIds = Object.entries(state.practiceLog).filter(([, v]) => v === false).map(([k]) => Number(k));

    const bannerHtml =
      '<div class="card syllabus-banner">' +
      '<span class="badge badge-primary">Cấu trúc đề thi cuối kỳ chính thức</span>' +
      '<h2>' + esc(spec.title) + '</h2>' +
      '<p class="lesson-summary" style="margin-bottom:14px">' + esc(spec.dateNote) + '</p>' +
      '<div class="action-left">' +
      '<button type="button" class="btn btn-primary" data-action="start-final-mock">Thi thử chuẩn cuối kỳ (40 câu · 55đ)</button>' +
      '<button type="button" class="btn" data-action="start-type-sample" data-type="2">Luyện 15 câu Điền số</button>' +
      '<button type="button" class="btn" data-action="start-type-sample" data-type="0">Luyện 15 câu Chọn 1 đáp án</button>' +
      '<button type="button" class="btn" data-action="start-type-sample" data-type="1">Luyện 15 câu Đúng / Sai</button>' +
      (badIds.length ? '<button type="button" class="btn btn-danger-soft" data-action="start-wrong">Ôn câu sai (' + badIds.length + ')</button>' : '') +
      '</div>' +
      '</div>';

    const calcCards = (spec.calcTopics || [])
      .map((ct) => {
        const qs = getCalcTopicQuestions(EX.questions, ct);
        return (
          '<article class="syllabus-item">' +
          '<div class="syllabus-item-top">' +
          '<span class="badge badge-primary">Chuyên đề ' + String(ct.id).padStart(2, '0') + '</span>' +
          '<span class="badge">' + qs.length + ' câu điền số</span>' +
          '</div>' +
          '<div class="syllabus-item-title">' + esc(ct.title) + '</div>' +
          '<div class="action-left">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="start-calc-topic" data-cid="' + ct.id + '"' + (qs.length ? '' : ' disabled') + '>Luyện điền số</button>' +
          '<button type="button" class="btn btn-sm" data-action="open-guide-group" data-g="' + ct.manualGroup + '">Xem hướng dẫn</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    const groupCards = (spec.lessonGroups || [])
      .map((grp) => {
        const all = EX.questions.filter((q) => grp.lessons.includes(q.lesson));
        const cNum = all.filter((q) => questionType(q) === 2).length;
        const cSgl = all.filter((q) => questionType(q) === 0).length;
        const cTf = all.filter((q) => questionType(q) === 1).length;
        const weightCls = grp.id === 'grp-advanced' ? 'badge-warn' : 'badge-success';
        return (
          '<article class="syllabus-item">' +
          '<div class="syllabus-item-top">' +
          '<span class="badge badge-primary">' + esc(grp.badge) + '</span>' +
          '<span class="badge ' + weightCls + '">' + esc(grp.weight) + '</span>' +
          '</div>' +
          '<div class="syllabus-item-title">' + esc(grp.title) + '</div>' +
          '<div class="syllabus-item-meta">' + cNum + ' Điền số · ' + cSgl + ' Chọn 1 đáp án · ' + cTf + ' Đúng / Sai (tổng ' + all.length + ' câu)</div>' +
          '<div class="action-left">' +
          (cNum ? '<button type="button" class="btn btn-sm" data-action="start-group" data-gid="' + grp.id + '" data-type="2">Điền số (' + cNum + ')</button>' : '') +
          (cSgl ? '<button type="button" class="btn btn-sm" data-action="start-group" data-gid="' + grp.id + '" data-type="0">Chọn 1 (' + cSgl + ')</button>' : '') +
          (cTf ? '<button type="button" class="btn btn-sm" data-action="start-group" data-gid="' + grp.id + '" data-type="1">Đúng/Sai (' + cTf + ')</button>' : '') +
          '<button type="button" class="btn btn-primary btn-sm" data-action="start-group" data-gid="' + grp.id + '" data-type="-1">Luyện tất cả</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return (
      bannerHtml +
      '<section class="card syllabus-section">' +
      '<div class="syllabus-section-head"><h3>I. Bài tập tính toán — Điền kết quả (11 chuyên đề theo đề cương)</h3><span class="badge badge-primary">Điền số · 2 điểm/câu</span></div>' +
      '<div class="syllabus-grid">' + calcCards + '</div>' +
      '</section>' +
      '<section class="card syllabus-section">' +
      '<div class="syllabus-section-head"><h3>II. Bài tập theo từng bài — Trắc nghiệm 1 đáp án, Đúng / Sai &amp; Điền số</h3><span class="badge">DL / NLP / Recommendation ít câu hơn phần trên</span></div>' +
      '<div class="syllabus-grid">' + groupCards + '</div>' +
      '</section>'
    );
  }

  function renderPracticeBank() {
    const allLogs = Object.entries(state.practiceLog);
    const doneCnt = allLogs.length;
    const okCnt = allLogs.filter(([, v]) => v === true).length;
    const badIds = allLogs.filter(([, v]) => v === false).map(([k]) => Number(k));

    const filtered = getFilteredQuestions();
    const totalPages = Math.max(1, Math.ceil(filtered.length / BANK_PAGE_SIZE));
    if (state.filter.page >= totalPages) state.filter.page = totalPages - 1;
    const startIdx = state.filter.page * BANK_PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + BANK_PAGE_SIZE);

    const f = state.filter;
    const lessonOpts = '<option value="-1">Tất cả bài học (' + EX.lessons.length + ')</option>' +
      EX.lessons.map((_, idx) => '<option value="' + idx + '"' + (f.lesson === idx ? ' selected' : '') + '>' + esc(exLessonLabel(idx)) + '</option>').join('');
    const topicOpts = '<option value="-1">Tất cả nhóm kiến thức (' + EX.topics.length + ')</option>' +
      EX.topics.map((t, idx) => '<option value="' + idx + '"' + (f.topic === idx ? ' selected' : '') + '>' + String(idx + 1).padStart(2, '0') + ' · ' + esc(t) + '</option>').join('');

    const statsBar =
      '<div class="stats-grid">' +
      '<div class="stat-box"><div class="stat-val">' + EX.questions.length + '</div><div class="stat-lbl">Tổng ngân hàng câu hỏi</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + doneCnt + '</div><div class="stat-lbl">Câu đã làm</div></div>' +
      '<div class="stat-box"><div class="stat-val stat-ok">' + okCnt + '</div><div class="stat-lbl">Trả lời đúng</div></div>' +
      '<div class="stat-box"><div class="stat-val stat-bad">' + badIds.length + '</div><div class="stat-lbl">Cần ôn lại (sai)</div></div>' +
      '</div>';

    const filtersBar =
      '<div class="card filter-panel">' +
      '<div class="filter-grid">' +
      '<select class="form-control" data-filter="lesson">' + lessonOpts + '</select>' +
      '<select class="form-control" data-filter="topic">' + topicOpts + '</select>' +
      '<select class="form-control" data-filter="type">' +
      '<option value="-1"' + (f.type === -1 ? ' selected' : '') + '>Tất cả dạng câu (3 dạng chuẩn)</option>' +
      '<option value="0"' + (f.type === 0 ? ' selected' : '') + '>Trắc nghiệm 1 đáp án (1 điểm)</option>' +
      '<option value="1"' + (f.type === 1 ? ' selected' : '') + '>Đúng / Sai (1 điểm)</option>' +
      '<option value="2"' + (f.type === 2 ? ' selected' : '') + '>Điền số — Tính toán (2 điểm)</option>' +
      '</select>' +
      '<select class="form-control" data-filter="level">' +
      '<option value="all"' + (f.level === 'all' ? ' selected' : '') + '>Tất cả mức độ</option>' +
      '<option value="basic"' + (f.level === 'basic' ? ' selected' : '') + '>Cơ bản (#1–600)</option>' +
      '<option value="advanced"' + (f.level === 'advanced' ? ' selected' : '') + '>Nâng cao &amp; bổ sung (#601+)</option>' +
      '</select>' +
      '<select class="form-control" data-filter="status">' +
      '<option value="all"' + (f.status === 'all' ? ' selected' : '') + '>Mọi trạng thái</option>' +
      '<option value="unseen"' + (f.status === 'unseen' ? ' selected' : '') + '>Chưa làm</option>' +
      '<option value="ok"' + (f.status === 'ok' ? ' selected' : '') + '>Đã làm đúng</option>' +
      '<option value="bad"' + (f.status === 'bad' ? ' selected' : '') + '>Đã làm sai</option>' +
      '</select>' +
      '<input id="bank-search" class="form-control" type="search" placeholder="Tìm từ khóa hoặc #361..." value="' + esc(f.query) + '">' +
      '</div>' +
      '<div class="action-bar">' +
      '<div class="action-left">' +
      '<span class="badge badge-primary">Khớp ' + filtered.length + ' câu</span>' +
      '<button type="button" class="btn btn-primary btn-sm" data-action="start-filtered"' + (filtered.length ? '' : ' disabled') + '>Luyện bộ lọc này (' + filtered.length + ')</button>' +
      '<button type="button" class="btn btn-sm" data-action="start-random15"' + (filtered.length ? '' : ' disabled') + '>Ngẫu nhiên 15 câu</button>' +
      '<button type="button" class="btn btn-sm" data-action="start-final-mock">Thi thử chuẩn cuối kỳ (40 câu · 55đ)</button>' +
      (badIds.length ? '<button type="button" class="btn btn-danger-soft btn-sm" data-action="start-wrong">Ôn câu sai (' + badIds.length + ')</button>' : '') +
      '</div>' +
      '<div class="action-right">' +
      '<button type="button" class="btn btn-sm" data-action="reset-filters">Đặt lại lọc</button>' +
      (doneCnt ? '<button type="button" class="btn btn-sm" data-action="clear-progress">Xóa tiến độ</button>' : '') +
      '</div>' +
      '</div>' +
      '</div>';

    const listHtml = pageItems.length
      ? pageItems
          .map((q, idx) => {
            const t = questionType(q);
            const log = state.practiceLog[q.id];
            const stBadge = log === true
              ? '<span class="badge badge-success">Đúng</span>'
              : log === false
                ? '<span class="badge badge-danger">Sai</span>'
                : '';
            const preview = q.q.length > 210 ? q.q.slice(0, 210) + '…' : q.q;
            return (
              '<article class="card bank-item">' +
              '<div class="bank-item-head">' +
              '<div class="bank-meta">' +
              '<span class="badge badge-primary">#' + (q.id + 1) + '</span>' +
              '<span class="badge">' + Q_TYPES[t] + ' · ' + questionWeight(q) + 'đ</span>' +
              (q.id >= 600 ? '<span class="badge badge-warn">Nâng cao</span>' : '') +
              '<span class="badge">' + esc(exLessonLabel(q.lesson)) + '</span>' +
              '<span class="badge">' + esc(EX.topics[q.t] || '') + '</span>' +
              stBadge +
              '</div>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="open-from-bank" data-idx="' + (startIdx + idx) + '">Làm câu này</button>' +
              '</div>' +
              '<p class="bank-q-preview">' + esc(preview) + '</p>' +
              '</article>'
            );
          })
          .join('')
      : '<div class="card empty-msg">Không tìm thấy câu hỏi nào phù hợp bộ lọc.</div>';

    const pager =
      '<div class="card pager-bar">' +
      '<button type="button" class="btn btn-sm" data-action="bank-page" data-page="' + (f.page - 1) + '"' + (f.page <= 0 ? ' disabled' : '') + '>← Trang trước</button>' +
      '<span class="pager-info">Trang ' + (f.page + 1) + ' / ' + totalPages + ' (' + filtered.length + ' câu)</span>' +
      '<button type="button" class="btn btn-sm" data-action="bank-page" data-page="' + (f.page + 1) + '"' + (f.page >= totalPages - 1 ? ' disabled' : '') + '>Trang sau →</button>' +
      '</div>';

    return statsBar + filtersBar + '<div class="bank-list">' + listHtml + '</div>' + pager;
  }

  function renderSessionSolution(q, item) {
    const t = questionType(q);
    const verdictCls = item.ok ? 'verdict-ok' : 'verdict-bad';
    const verdictTxt = item.ok ? 'Chính xác! (+' + questionWeight(q) + ' điểm)' : 'Chưa đúng (0 điểm)';
    let body = '';
    if (t === 2) {
      const mine = item.ans ? '<div class="sol-line">Câu trả lời của bạn: <code>' + esc(item.ans) + '</code></div>' : '';
      const steps = (q.steps || []).map((st) => '<li>' + esc(st) + '</li>').join('');
      body =
        mine +
        '<div class="sol-line"><strong>Đáp án đúng:</strong> <code>' + esc(formatNumVi(q.a)) + '</code> (sai số cho phép ±0,0005)</div>' +
        (q.formula ? '<div class="sol-formula"><strong>Công thức / Quy tắc:</strong> ' + esc(q.formula) + '</div>' : '') +
        (steps ? '<ol class="sol-steps">' + steps + '</ol>' : (q.e ? '<p class="block-text">' + esc(q.e) + '</p>' : ''));
    } else if (t === 1) {
      const userMap = item.ans && typeof item.ans === 'object' ? item.ans : {};
      const rightCnt = q.tf.filter((truth, idx) => userMap[idx] === truth).length;
      const notes = item.order
        .map((origIdx, dispIdx) => {
          const truth = q.tf[origIdx];
          const why = (q.why && q.why[origIdx]) ? q.why[origIdx] : '';
          const lbl = q.o.length === 1 ? '' : (STMT_LETTERS[dispIdx] || (dispIdx + 1)) + ') ';
          return (
            '<li class="' + (truth ? 'why-right' : 'why-wrong') + '">' +
            '<strong>' + lbl + (truth ? 'ĐÚNG' : 'SAI') + ':</strong> ' +
            esc(q.o[origIdx]) + (why ? ' — <span class="why-note">' + esc(why) + '</span>' : '') +
            '</li>'
          );
        })
        .join('');
      body =
        '<div class="sol-line"><strong>Kết quả từng mệnh đề:</strong> Đúng ' + rightCnt + ' / ' + q.tf.length + '</div>' +
        (q.idea ? '<div class="sol-idea"><strong>Cách suy luận:</strong> ' + esc(q.idea) + '</div>' : '') +
        '<ul class="why-list">' + notes + '</ul>';
    } else {
      const rightLetters = item.order
        .map((origIdx, dispIdx) => (q.a.includes(origIdx) ? LETTERS[dispIdx] : null))
        .filter(Boolean)
        .join(', ');
      const notes = item.order
        .map((origIdx, dispIdx) => {
          const isRight = q.a.includes(origIdx);
          const why = (q.why && q.why[origIdx]) ? q.why[origIdx] : '';
          return (
            '<li class="' + (isRight ? 'why-right' : 'why-wrong') + '">' +
            '<strong>' + LETTERS[dispIdx] + '. ' + (isRight ? 'Đáp án đúng' : 'Loại') + ':</strong> ' +
            esc(q.o[origIdx]) + (why ? ' — <span class="why-note">' + esc(why) + '</span>' : '') +
            '</li>'
          );
        })
        .join('');
      body =
        '<div class="sol-line"><strong>Đáp án đúng:</strong> ' + rightLetters + '</div>' +
        (q.idea ? '<div class="sol-idea"><strong>Cách suy luận:</strong> ' + esc(q.idea) + '</div>' : '') +
        '<ul class="why-list">' + notes + '</ul>';
    }
    const refs = (q.ref && q.ref.length)
      ? '<div class="sol-refs"><strong>Tài liệu PDF đối chiếu:</strong> ' + q.ref.map((r) => '<span>' + esc(r) + '</span>').join(' · ') + '</div>'
      : '';
    return '<div class="solution-box ' + verdictCls + '"><div class="verdict-title">' + verdictTxt + '</div>' + body + refs + '</div>';
  }

  function renderSessionSummary(sess) {
    const sc = sessionScore(sess);
    const pct = sc.maxPts > 0 ? Math.round((sc.earned / sc.maxPts) * 100) : 0;
    const wrongCount = sc.total - sc.correctCount;

    const byLesson = new Map();
    const byType = [
      { name: 'Trắc nghiệm 1 đáp án (1đ)', ok: 0, total: 0, pts: 0, max: 0 },
      { name: 'Đúng / Sai (1đ)', ok: 0, total: 0, pts: 0, max: 0 },
      { name: 'Điền số — Tính toán (2đ)', ok: 0, total: 0, pts: 0, max: 0 },
    ];
    sess.items.forEach((it) => {
      const q = Q_BY_ID.get(it.id);
      if (!q) return;
      const w = questionWeight(q);
      const t = questionType(q);
      byType[t].total++;
      byType[t].max += w;
      if (it.ok) { byType[t].ok++; byType[t].pts += w; }
      if (!byLesson.has(q.lesson)) byLesson.set(q.lesson, { lesson: q.lesson, ok: 0, total: 0, pts: 0, max: 0 });
      const e = byLesson.get(q.lesson);
      e.total++; e.max += w;
      if (it.ok) { e.ok++; e.pts += w; }
    });

    const lessonRows = Array.from(byLesson.values())
      .sort((a, b) => a.lesson - b.lesson)
      .map((r) => '<tr><td>' + esc(exLessonLabel(r.lesson)) + '</td><td>' + r.ok + ' / ' + r.total + '</td><td>' + r.pts + ' / ' + r.max + ' đ</td></tr>')
      .join('');
    const typeRows = byType
      .filter((r) => r.total > 0)
      .map((r) => '<tr><td>' + r.name + '</td><td>' + r.ok + ' / ' + r.total + '</td><td>' + r.pts + ' / ' + r.max + ' đ</td></tr>')
      .join('');

    return (
      '<div class="result-banner">' +
      '<div>' +
      '<div class="result-kicker">KẾT QUẢ · ' + esc(sess.title.toUpperCase()) + '</div>' +
      '<div class="result-score">' + sc.earned + ' / ' + sc.maxPts + ' điểm (' + pct + '%)</div>' +
      '<div class="result-sub">Đúng ' + sc.correctCount + ' / ' + sc.total + ' câu · Thời gian: ' + formatElapsed(sess) + '</div>' +
      '</div>' +
      '<div class="action-left">' +
      '<button type="button" class="btn btn-primary" data-action="session-review">Xem lại từng câu</button>' +
      (wrongCount > 0 ? '<button type="button" class="btn btn-danger-soft" data-action="session-retry-wrong">Ôn ' + wrongCount + ' câu sai</button>' : '') +
      '<button type="button" class="btn" data-action="start-final-mock">Đề thi thử cuối kỳ mới (40 câu)</button>' +
      '<button type="button" class="btn" data-action="practice-tab" data-tab="syllabus">Về đề cương</button>' +
      '</div>' +
      '</div>' +
      '<div class="summary-grid">' +
      '<div class="card"><h3 class="card-subhead">Kết quả theo bài học</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Bài học</th><th>Số câu đúng</th><th>Điểm</th></tr></thead><tbody>' + lessonRows + '</tbody></table></div></div>' +
      '<div class="card"><h3 class="card-subhead">Kết quả theo dạng câu</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Dạng câu</th><th>Số câu đúng</th><th>Điểm</th></tr></thead><tbody>' + typeRows + '</tbody></table></div></div>' +
      '</div>'
    );
  }

  function renderPracticeSession() {
    const sess = state.session;
    if (!sess) {
      return (
        '<div class="card empty-session">' +
        '<h2>Phòng luyện tập bài tập KPDL</h2>' +
        '<p class="lesson-summary">Chọn nhanh đề thi thử chuẩn cuối kỳ hoặc luyện theo từng chuyên đề ở tab <strong>Đề cương &amp; Từng bài</strong>.</p>' +
        '<div class="action-left">' +
        '<button type="button" class="btn btn-primary" data-action="start-final-mock">Thi thử chuẩn cuối kỳ (40 câu · 55đ)</button>' +
        '<button type="button" class="btn" data-action="practice-tab" data-tab="syllabus">Mở đề cương &amp; bài từng bài</button>' +
        '<button type="button" class="btn" data-action="practice-tab" data-tab="bank">Mở ngân hàng (' + EX.questions.length + ' câu)</button>' +
        '</div>' +
        '</div>'
      );
    }
    if (sess.done && !sess.reviewing) return renderSessionSummary(sess);

    const i = sess.pos;
    const item = sess.items[i];
    const q = Q_BY_ID.get(item.id);
    if (!q) return '<div class="card">Không tìm thấy dữ liệu câu hỏi.</div>';

    const t = questionType(q);
    const locked = item.ok !== undefined;
    const sc = sessionScore(sess);
    const split = q.q.lastIndexOf('. ');
    const contextHtml = split >= 0 ? '<p class="q-context">' + highlightNeg(q.q.slice(0, split + 1)) + '</p>' : '';
    const promptHtml = '<h3 class="q-prompt">' + highlightNeg(split < 0 ? q.q : q.q.slice(split + 2)) + '</h3>';
    const imgHtml = q.image ? '<div class="site-svg-wrap">' + q.image + '</div>' : '';
    const tblHtml = renderSimpleTable(q.b);

    let inputHtml = '';
    if (t === 2) {
      inputHtml =
        '<div class="numeric-box">' +
        '<label class="numeric-label" for="numeric-ans">Nhập đáp án số (dùng dấu phẩy hoặc chấm, VD: <code>7,4</code> hoặc <code>7.4</code>):</label>' +
        '<input id="numeric-ans" class="form-control numeric-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Nhập số..." value="' + esc(item.ans) + '"' + (locked ? ' disabled' : '') + '>' +
        '</div>';
    } else if (t === 1) {
      const hintTf = q.o.length > 1
        ? '<div class="multi-hint">Chọn <strong>Đúng</strong> hoặc <strong>Sai</strong> cho cả ' + q.o.length + ' mệnh đề bên dưới rồi bấm <strong>Kiểm tra</strong>.</div>'
        : '<div class="multi-hint">Chọn <strong>Đúng</strong> hoặc <strong>Sai</strong> cho nhận định bên dưới rồi bấm <strong>Kiểm tra</strong>.</div>';
      inputHtml = hintTf + renderTfList(q.o, q.tf, item.order, item.ans, locked, 'pick-tf', '', false);
    } else {
      inputHtml =
        '<div class="options-grid">' +
        item.order
          .map((origIdx, dispIdx) => {
            const picked = item.ans.includes(origIdx);
            const isRight = q.a.includes(origIdx);
            let cls = 'option-btn';
            if (locked) {
              if (isRight) cls += ' correct';
              else if (picked) cls += ' wrong';
            } else if (picked) {
              cls += ' selected';
            }
            return (
              '<button type="button" class="' + cls + '"' + (locked ? ' disabled' : '') + ' data-action="pick-opt" data-orig="' + origIdx + '">' +
              '<span class="option-letter">' + LETTERS[dispIdx] + '</span>' +
              '<span>' + esc(q.o[origIdx]) + '</span>' +
              '</button>'
            );
          })
          .join('') +
        '</div>';
    }

    const filledCount = sess.items.filter(isItemFilled).length;
    const pctDone = Math.round((filledCount / sess.items.length) * 100);
    const chunkStart = Math.floor(i / 60) * 60;
    const chunkEnd = Math.min(sess.items.length, chunkStart + 60);
    const navDots = sess.items
      .slice(chunkStart, chunkEnd)
      .map((it, offset) => {
        const idx = chunkStart + offset;
        const cls = ['q-dot'];
        if (it.ok === true) cls.push('ok');
        else if (it.ok === false) cls.push('bad');
        else if (isItemFilled(it)) cls.push('answered');
        if (it.flag) cls.push('flagged');
        if (idx === i) cls.push('current');
        return '<button type="button" class="' + cls.join(' ') + '" data-action="session-jump" data-idx="' + idx + '">' + (idx + 1) + '</button>';
      })
      .join('');

    const chunkNav = sess.items.length > 60
      ? '<div class="chunk-nav">' +
        '<button type="button" class="btn btn-sm" data-action="session-jump" data-idx="' + Math.max(0, chunkStart - 60) + '"' + (chunkStart === 0 ? ' disabled' : '') + '>‹ 60</button>' +
        '<span>' + (chunkStart + 1) + '–' + chunkEnd + ' / ' + sess.items.length + '</span>' +
        '<button type="button" class="btn btn-sm" data-action="session-jump" data-idx="' + Math.min(sess.items.length - 1, chunkStart + 60) + '"' + (chunkEnd >= sess.items.length ? ' disabled' : '') + '>60 ›</button>' +
        '</div>'
      : '';

    return (
      '<div class="session-topbar card">' +
      '<div class="session-title-wrap"><strong>' + esc(sess.title) + '</strong><span class="badge badge-primary">Câu ' + (i + 1) + ' / ' + sess.items.length + '</span></div>' +
      '<div class="session-metrics">' +
      '<span id="session-clock" class="badge">' + formatElapsed(sess) + '</span>' +
      '<span class="badge badge-primary">' + sc.earned + ' / ' + sc.maxPts + ' điểm</span>' +
      (sess.done ? '<button type="button" class="btn btn-sm" data-action="session-back-summary">Về bảng kết quả</button>' : '') +
      '</div>' +
      '</div>' +
      '<div class="exam-active-layout">' +
      '<section class="card question-panel">' +
      '<div class="q-head">' +
      '<div class="bank-meta">' +
      '<span class="badge badge-primary">' + Q_TYPES[t] + ' · ' + questionWeight(q) + ' điểm</span>' +
      '<span class="badge">#' + (q.id + 1) + (q.id >= 600 ? ' · Nâng cao' : '') + '</span>' +
      '<span class="badge">' + esc(exLessonLabel(q.lesson)) + '</span>' +
      '<span class="badge">' + esc(EX.topics[q.t] || '') + '</span>' +
      '</div>' +
      (!sess.done ? '<button type="button" class="flag-btn' + (item.flag ? ' flagged' : '') + '" data-action="session-flag">' + (item.flag ? '★ Đã đánh dấu' : '☆ Đánh dấu') + '</button>' : '') +
      '</div>' +
      contextHtml + imgHtml + tblHtml + promptHtml + inputHtml +
      (sess.hint ? '<div class="hint-err">' + esc(sess.hint) + '</div>' : '') +
      (locked ? renderSessionSolution(q, item) : '<p class="lock-hint">Bấm <strong>Kiểm tra</strong> để chấm ngay câu này và xem lời giải chi tiết, hoặc chuyển câu rồi <strong>Nộp bài</strong> sau.</p>') +
      '<div class="q-footer">' +
      '<button type="button" class="btn" data-action="session-jump" data-idx="' + (i - 1) + '"' + (i <= 0 ? ' disabled' : '') + '>← Câu trước</button>' +
      '<div class="action-left">' +
      (!locked ? '<button type="button" class="btn btn-primary" data-action="session-check">Kiểm tra</button>' : '') +
      (i < sess.items.length - 1
        ? '<button type="button" class="btn' + (locked ? ' btn-primary' : '') + '" data-action="session-jump" data-idx="' + (i + 1) + '">Câu tiếp →</button>'
        : '<button type="button" class="btn btn-primary" data-action="' + (sess.done ? 'session-back-summary' : 'session-submit') + '">' + (sess.done ? 'Xem kết quả' : 'Nộp bài') + '</button>') +
      '</div>' +
      '</div>' +
      '</section>' +
      '<aside class="card exam-nav-panel">' +
      '<div class="nav-progress-head"><strong>' + filledCount + ' / ' + sess.items.length + ' đã làm</strong><span>' + pctDone + '%</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pctDone + '%"></div></div>' +
      '<div class="exam-nav-grid">' + navDots + '</div>' +
      chunkNav +
      '<div class="legend-row"><span>Xanh lam: đã chọn</span><span>Xanh lá: đúng</span><span>Đỏ: sai</span><span>Vàng: đánh dấu</span></div>' +
      (!sess.done ? '<button type="button" class="btn btn-primary" style="width:100%;margin-top:12px" data-action="session-submit">Nộp bài &amp; chấm điểm</button>' : '') +
      '</aside>' +
      '</div>'
    );
  }

  function renderPracticeGuides() {
    const qStr = state.guideQuery.trim().toLowerCase();
    const groups = Object.keys(EX.manualData).map(Number).sort((a, b) => a - b);
    const activeList = EX.manualData[String(state.guideGroup)] || [];
    const activeGuide = activeList[state.guideIndex] || activeList[0];
    const activeTopic = EX.manualTopics[state.guideGroup - 1] || ['', '', []];

    const sideHtml = groups
      .map((g) => {
        const meta = EX.manualTopics[g - 1] || ['Dạng ' + g, '', []];
        const items = (EX.manualData[String(g)] || [])
          .map((u, idx) => ({ u, idx }))
          .filter(({ u }) => !qStr || u.title.toLowerCase().includes(qStr) || meta[0].toLowerCase().includes(qStr));
        if (!items.length) return '';
        return (
          '<div class="guide-group">' +
          '<div class="guide-group-title">Dạng ' + g + ' · ' + esc(meta[0]) + '</div>' +
          items
            .map(({ u, idx }) => {
              const act = g === state.guideGroup && idx === state.guideIndex ? ' active' : '';
              return '<button type="button" class="lesson-item compact' + act + '" data-action="select-guide" data-g="' + g + '" data-i="' + idx + '"><span class="lesson-name">' + esc(u.title) + '</span></button>';
            })
            .join('') +
          '</div>'
        );
      })
      .join('');

    let detailHtml = '<div class="card">Chưa có dữ liệu hướng dẫn.</div>';
    if (activeGuide) {
      const refs = (activeGuide.refs || [])
        .map(([fileIdx, pages]) => esc((EX.files[fileIdx] || '') + '.pdf · tr. ' + pages))
        .join(' · ');
      const linkedIds = (activeTopic[2] || []).filter((id1) => Q_BY_ID.has(id1 - 1));
      detailHtml =
        '<div class="card">' +
        '<div class="lesson-header-meta">' +
        '<span class="badge badge-primary">Dạng ' + state.guideGroup + ' · ' + esc(activeTopic[0]) + '</span>' +
        '<span class="badge">' + (state.guideIndex + 1) + ' / ' + activeList.length + '</span>' +
        (linkedIds.length ? '<button type="button" class="btn btn-primary btn-sm" data-action="practice-guide-qs" data-g="' + state.guideGroup + '">Luyện ' + linkedIds.length + ' câu dạng này</button>' : '') +
        '</div>' +
        '<h2 class="lesson-title">' + esc(activeGuide.title) + '</h2>' +
        '<div class="block intuition-box"><div class="intuition-title">Khi nào gặp dạng này?</div><p class="block-text">' + esc(activeGuide.when) + '</p></div>' +
        '<div class="block formula-box"><div class="formula-name">Công thức &amp; Quy tắc</div>' +
        (activeGuide.formula || []).map((line) => '<p class="block-text" style="margin-bottom:6px">' + esc(line) + '</p>').join('') +
        '</div>' +
        '<div class="block example-box">' +
        '<div class="example-title">Bài mẫu giải từng bước</div>' +
        '<div class="example-problem"><strong>Đề bài:</strong> ' + esc(activeGuide.given) + '</div>' +
        renderSimpleTable(activeGuide.table) +
        '<ol>' + (activeGuide.steps || []).map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
        '<div class="example-result">Kết quả: ' + esc(activeGuide.result) + '</div>' +
        '</div>' +
        (activeGuide.trap ? '<div class="block tip-box"><div class="tip-title">Điểm bẫy hay nhầm</div><p class="block-text">' + esc(activeGuide.trap) + '</p></div>' : '') +
        (refs ? '<div class="sol-refs"><strong>Tài liệu đối chiếu:</strong> ' + refs + '</div>' : '') +
        '</div>';
    }

    const totalGuides = Object.values(EX.manualData).reduce((s, a) => s + a.length, 0);
    return (
      '<div class="study-layout">' +
      '<aside class="sidebar">' +
      '<div class="sidebar-head"><h2>' + totalGuides + ' Bài mẫu</h2><span class="badge">' + groups.length + ' chuyên đề</span></div>' +
      '<input id="guide-search" class="sidebar-search" type="search" placeholder="Tìm dạng bài (Gini, TF-IDF, Apriori...)" value="' + esc(state.guideQuery) + '">' +
      '<div class="lesson-list">' + (sideHtml || '<div class="empty-msg">Không tìm thấy dạng bài phù hợp.</div>') + '</div>' +
      '</aside>' +
      '<div class="content-panel">' + detailHtml + '</div>' +
      '</div>'
    );
  }

  function renderPracticeSelfCheck() {
    const groups = Object.keys(EX.selfCheckBook).map(Number).sort((a, b) => a - b);
    const list = EX.selfCheckBook[String(state.scGroup)] || [];
    const u = list[state.scIndex] || list[0];
    const uid = state.scGroup + '.' + (state.scIndex + 1);

    const sideHtml = groups
      .map((g) => {
        const gLabel = (g < 10 ? 'Bài ' + g : 'Bổ trợ ' + (g - 9)) + ' · ' + (EX.selfCheckNames[g - 1] || '');
        const items = (EX.selfCheckBook[String(g)] || [])
          .map((item, idx) => {
            const id = g + '.' + (idx + 1);
            const st = state.selfCheckLog[id];
            const mark = st === 'pass' ? '<span class="badge badge-success">✓</span>' : st === 'fail' ? '<span class="badge badge-danger">!</span>' : '';
            const act = g === state.scGroup && idx === state.scIndex ? ' active' : '';
            return '<button type="button" class="lesson-item compact' + act + '" data-action="select-sc" data-g="' + g + '" data-i="' + idx + '"><div class="lesson-item-top"><span class="lesson-name">' + esc(item.title) + '</span>' + mark + '</div></button>';
          })
          .join('');
        return '<div class="guide-group"><div class="guide-group-title">' + esc(gLabel) + '</div>' + items + '</div>';
      })
      .join('');

    let detailHtml = '<div class="card">Chưa có dữ liệu tình huống.</div>';
    if (u) {
      const figs = EX.selfCheckFigs[uid] || [];
      const curFig = figs[state.scFigIdx] || figs[0];
      const figHtml = curFig
        ? '<div class="block figure-card">' +
          '<div class="figure-head"><span class="fig-badge fig-badge-img">Hình tình huống</span><span class="figure-title">' + esc(curFig[0]) + '</span>' +
          (figs.length > 1
            ? '<div class="action-left" style="margin-left:auto">' + figs.map((fg, fi) => '<button type="button" class="btn btn-sm' + (fi === state.scFigIdx ? ' btn-primary' : '') + '" data-action="sc-fig" data-fi="' + fi + '">' + esc(fg[0]) + '</button>').join('') + '</div>'
            : '') +
          '</div>' +
          '<div class="site-svg-wrap" style="margin:12px">' + curFig[2] + '</div>' +
          '<div class="figure-caption">' + esc(curFig[1]) + '</div>' +
          '</div>'
        : '';

      const isTf = Array.isArray(u.tf);
      const isCorrect = state.scChecked && (isTf
        ? u.tf.every((truth, idx) => state.scTfDraft[idx] === truth)
        : (state.scDraft.length === u.key.length && u.key.every((k) => state.scDraft.includes(k))));
      const canCheckSc = isTf ? Object.keys(state.scTfDraft).length === u.options.length : state.scDraft.length > 0;

      const optsHtml = isTf
        ? renderTfList(u.options, u.tf, state.scOrder, state.scTfDraft, state.scChecked, 'sc-pick-tf', '', false)
        : '<div class="options-grid">' +
          state.scOrder
            .map((origIdx, dispIdx) => {
              const picked = state.scDraft.includes(origIdx);
              const isRight = u.key.includes(origIdx);
              let cls = 'option-btn';
              if (state.scChecked) {
                if (isRight) cls += ' correct';
                else if (picked) cls += ' wrong';
              } else if (picked) cls += ' selected';
              return (
                '<button type="button" class="' + cls + '"' + (state.scChecked ? ' disabled' : '') + ' data-action="sc-pick" data-orig="' + origIdx + '">' +
                '<span class="option-letter">' + LETTERS[dispIdx] + '</span>' +
                '<span>' + esc(u.options[origIdx]) + '</span>' +
                '</button>'
              );
            })
            .join('') +
          '</div>';

      const scExplain = state.scChecked
        ? '<div class="solution-box ' + (isCorrect ? 'verdict-ok' : 'verdict-bad') + '">' +
          '<div class="verdict-title">' + (isCorrect ? 'Chính xác!' : 'Chưa đúng — xem giải thích bên dưới') + '</div>' +
          '<ul class="why-list">' +
          state.scOrder
            .map((origIdx, dispIdx) => {
              const isRight = isTf ? u.tf[origIdx] : u.key.includes(origIdx);
              const lbl = isTf ? (STMT_LETTERS[dispIdx] + ') ' + (isRight ? 'ĐÚNG' : 'SAI')) : (LETTERS[dispIdx] + '. ' + (isRight ? 'Đúng' : 'Loại'));
              return '<li class="' + (isRight ? 'why-right' : 'why-wrong') + '"><strong>' + lbl + ':</strong> ' + esc(u.why[origIdx] || '') + '</li>';
            })
            .join('') +
          '</ul></div>'
        : '';

      detailHtml =
        '<div class="card">' +
        '<div class="lesson-header-meta"><span class="badge badge-primary">Tình huống ' + uid + '</span><span class="badge">' + esc(EX.selfCheckNames[state.scGroup - 1] || '') + '</span></div>' +
        '<h2 class="lesson-title">' + esc(u.title) + '</h2>' +
        '<div class="block intuition-box"><div class="intuition-title">Câu hỏi đặt vấn đề</div><p class="block-text">' + esc(u.lead) + '</p></div>' +
        (u.body || []).map((p) => '<div class="block"><p class="block-text">' + esc(p) + '</p></div>').join('') +
        figHtml +
        renderSimpleTable(u.table) +
        (u.read && u.read.length ? '<div class="block guide-box"><div class="guide-title">Phân tích dữ kiện</div><ol>' + u.read.map((r) => '<li>' + esc(r) + '</li>').join('') + '</ol></div>' : '') +
        (u.change ? '<div class="block tip-box"><div class="tip-title">Nếu đổi dữ kiện thì sao?</div><p class="block-text">' + esc(u.change) + '</p></div>' : '') +
        '</div>' +
        '<div class="card">' +
        '<div class="q-head"><strong>Câu hỏi tự kiểm tra</strong><span class="badge badge-primary">' + (isTf ? 'Đúng / Sai' : 'Trắc nghiệm 1 đáp án') + '</span></div>' +
        '<h3 class="q-prompt">' + highlightNeg(u.ask) + '</h3>' +
        optsHtml +
        scExplain +
        '<div class="q-footer">' +
        '<div class="action-left">' +
        (!state.scChecked ? '<button type="button" class="btn btn-primary" data-action="sc-check"' + (canCheckSc ? '' : ' disabled') + '>Kiểm tra</button>' : '<button type="button" class="btn" data-action="sc-retry">Làm lại</button>') +
        '</div>' +
        '<div class="action-left">' +
        '<button type="button" class="btn btn-sm" data-action="sc-step" data-dir="-1">← Tình huống trước</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="sc-step" data-dir="1">Tình huống sau →</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    }

    return (
      '<div class="study-layout">' +
      '<aside class="sidebar">' +
      '<div class="sidebar-head"><h2>65 Tình huống</h2><span class="badge">11 chủ đề</span></div>' +
      '<div class="lesson-list">' + sideHtml + '</div>' +
      '</aside>' +
      '<div class="content-panel">' + detailHtml + '</div>' +
      '</div>'
    );
  }

  function renderPracticeView() {
    let body = '';
    if (state.practiceTab === 'bank') body = renderPracticeBank();
    else if (state.practiceTab === 'session') body = renderPracticeSession();
    else if (state.practiceTab === 'guides') body = renderPracticeGuides();
    else if (state.practiceTab === 'selfcheck') body = renderPracticeSelfCheck();
    else body = renderPracticeSyllabus();
    return renderPracticeNav() + body;
  }

  // ==================== QUIZ PAGE (MAPPED BY LESSON, SKIP LESSONS WITHOUT QUIZ) ====================

  function getQuizAnsMap(quizId) {
    if (!state.quizAnswers[quizId]) state.quizAnswers[quizId] = {};
    return state.quizAnswers[quizId];
  }

  function evaluateQuiz(quiz) {
    const ansMap = getQuizAnsMap(quiz.id);
    let earned = 0;
    let maxAuto = 0;
    let correct = 0;
    let autoCount = 0;
    let essayCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (q.type === 'essay') {
        essayCount++;
        return;
      }
      autoCount++;
      maxAuto += q.pts;
      if (gradeQuizQuestion(q, ansMap[idx])) {
        earned += q.pts;
        correct++;
      }
    });
    earned = Math.round(earned * 100) / 100;
    maxAuto = Math.round(maxAuto * 100) / 100;
    return { earned, maxAuto, correct, autoCount, essayCount };
  }

  function renderQuizView() {
    if (!QUIZZES.length) return '<div class="card">Chưa có đề Quiz nào.</div>';
    const activeQuiz = QUIZZES.find((qz) => qz.id === state.selectedQuizId) || QUIZZES[0];

    // Group strictly by lessons that actually have quizzes
    const byLesson = new Map();
    QUIZZES.forEach((qz) => {
      if (!byLesson.has(qz.lessonNumber)) {
        byLesson.set(qz.lessonNumber, { lessonNumber: qz.lessonNumber, lessonTitle: qz.lessonTitle, items: [] });
      }
      byLesson.get(qz.lessonNumber).items.push(qz);
    });

    const sideGroups = Array.from(byLesson.values())
      .sort((a, b) => a.lessonNumber - b.lessonNumber)
      .map((grp) => {
        const itemsHtml = grp.items
          .map((qz) => {
            const act = qz.id === activeQuiz.id ? ' active' : '';
            const sc = state.quizScores[qz.id];
            const pill = sc
              ? '<span class="badge badge-success">' + sc.earned + '/' + sc.maxAuto + 'đ</span>'
              : '<span class="lesson-count">' + qz.questions.length + ' câu</span>';
            return (
              '<button type="button" class="lesson-item compact' + act + '" data-action="select-quiz" data-id="' + esc(qz.id) + '">' +
              '<div class="lesson-item-top"><span class="lesson-name">' + esc(qz.title) + '</span>' + pill + '</div>' +
              '<span class="lesson-file">' + qz.questions.length + ' câu · ' + qz.points + ' điểm</span>' +
              '</button>'
            );
          })
          .join('');
        return '<div class="guide-group"><div class="guide-group-title">' + esc(grp.lessonTitle) + '</div>' + itemsHtml + '</div>';
      })
      .join('');

    const totalQs = QUIZZES.reduce((s, qz) => s + qz.questions.length, 0);
    const ansMap = getQuizAnsMap(activeQuiz.id);
    const submitted = !!state.quizSubmitted[activeQuiz.id];

    let resultBanner = '';
    if (submitted) {
      const ev = evaluateQuiz(activeQuiz);
      const pct = ev.maxAuto > 0 ? Math.round((ev.earned / ev.maxAuto) * 100) : 0;
      const essayNote = ev.essayCount ? ' · ' + ev.essayCount + ' câu tự luận tự đối chiếu đáp án mẫu bên dưới' : '';
      resultBanner =
        '<div class="result-banner">' +
        '<div>' +
        '<div class="result-kicker">KẾT QUẢ · ' + esc(activeQuiz.title.toUpperCase()) + '</div>' +
        '<div class="result-score">' + ev.earned + ' / ' + ev.maxAuto + ' điểm (' + pct + '%)</div>' +
        '<div class="result-sub">Đúng ' + ev.correct + ' / ' + ev.autoCount + ' câu tự chấm' + essayNote + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-action="quiz-reset">Làm lại đề này</button>' +
        '</div>';
    }

    const contextHtml = (activeQuiz.contextBlocks || [])
      .map((cb) => {
        const parts = [];
        if (cb.title) parts.push('<div class="quiz-ctx-title">' + fmt(cb.title) + '</div>');
        if (cb.text) parts.push('<p class="block-text">' + fmt(cb.text) + '</p>');
        if (cb.svg) parts.push('<div class="quiz-svg-wrap">' + cb.svg + '</div>');
        if (cb.table) parts.push(renderSimpleTable(cb.table));
        return '<div class="block quiz-context-block">' + parts.join('') + '</div>';
      })
      .join('');

    const headerCard =
      '<div class="card">' +
      '<div class="lesson-header-meta">' +
      '<span class="badge badge-primary">' + esc(activeQuiz.lessonTitle) + '</span>' +
      '<span class="badge">' + activeQuiz.questions.length + ' câu · ' + activeQuiz.points + ' điểm</span>' +
      '<button type="button" class="btn btn-sm" style="margin-left:auto" data-action="goto-lesson-theory" data-id="' + esc(activeQuiz.lessonId) + '">Xem lý thuyết bài này</button>' +
      '</div>' +
      '<h2 class="lesson-title">' + esc(activeQuiz.title) + '</h2>' +
      '<p class="lesson-summary">' + fmt(activeQuiz.instructions) + '</p>' +
      contextHtml +
      '</div>';

    const questionsHtml = activeQuiz.questions
      .map((q, idx) => {
        const val = ansMap[idx];
        const verdict = submitted ? gradeQuizQuestion(q, val) : null;
        const typeLabel = q.type === 'numeric' ? 'Điền số' : q.type === 'tf' ? 'Đúng / Sai' : 'Trắc nghiệm 1 đáp án';
        const statusBadge = submitted
          ? (verdict
              ? '<span class="badge badge-success">Đúng (+' + q.pts + 'đ)</span>'
              : '<span class="badge badge-danger">Sai (0đ)</span>')
          : '';
        const cardCls = submitted ? (verdict ? ' quiz-ok' : ' quiz-bad') : '';

        let bodyHtml = '';
        if (q.type === 'numeric') {
          const marginNote = q.margin ? ' (sai số cho phép ±' + q.margin + ')' : '';
          bodyHtml =
            '<div class="numeric-box">' +
            '<input class="form-control numeric-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Nhập đáp án số..." data-quiz-input="' + idx + '" value="' + esc(val || '') + '"' + (submitted ? ' disabled' : '') + '>' +
            (marginNote ? '<span class="numeric-label">' + marginNote + '</span>' : '') +
            '</div>';
        } else if (q.type === 'tf') {
          bodyHtml = renderTfList(q.options, q.tf, null, val, submitted, 'quiz-pick-tf', ' data-q="' + idx + '"', true);
        } else {
          const picked = Array.isArray(val) ? val : [];
          bodyHtml =
            '<div class="options-grid">' +
            q.options
              .map((opt, optIdx) => {
                const isPicked = picked.includes(optIdx);
                const isRight = q.answer.includes(optIdx);
                let cls = 'option-btn';
                if (submitted) {
                  if (isRight) cls += ' correct';
                  else if (isPicked) cls += ' wrong';
                } else if (isPicked) {
                  cls += ' selected';
                }
                return (
                  '<button type="button" class="' + cls + '"' + (submitted ? ' disabled' : '') + ' data-action="quiz-pick" data-q="' + idx + '" data-opt="' + optIdx + '">' +
                  '<span class="option-letter">' + (LETTERS[optIdx] || (optIdx + 1)) + '</span>' +
                  '<span>' + fmt(opt) + '</span>' +
                  '</button>'
                );
              })
              .join('') +
            '</div>';
        }

        let solHtml = '';
        if (submitted) {
          const solCls = verdict ? ' verdict-ok' : ' verdict-bad';
          let ansLine = '';
          if (q.type === 'numeric') {
            ansLine = '<div class="sol-line"><strong>Đáp án chuẩn:</strong> <code>' + q.answer + '</code>' + (q.margin ? ' (±' + q.margin + ')' : '') + '</div>';
          } else if (q.type === 'tf') {
            const uMap = val && typeof val === 'object' ? val : {};
            const okCnt = q.tf.filter((truth, i) => uMap[i] === truth).length;
            const summary = q.tf.length === 1
              ? (q.tf[0] ? 'Đúng' : 'Sai')
              : 'Đúng ' + okCnt + '/' + q.tf.length + ' mệnh đề (' + q.tf.map((truth, i) => (STMT_LETTERS[i] || (i + 1)) + ': ' + (truth ? 'Đúng' : 'Sai')).join(', ') + ')';
            ansLine = '<div class="sol-line"><strong>Đáp án chuẩn:</strong> ' + summary + '</div>';
          } else {
            const labels = q.answer.map((aIdx) => esc(q.options[aIdx])).join(' · ');
            ansLine = '<div class="sol-line"><strong>Đáp án đúng:</strong> ' + labels + '</div>';
          }
          solHtml =
            '<div class="solution-box' + solCls + '">' +
            ansLine +
            (q.explanation ? '<div class="sol-idea"><strong>Giải thích:</strong> ' + fmt(q.explanation) + '</div>' : '') +
            '</div>';
        }

        return (
          '<article class="card quiz-q-card' + cardCls + '">' +
          '<div class="q-head">' +
          '<div class="bank-meta">' +
          '<span class="badge badge-primary">Câu ' + q.num + '</span>' +
          '<span class="badge">' + typeLabel + ' · ' + q.pts + ' điểm</span>' +
          statusBadge +
          '</div>' +
          '</div>' +
          '<h3 class="q-prompt">' + fmt(q.prompt) + '</h3>' +
          bodyHtml +
          solHtml +
          '</article>'
        );
      })
      .join('');

    const footerActions =
      '<div class="card quiz-actions">' +
      (!submitted
        ? '<button type="button" class="btn btn-primary" data-action="quiz-submit">Nộp bài &amp; chấm điểm</button>' +
          '<button type="button" class="btn" data-action="quiz-reveal">Xem đáp án &amp; lời giải</button>'
        : '<button type="button" class="btn btn-primary" data-action="quiz-reset">Làm lại đề này</button>') +
      '</div>';

    return (
      '<div class="study-layout">' +
      '<aside class="sidebar">' +
      '<div class="sidebar-head"><h2>Quiz theo bài (' + QUIZZES.length + ')</h2><span class="badge">' + totalQs + ' câu</span></div>' +
      '<div class="lesson-list">' + sideGroups + '</div>' +
      '</aside>' +
      '<div class="content-panel">' + resultBanner + headerCard + questionsHtml + footerActions + '</div>' +
      '</div>'
    );
  }

  function render() {
    const navT = document.getElementById('nav-theory');
    const navP = document.getElementById('nav-practice');
    const navQ = document.getElementById('nav-quiz');
    if (navT && navP) {
      navT.classList.toggle('active', state.mainTab === 'theory');
      navP.classList.toggle('active', state.mainTab === 'practice');
    }
    if (navQ) navQ.classList.toggle('active', state.mainTab === 'quiz');
    const root = document.getElementById('app-root');
    if (!root) return;
    if (state.mainTab === 'quiz') root.innerHTML = renderQuizView();
    else root.innerHTML = state.mainTab === 'theory' ? renderTheoryView() : renderPracticeView();
  }

  function stepSelfCheck(dir) {
    const groups = Object.keys(EX.selfCheckBook).map(Number).sort((a, b) => a - b);
    const flat = [];
    groups.forEach((g) => (EX.selfCheckBook[String(g)] || []).forEach((_, idx) => flat.push([g, idx])));
    const cur = flat.findIndex(([g, idx]) => g === state.scGroup && idx === state.scIndex);
    const nxt = flat[(cur + dir + flat.length) % flat.length];
    if (!nxt) return;
    state.scGroup = nxt[0];
    state.scIndex = nxt[1];
    state.scFigIdx = 0;
    state.scOrder = shuffle([0, 1, 2, 3]);
    state.scDraft = [];
    state.scTfDraft = {};
    state.scChecked = false;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== EVENT LISTENERS ====================

  const navTheory = document.getElementById('nav-theory');
  const navPractice = document.getElementById('nav-practice');
  const navQuiz = document.getElementById('nav-quiz');
  if (navTheory) {
    navTheory.addEventListener('click', () => {
      state.mainTab = 'theory';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (navPractice) {
    navPractice.addEventListener('click', () => {
      state.mainTab = 'practice';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (navQuiz) {
    navQuiz.addEventListener('click', () => {
      state.mainTab = 'quiz';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const rootEl = document.getElementById('app-root');

  rootEl.addEventListener('input', (e) => {
    const el = e.target;
    if (!el) return;
    if (el.id === 'sidebar-search') {
      const pos = el.selectionStart;
      state.sidebarQuery = el.value;
      render();
      const inp = document.getElementById('sidebar-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    } else if (el.id === 'bank-search') {
      const pos = el.selectionStart;
      state.filter.query = el.value;
      state.filter.page = 0;
      render();
      const inp = document.getElementById('bank-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    } else if (el.id === 'guide-search') {
      const pos = el.selectionStart;
      state.guideQuery = el.value;
      render();
      const inp = document.getElementById('guide-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    } else if (el.id === 'numeric-ans' && state.session) {
      const it = state.session.items[state.session.pos];
      if (it && it.ok === undefined) {
        it.ans = el.value;
        state.session.hint = '';
      }
    } else if (el.dataset && el.dataset.quizInput !== undefined && state.selectedQuizId) {
      if (!state.quizSubmitted[state.selectedQuizId]) {
        const qIdx = Number(el.dataset.quizInput);
        getQuizAnsMap(state.selectedQuizId)[qIdx] = el.value;
      }
    }
  });

  rootEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target && e.target.id === 'numeric-ans' && state.session) {
      e.preventDefault();
      handleSessionCheck();
    }
  });

  rootEl.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || !el.dataset || !el.dataset.filter) return;
    const key = el.dataset.filter;
    if (key === 'lesson' || key === 'topic' || key === 'type') state.filter[key] = Number(el.value);
    else state.filter[key] = el.value;
    state.filter.page = 0;
    render();
  });

  function handleSessionCheck() {
    const sess = state.session;
    if (!sess) return;
    const it = sess.items[sess.pos];
    if (!it || it.ok !== undefined) return;
    const q = Q_BY_ID.get(it.id);
    const t = q ? questionType(q) : 0;
    if (!isItemFilled(it)) {
      sess.hint = t === 2
        ? 'Nhập một số (VD: 7,4) trước khi kiểm tra.'
        : t === 1
          ? 'Hãy chọn Đúng hoặc Sai cho tất cả các mệnh đề trước khi kiểm tra.'
          : 'Hãy chọn 1 đáp án trước khi kiểm tra.';
      render();
      return;
    }
    if (t === 2 && !Number.isFinite(parseNumericAnswer(it.ans))) {
      sess.hint = 'Giá trị không hợp lệ. Chỉ nhập số (VD: 0,625 hoặc -2.5), không nhập phân số hay %.';
      render();
      return;
    }
    sess.hint = '';
    gradeSessionItem(it);
    render();
  }

  rootEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;

    if (act === 'select-lesson') {
      state.selectedLessonId = btn.dataset.id;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'practice-tab') {
      state.practiceTab = btn.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'bank-page') {
      state.filter.page = Math.max(0, Number(btn.dataset.page));
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'reset-filters') {
      state.filter = { lesson: -1, topic: -1, type: -1, level: 'all', status: 'all', query: '', page: 0 };
      render();
    } else if (act === 'clear-progress') {
      if (window.confirm('Xóa toàn bộ tiến độ làm bài tập đã lưu?')) {
        state.practiceLog = {};
        saveStore(STORAGE_PRACTICE_LOG, {});
        render();
      }
    } else if (act === 'start-filtered') {
      const qs = getFilteredQuestions();
      startSession(qs, 'Luyện theo bộ lọc (' + qs.length + ' câu)', false, 0);
    } else if (act === 'start-random15') {
      const qs = shuffle(getFilteredQuestions()).slice(0, 15);
      startSession(qs, 'Luyện ngẫu nhiên ' + qs.length + ' câu', false, 0);
    } else if (act === 'start-final-mock') {
      const qs = buildFinalMockExam(EX.questions, EX.finalExamSpec);
      startSession(qs, 'Thi thử chuẩn cuối kỳ (40 câu · 55 điểm)', true, 0);
    } else if (act === 'start-type-sample') {
      const tCode = Number(btn.dataset.type);
      const qs = shuffle(EX.questions.filter((q) => questionType(q) === tCode)).slice(0, 15);
      startSession(qs, 'Luyện 15 câu · ' + Q_TYPES[tCode], false, 0);
    } else if (act === 'start-calc-topic') {
      const cid = Number(btn.dataset.cid);
      const ct = (EX.finalExamSpec.calcTopics || []).find((x) => x.id === cid);
      if (!ct) return;
      const qs = getCalcTopicQuestions(EX.questions, ct);
      startSession(qs, 'Tính toán CĐ ' + cid + ' · ' + ct.title, false, 0);
    } else if (act === 'open-guide-group') {
      state.guideGroup = Number(btn.dataset.g);
      state.guideIndex = 0;
      state.practiceTab = 'guides';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'start-group') {
      const gid = btn.dataset.gid;
      const tCode = Number(btn.dataset.type);
      const grp = (EX.finalExamSpec.lessonGroups || []).find((g) => g.id === gid);
      if (!grp) return;
      const qs = EX.questions.filter((q) => grp.lessons.includes(q.lesson) && (tCode < 0 || questionType(q) === tCode));
      const label = grp.title + (tCode >= 0 ? ' · ' + Q_TYPES[tCode] : '');
      startSession(qs, label, false, 0);
    } else if (act === 'start-wrong') {
      const qs = EX.questions.filter((q) => state.practiceLog[q.id] === false);
      startSession(qs, 'Ôn ' + qs.length + ' câu làm sai', false, 0);
    } else if (act === 'open-from-bank') {
      const qs = getFilteredQuestions();
      startSession(qs, 'Luyện ngân hàng câu hỏi', false, Number(btn.dataset.idx));
    } else if (act === 'pick-opt' && state.session) {
      const it = state.session.items[state.session.pos];
      if (!it || it.ok !== undefined) return;
      state.session.hint = '';
      it.ans = [Number(btn.dataset.orig)];
      render();
    } else if (act === 'pick-tf' && state.session) {
      const it = state.session.items[state.session.pos];
      if (!it || it.ok !== undefined) return;
      state.session.hint = '';
      if (!it.ans || typeof it.ans !== 'object') it.ans = {};
      it.ans[Number(btn.dataset.orig)] = btn.dataset.val === '1';
      render();
    } else if (act === 'session-check') {
      handleSessionCheck();
    } else if (act === 'session-flag' && state.session) {
      const it = state.session.items[state.session.pos];
      if (it) it.flag = !it.flag;
      render();
    } else if (act === 'session-jump' && state.session) {
      const target = Number(btn.dataset.idx);
      if (target >= 0 && target < state.session.items.length) {
        state.session.pos = target;
        state.session.hint = '';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (act === 'session-submit' && state.session) {
      const blank = state.session.items.filter((it) => !isItemFilled(it)).length;
      if (blank > 0 && !window.confirm('Còn ' + blank + ' câu chưa trả lời (tính 0 điểm). Xác nhận nộp bài?')) return;
      submitSession();
    } else if (act === 'session-review' && state.session) {
      state.session.reviewing = true;
      state.session.pos = 0;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'session-back-summary' && state.session) {
      state.session.reviewing = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'session-retry-wrong' && state.session) {
      const qs = state.session.items.filter((it) => !it.ok).map((it) => Q_BY_ID.get(it.id)).filter(Boolean);
      startSession(qs, 'Ôn lại ' + qs.length + ' câu sai', false, 0);
    } else if (act === 'select-guide') {
      state.guideGroup = Number(btn.dataset.g);
      state.guideIndex = Number(btn.dataset.i);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'practice-guide-qs') {
      const g = Number(btn.dataset.g);
      const topic = EX.manualTopics[g - 1];
      if (!topic) return;
      const qs = (topic[2] || []).map((id1) => Q_BY_ID.get(id1 - 1)).filter(Boolean);
      startSession(qs, 'Luyện Dạng ' + g + ' · ' + topic[0], false, 0);
    } else if (act === 'select-sc') {
      state.scGroup = Number(btn.dataset.g);
      state.scIndex = Number(btn.dataset.i);
      state.scFigIdx = 0;
      state.scOrder = shuffle([0, 1, 2, 3]);
      state.scDraft = [];
      state.scTfDraft = {};
      state.scChecked = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'sc-fig') {
      state.scFigIdx = Number(btn.dataset.fi);
      render();
    } else if (act === 'sc-pick' && !state.scChecked) {
      state.scDraft = [Number(btn.dataset.orig)];
      render();
    } else if (act === 'sc-pick-tf' && !state.scChecked) {
      state.scTfDraft[Number(btn.dataset.orig)] = btn.dataset.val === '1';
      render();
    } else if (act === 'sc-check') {
      const list = EX.selfCheckBook[String(state.scGroup)] || [];
      const u = list[state.scIndex];
      if (!u) return;
      const isTf = Array.isArray(u.tf);
      if (isTf ? Object.keys(state.scTfDraft).length < u.options.length : !state.scDraft.length) return;
      const ok = isTf
        ? u.tf.every((truth, idx) => state.scTfDraft[idx] === truth)
        : (state.scDraft.length === u.key.length && u.key.every((k) => state.scDraft.includes(k)));
      state.scChecked = true;
      state.selfCheckLog[state.scGroup + '.' + (state.scIndex + 1)] = ok ? 'pass' : 'fail';
      saveStore(STORAGE_SELFCHECK, state.selfCheckLog);
      render();
    } else if (act === 'sc-retry') {
      state.scOrder = shuffle([0, 1, 2, 3]);
      state.scDraft = [];
      state.scTfDraft = {};
      state.scChecked = false;
      render();
    } else if (act === 'sc-step') {
      stepSelfCheck(Number(btn.dataset.dir));
    } else if (act === 'select-quiz') {
      state.selectedQuizId = btn.dataset.id;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'goto-lesson-theory') {
      state.selectedLessonId = btn.dataset.id;
      state.mainTab = 'theory';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'quiz-pick' && state.selectedQuizId) {
      if (state.quizSubmitted[state.selectedQuizId]) return;
      const qIdx = Number(btn.dataset.q);
      const optIdx = Number(btn.dataset.opt);
      getQuizAnsMap(state.selectedQuizId)[qIdx] = [optIdx];
      render();
    } else if (act === 'quiz-pick-tf' && state.selectedQuizId) {
      if (state.quizSubmitted[state.selectedQuizId]) return;
      const qIdx = Number(btn.dataset.q);
      const origIdx = Number(btn.dataset.orig);
      const map = getQuizAnsMap(state.selectedQuizId);
      if (!map[qIdx] || typeof map[qIdx] !== 'object') map[qIdx] = {};
      map[qIdx][origIdx] = btn.dataset.val === '1';
      render();
    } else if (act === 'quiz-submit' || act === 'quiz-reveal') {
      const quiz = QUIZZES.find((qz) => qz.id === state.selectedQuizId);
      if (!quiz) return;
      state.quizSubmitted[quiz.id] = true;
      if (act === 'quiz-submit') {
        const ev = evaluateQuiz(quiz);
        const prev = state.quizScores[quiz.id];
        if (!prev || ev.earned >= prev.earned) {
          state.quizScores[quiz.id] = { earned: ev.earned, maxAuto: ev.maxAuto };
          saveStore(STORAGE_QUIZ_SCORES, state.quizScores);
        }
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'quiz-reset' && state.selectedQuizId) {
      state.quizAnswers[state.selectedQuizId] = {};
      state.quizSubmitted[state.selectedQuizId] = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  render();
})();
