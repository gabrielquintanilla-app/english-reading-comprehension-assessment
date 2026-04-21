/* ============================================================
   app.js  –  Main application controller
   ============================================================ */

/* ── CONFIG ─────────────────────────────────────────────────── */
// Paste your Google Apps Script Web App URL here after deployment
const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwqr3VqtacuFFEh5Z2R9Mfsm1wqDa8XbRJuZ9DyxV57KybefIac9WPN2QzHKArsmESs1Q/exec';

/* ── STATE ───────────────────────────────────────────────────── */
const state = {
  screen: 'welcome',
  student: { name: '', grade: '', date: '', gender: '' },
  textOrder: [],          // shuffled indices of APP_DATA.texts
  currentTextIndex: 0,    // position in textOrder
  answers: {},            // { textId_qId: 'a'|'b'|'c'|'d'|true|false }
  partBAnswers: {},       // { itemId: 1..5 }
  startTime: null,
  scores: null
};

/* ── DOM SHORTCUTS ───────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const screens = ['welcome','student-info','instructions','reading','part-b','submitting','results'];

/* ── UTILS ───────────────────────────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(screenId) {
  screens.forEach(id => {
    const el = $('screen-' + id);
    if (el) el.hidden = (id !== screenId);
  });
  state.screen = screenId;
  window.scrollTo(0, 0);
  updateProgressBar();
}

function updateProgressBar() {
  const order = ['welcome','student-info','instructions','reading','part-b','submitting','results'];
  const idx = order.indexOf(state.screen);
  // During reading, add fractional progress
  let pct = 0;
  if (state.screen === 'reading') {
    pct = ((3 + state.currentTextIndex / APP_DATA.texts.length) / order.length) * 100;
  } else {
    pct = (idx / (order.length - 1)) * 100;
  }
  const bar = $('progress-fill');
  if (bar) bar.style.width = Math.min(100, pct) + '%';

  const label = $('progress-label');
  if (label) {
    if (state.screen === 'reading') {
      label.textContent = `Reading Passage ${state.currentTextIndex + 1} of ${APP_DATA.texts.length}`;
    } else if (state.screen === 'part-b') {
      label.textContent = 'Part B – Questionnaire';
    } else if (state.screen === 'results') {
      label.textContent = 'Completed';
    } else {
      label.textContent = '';
    }
  }
}

/* ── SCREENS ─────────────────────────────────────────────────── */

// ── Welcome
function initWelcome() {
  $('btn-start').addEventListener('click', () => show('student-info'));
}

// ── Student Info
function initStudentInfo() {
  // Set today's date as default
  const today = new Date().toISOString().split('T')[0];
  $('field-date').value = today;

  $('btn-to-instructions').addEventListener('click', () => {
    const name  = $('field-name').value.trim();
    const grade = $('field-grade').value.trim();
    const date  = $('field-date').value;
    if (!name || !grade || !date) {
      showFieldError('Please complete all required fields before continuing.');
      return;
    }
    state.student = {
      name,
      grade,
      date,
      gender: $('field-gender').value
    };
    clearFieldError();
    show('instructions');
  });
}

function showFieldError(msg) {
  let el = $('field-error');
  if (!el) {
    el = document.createElement('p');
    el.id = 'field-error';
    el.className = 'error-msg';
    $('student-form').appendChild(el);
  }
  el.textContent = msg;
}
function clearFieldError() {
  const el = $('field-error');
  if (el) el.remove();
}

// ── Instructions
function initInstructions() {
  $('btn-begin-test').addEventListener('click', () => {
    state.textOrder = shuffle([0, 1, 2, 3, 4]);
    state.currentTextIndex = 0;
    state.startTime = new Date();
    renderReadingPassage();
    show('reading');
  });
}

// ── Reading Passage
function renderReadingPassage() {
  const textIdx  = state.textOrder[state.currentTextIndex];
  const textData = APP_DATA.texts[textIdx];
  const passageNum = state.currentTextIndex + 1;

  // Header
  $('reading-num').textContent = `Reading Passage ${passageNum} of ${APP_DATA.texts.length}`;
  $('reading-topic').textContent = textData.topic;

  // Passage
  $('passage-text').innerHTML = textData.passage;

  // Questions
  const container = $('questions-container');
  container.innerHTML = '';

  textData.questions.forEach((q, qi) => {
    const div = document.createElement('div');
    div.className = 'question-block';
    div.id = `q-block-${q.id}`;

    const savedKey = `${textData.id}_${q.id}`;
    const saved = state.answers[savedKey];

    if (q.type === 'mcq') {
      div.innerHTML = `
        <p class="q-text"><span class="q-num">${qi + 1}.</span> ${q.text}</p>
        <div class="q-options">
          ${['a','b','c','d'].map((letter, i) => `
            <label class="option-label ${saved === letter ? 'selected' : ''}">
              <input type="radio" name="q_${textData.id}_${q.id}" value="${letter}"
                ${saved === letter ? 'checked' : ''}
                data-key="${savedKey}" data-type="mcq">
              <span class="option-letter">${letter.toUpperCase()}</span>
              <span class="option-text">${q.options[i]}</span>
            </label>
          `).join('')}
        </div>`;
    } else {
      div.innerHTML = `
        <p class="q-text"><span class="q-num">${qi + 1}.</span> ${q.text}</p>
        <div class="q-options tf-options">
          ${['true','false'].map(val => `
            <label class="option-label tf-label ${saved === (val === 'true') ? 'selected' : ''}">
              <input type="radio" name="q_${textData.id}_${q.id}" value="${val}"
                ${saved === (val === 'true') ? 'checked' : ''}
                data-key="${savedKey}" data-type="tf">
              <span class="tf-badge tf-${val}">${val === 'true' ? 'True' : 'False'}</span>
            </label>
          `).join('')}
        </div>`;
    }

    // Dimension badge
    const badge = document.createElement('span');
    badge.className = `dim-badge dim-${q.dimension}`;
    badge.textContent = q.dimension === 'literal' ? 'Literal' : q.type === 'tf' ? 'T/F' : 'Inferential';
    div.querySelector('.q-text').prepend(badge);

    container.appendChild(div);
  });

  // Radio change listeners
  container.querySelectorAll('input[type=radio]').forEach(radio => {
    radio.addEventListener('change', e => {
      const key  = e.target.dataset.key;
      const type = e.target.dataset.type;
      const val  = e.target.value;
      state.answers[key] = type === 'tf' ? (val === 'true') : val;
      // Highlight selected
      const name = e.target.name;
      container.querySelectorAll(`input[name="${name}"]`).forEach(r => {
        r.closest('.option-label').classList.toggle('selected', r.checked);
      });
    });
  });

  // Nav button label
  const isLast = state.currentTextIndex === APP_DATA.texts.length - 1;
  $('btn-next-passage').textContent = isLast ? 'Continue to Questionnaire →' : 'Next Reading Passage →';

  // Progress dots
  const dots = $('reading-dots');
  if (dots) {
    dots.innerHTML = APP_DATA.texts.map((_, i) => {
      const cls = i < state.currentTextIndex ? 'done' : i === state.currentTextIndex ? 'current' : '';
      return `<div class="dot ${cls}"></div>`;
    }).join('');
  }

  // Answer progress label
  updateAnswerProgress(textData);

  // Update on each answer
  container.addEventListener('change', () => updateAnswerProgress(textData), { once: false });

  updateProgressBar();
}

function updateAnswerProgress(textData) {
  const answered = textData.questions.filter(
    q => state.answers[`${textData.id}_${q.id}`] !== undefined
  ).length;
  const el = $('answer-progress');
  if (el) el.textContent = `${answered} / ${textData.questions.length} answered`;
}

function initReading() {
  $('btn-next-passage').addEventListener('click', () => {
    // Validate all answered
    const textIdx  = state.textOrder[state.currentTextIndex];
    const textData = APP_DATA.texts[textIdx];
    const missing  = textData.questions.filter(q => {
      return state.answers[`${textData.id}_${q.id}`] === undefined;
    });

    if (missing.length > 0) {
      showReadingError(`Please answer all ${missing.length} remaining question(s) before continuing.`);
      // Scroll to first unanswered
      const firstMissing = missing[0];
      const el = $(`q-block-${firstMissing.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('unanswered-shake');
      setTimeout(() => el.classList.remove('unanswered-shake'), 600);
      return;
    }
    clearReadingError();

    if (state.currentTextIndex < APP_DATA.texts.length - 1) {
      state.currentTextIndex++;
      renderReadingPassage();
      $('reading-panel').scrollTop = 0;
      $('questions-panel').scrollTop = 0;
    } else {
      renderPartB();
      show('part-b');
    }
  });
}

function showReadingError(msg) {
  let el = $('reading-error');
  if (!el) {
    el = document.createElement('p');
    el.id = 'reading-error';
    el.className = 'error-msg';
    $('btn-next-passage').insertAdjacentElement('beforebegin', el);
  }
  el.textContent = msg;
}
function clearReadingError() {
  const el = $('reading-error');
  if (el) el.remove();
}

// ── Part B
function renderPartB() {
  const container = $('part-b-container');
  container.innerHTML = '';

  APP_DATA.partB.dimensions.forEach(dim => {
    const section = document.createElement('div');
    section.className = 'likert-section';
    section.innerHTML = `
      <h3 class="dim-title">
        <span class="dim-code">${dim.code}</span>
        ${dim.name}
      </h3>
      <div class="likert-scale-header">
        <span class="likert-statement-col">Statement</span>
        <div class="likert-scale-labels">
          ${APP_DATA.partB.scale.map(s => `<span class="scale-num">${s.value}</span>`).join('')}
        </div>
      </div>`;

    dim.items.forEach(item => {
      const saved = state.partBAnswers[item.id];
      const row = document.createElement('div');
      row.className = 'likert-row';
      row.id = `likert-row-${item.id}`;
      row.innerHTML = `
        <span class="likert-statement">
          <span class="item-num">${item.id}.</span>
          ${item.text}
          ${item.reversed ? '<span class="reversed-badge">*</span>' : ''}
        </span>
        <div class="likert-radios">
          ${[1,2,3,4,5].map(v => `
            <label class="likert-option ${saved === v ? 'likert-selected' : ''}">
              <input type="radio" name="likert_${item.id}" value="${v}"
                ${saved === v ? 'checked' : ''}
                data-item-id="${item.id}">
              <span class="likert-circle">${v}</span>
            </label>
          `).join('')}
        </div>`;
      section.appendChild(row);
    });

    container.appendChild(section);
  });

  // Legend
  container.insertAdjacentHTML('beforeend', `
    <div class="scale-legend">
      ${APP_DATA.partB.scale.map(s => `
        <span><strong>${s.value}</strong> = ${s.label}</span>
      `).join('')}
      <br><span class="reversed-note">* Reverse-scored item</span>
    </div>`);

  // Listeners
  container.querySelectorAll('input[type=radio]').forEach(radio => {
    radio.addEventListener('change', e => {
      const id  = parseInt(e.target.dataset.itemId);
      const val = parseInt(e.target.value);
      state.partBAnswers[id] = val;
      container.querySelectorAll(`input[name="likert_${id}"]`).forEach(r => {
        r.closest('.likert-option').classList.toggle('likert-selected', r.checked);
      });
      $(`likert-row-${id}`).classList.remove('unanswered-shake');
    });
  });
}

function initPartB() {
  $('btn-submit').addEventListener('click', () => {
    // Validate all answered
    const allItems = APP_DATA.partB.dimensions.flatMap(d => d.items);
    const missing = allItems.filter(item => state.partBAnswers[item.id] === undefined);

    if (missing.length > 0) {
      $('part-b-error').textContent = `Please answer all ${missing.length} remaining item(s) before submitting.`;
      $('part-b-error').hidden = false;
      const firstMissing = missing[0];
      const el = $(`likert-row-${firstMissing.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('unanswered-shake');
        setTimeout(() => el.classList.remove('unanswered-shake'), 600);
      }
      return;
    }

    $('part-b-error').hidden = true;
    show('submitting');
    submitResults();
  });
}

/* ── SCORING ──────────────────────────────────────────────────── */
function calculateScores() {
  const scores = {
    byText: {},           // textId → { total, literal, inferential, tf, questions }
    partA: { total: 0, literal: 0, inferential: 0, tf: 0 },
    inclusive: { total: 0, count: 0 },
    traditional: { total: 0, count: 0 },
    partB: { total: 0, d1: 0, d2: 0, d3: 0 },
    textOrder: state.textOrder.map(i => APP_DATA.texts[i].id),
    responses: {}         // all raw answers for export
  };

  // Part A
  APP_DATA.texts.forEach(text => {
    let textScore = 0, litScore = 0, infScore = 0, tfScore = 0;
    const qResults = [];

    text.questions.forEach(q => {
      const key = `${text.id}_${q.id}`;
      const ans = state.answers[key];
      const correct = q.type === 'mcq'
        ? ans === ['a','b','c','d'][q.answer]
        : ans === q.answer;

      scores.responses[`A_T${text.id}_Q${q.id}`] = ans !== undefined
        ? (q.type === 'mcq' ? ans : (ans ? 'T' : 'F'))
        : '';

      if (correct) {
        textScore++;
        if (q.dimension === 'literal')     litScore++;
        else if (q.dimension === 'inferential') infScore++;
        if (q.type === 'tf')               tfScore++;
      }
      qResults.push({ qId: q.id, ans, correct, dimension: q.dimension, type: q.type });
    });

    scores.byText[text.id] = { total: textScore, literal: litScore, inferential: infScore, tf: tfScore, questions: qResults, type: text.type };
    scores.partA.total     += textScore;
    scores.partA.literal   += litScore;
    scores.partA.inferential += infScore;
    scores.partA.tf        += tfScore;

    if (text.type === 'inclusive') {
      scores.inclusive.total += textScore;
      scores.inclusive.count++;
    } else {
      scores.traditional.total += textScore;
      scores.traditional.count++;
    }
  });

  // Part B
  APP_DATA.partB.dimensions.forEach(dim => {
    let dimScore = 0;
    dim.items.forEach(item => {
      let val = state.partBAnswers[item.id] || 0;
      if (item.reversed) val = 6 - val; // reverse-score
      dimScore += val;
      scores.responses[`B_Q${item.id}`] = state.partBAnswers[item.id] || '';
    });
    scores.partB[`d${dim.id}`] = dimScore;
    scores.partB.total += dimScore;
  });

  // Performance levels
  scores.partA.level = getLevel(APP_DATA.scoring.partA.levels, scores.partA.total);
  scores.partB.level = getLevel(APP_DATA.scoring.partB.levels, scores.partB.total);

  return scores;
}

function getLevel(levels, score) {
  return levels.find(l => score >= l.min && score <= l.max) || levels[levels.length - 1];
}

/* ── SUBMIT ───────────────────────────────────────────────────── */
async function submitResults() {
  state.scores = calculateScores();
  saveToLocalStorage();

  const payload = buildPayload();

  try {
    if (SHEETS_URL && SHEETS_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      await fetch(SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      $('submit-status').textContent = 'Results saved successfully.';
    } else {
      $('submit-status').textContent = 'Google Sheets not configured — results saved locally.';
    }
  } catch (err) {
    console.warn('Sheets submission failed:', err);
    $('submit-status').textContent = 'Could not connect to server — results saved locally.';
  }

  renderResults();
  show('results');
}

function buildPayload() {
  const s = state.scores;
  const payload = {
    timestamp:     new Date().toISOString(),
    name:          state.student.name,
    grade:         state.student.grade,
    date:          state.student.date,
    gender:        state.student.gender,
    text_order:    s.textOrder.join(','),

    // Part A totals
    partA_total:        s.partA.total,
    partA_literal:      s.partA.literal,
    partA_inferential:  s.partA.inferential,
    partA_tf:           s.partA.tf,
    partA_level:        s.partA.level.label,

    // Per-text scores
    text1_score: s.byText[1]?.total ?? '',
    text2_score: s.byText[2]?.total ?? '',
    text3_score: s.byText[3]?.total ?? '',
    text4_score: s.byText[4]?.total ?? '',
    text5_score: s.byText[5]?.total ?? '',

    // Language type comparison
    inclusive_total:    s.inclusive.total,
    inclusive_avg:      s.inclusive.count ? (s.inclusive.total / s.inclusive.count).toFixed(2) : '',
    traditional_total:  s.traditional.total,
    traditional_avg:    s.traditional.count ? (s.traditional.total / s.traditional.count).toFixed(2) : '',

    // Part B
    partB_d1:    s.partB.d1,
    partB_d2:    s.partB.d2,
    partB_d3:    s.partB.d3,
    partB_total: s.partB.total,
    partB_level: s.partB.level.label,

    // All raw responses
    ...s.responses
  };
  return payload;
}

function saveToLocalStorage() {
  try {
    const records = JSON.parse(localStorage.getItem('rcl_records') || '[]');
    records.push(buildPayload());
    localStorage.setItem('rcl_records', JSON.stringify(records));
  } catch (e) { /* ignore */ }
}

/* ── RESULTS ─────────────────────────────────────────────────── */
function renderResults() {
  const s = state.scores;

  // Student name in header
  const nameEl = $('res-student-name');
  if (nameEl) nameEl.textContent = `${state.student.name} · ${state.student.grade} · ${state.student.date}`;

  // Part A overall
  $('res-partA-score').textContent = `${s.partA.total} / 50`;
  $('res-partA-level').textContent = s.partA.level.label;
  $('res-partA-desc').textContent  = s.partA.level.descriptor;
  $('res-partA-bar').style.width   = (s.partA.total / 50 * 100) + '%';
  $('res-partA-bar').style.background = s.partA.level.color;

  // Dimension breakdown
  $('res-literal').textContent     = `${s.partA.literal} / 15`;
  $('res-inferential').textContent = `${s.partA.inferential} / 15`;
  $('res-tf').textContent          = `${s.partA.tf} / 20`;

  // Per-text table
  const tbody = $('res-text-tbody');
  tbody.innerHTML = '';
  state.textOrder.forEach((tIdx, pos) => {
    const text = APP_DATA.texts[tIdx];
    const ts   = s.byText[text.id];
    const lv   = getLevel(APP_DATA.scoring.partA.perText, ts.total);
    const tr   = document.createElement('tr');
    tr.innerHTML = `
      <td>Passage ${pos + 1}</td>
      <td>${text.topic}</td>
      <td><span class="type-badge type-${text.type}">${text.type === 'inclusive' ? 'Inclusive' : 'Traditional'}</span></td>
      <td>${ts.literal}/3</td>
      <td>${ts.inferential}/3</td>
      <td>${ts.tf}/4</td>
      <td class="score-cell">${ts.total}/10</td>
      <td><span class="level-badge" style="color:${s.partA.level.color}">${lv.label}</span></td>`;
    tbody.appendChild(tr);
  });

  // Language comparison
  const incAvg = s.inclusive.count ? (s.inclusive.total / s.inclusive.count).toFixed(1) : 'N/A';
  const traAvg = s.traditional.count ? (s.traditional.total / s.traditional.count).toFixed(1) : 'N/A';
  $('res-inclusive-avg').textContent   = `${incAvg} / 10`;
  $('res-traditional-avg').textContent = `${traAvg} / 10`;
  $('res-inc-bar').style.width  = (s.inclusive.total / (s.inclusive.count * 10) * 100) + '%';
  $('res-tra-bar').style.width  = (s.traditional.total / (s.traditional.count * 10) * 100) + '%';

  // Part B
  $('res-partB-score').textContent = `${s.partB.total} / 110`;
  $('res-partB-level').textContent = s.partB.level.label;
  $('res-partB-desc').textContent  = s.partB.level.descriptor;
  $('res-partB-bar').style.width   = (s.partB.total / 110 * 100) + '%';
  $('res-partB-bar').style.background = s.partB.level.color;
  $('res-d1').textContent = `${s.partB.d1} / 35`;
  $('res-d2').textContent = `${s.partB.d2} / 40`;
  $('res-d3').textContent = `${s.partB.d3} / 35`;

  // Download button
  $('btn-download').addEventListener('click', downloadCSV);
}

/* ── CSV DOWNLOAD ─────────────────────────────────────────────── */
function downloadCSV() {
  const payload = buildPayload();
  const headers = Object.keys(payload);
  const values  = headers.map(h => {
    const v = payload[h];
    return typeof v === 'string' && v.includes(',') ? `"${v}"` : v;
  });
  const csv = [headers.join(','), values.join(',')].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `RCL_${state.student.name.replace(/\s+/g,'_')}_${state.student.date}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ── INIT ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initWelcome();
  initStudentInfo();
  initInstructions();
  initReading();
  initPartB();
  show('welcome');
});
