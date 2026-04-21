# English Reading Comprehension Assessment
**Effects of Inclusive Language on Reading Comprehension**  
Universidad Nacional de Chimborazo · Bachillerato Level

---

## What this app does

A professional web application for evaluating reading comprehension in English.
Students read 5 passages (mix of inclusive and traditional language, presented in random order) and answer 10 questions each, then complete a 22-item Likert perception questionnaire. Results are automatically saved to Google Sheets.

---

## Project Structure

```
├── index.html                   Main application
├── css/
│   └── style.css                IELTS-inspired styles
├── js/
│   ├── data.js                  All texts, questions, answer keys, scoring scales
│   └── app.js                   Application logic and scoring
└── google-apps-script/
    └── Code.gs                  Google Apps Script backend (paste into script.google.com)
```

---

## Setup: Google Sheets Integration

### Step 1 — Create the Apps Script Web App

1. Go to [script.google.com](https://script.google.com)
2. Click **New project**
3. Delete any existing code and paste the contents of `google-apps-script/Code.gs`
4. Click **Deploy → New deployment**
5. Choose **Web App** as the type
6. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
7. Click **Deploy** and copy the Web App URL

### Step 2 — Configure the app

Open `js/app.js` and replace line 5:
```js
const SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```
with:
```js
const SHEETS_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
```

---

## Setup: Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `reading-comprehension-assessment`)
2. Push all files to the `main` branch
3. Go to **Settings → Pages**
4. Set **Source** to `main` branch, `/ (root)` folder
5. Click **Save** — the app will be live at `https://YOUR_USERNAME.github.io/reading-comprehension-assessment/`

### Quick deploy (Git commands)
```bash
git init
git add .
git commit -m "Initial commit – Reading Comprehension Assessment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

---

## Instrument Structure

| Text | Language Type | Topic |
|------|--------------|-------|
| Text 1 | Inclusive (they/their) | Equality in the Classroom |
| Text 2 | Traditional (he/his) | Equality in the Classroom |
| Text 3 | Inclusive (they/their) | Career Choices and Identity |
| Text 4 | Traditional (he or she / his or her) | Career Choices and Identity |
| Text 5 | Inclusive (they/their) | Language and Belonging in Schools |

**Randomization:** All 5 texts are always presented, but the order is randomized per student session to control for order effects.

## Scoring

### Part A — Reading Comprehension (50 points)
| Level | Score | Descriptor |
|-------|-------|------------|
| Excellent | 45–50 | Outstanding reading comprehension |
| Good | 35–44 | Satisfactory reading comprehension |
| Acceptable | 25–34 | Basic reading comprehension |
| Needs Improvement | 15–24 | Limited reading comprehension |
| Insufficient | 0–14 | Very limited reading comprehension |

### Part B — Likert Questionnaire (110 points)
- Dimension 1 (items 1–7): Perception of inclusive language — max 35 pts
- Dimension 2 (items 8–15): Comprehension and language type — max 40 pts *(item 9 reverse-scored)*
- Dimension 3 (items 16–22): Attitudes toward inclusive language — max 35 pts

---

## Data Saved to Google Sheets

Each submission saves one row with:
- Student name, grade, date, gender
- Text presentation order (randomized sequence)
- Part A: total score, literal/inferential/T/F breakdown
- Score per text (Text 1–5 by original ID)
- Average score on inclusive vs. traditional texts
- Part B: scores per dimension and total
- All individual question responses (A_T1_Q1 … B_Q22)

---

*Instrument designed for research purposes — Effects of Inclusive Language on Reading Comprehension — Bachillerato Level*
