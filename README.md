# The Codex · Interview Mastery

Flashcard and DSA practice tool for technical interviews. Runs entirely in the browser — no server, no build step.

## Project structure

```
interview/
├── index.html          — Main Q&A page
├── data-browser.js     — Q&A data
├── dsa.html            — DSA problems page
├── dsa-browser.js      — DSA data (46 problems, cloned from Next.js build)
└── additions/
    └── blockchain.js   — 21 Blockchain questions (hand-written, not in the clone)
```

## Q&A page (`index.html`)

**3 000+ questions** across 8 groups:

| Group | Key topics |
|---|---|
| Frontend | HTML, CSS, JavaScript, TypeScript, React, Next.js, Vue.js, Angular, React Native |
| Mobile | Flutter, Dart, Kotlin, Android, Jetpack Compose |
| Backend | Node.js, NestJS, Golang, Java, Spring Boot, PHP, Laravel, C#, Python, FastAPI, Django, Ruby, C++ |
| Database & Messaging | Database, PostgreSQL, MongoDB, Redis, Kafka, RabbitMQ |
| Infrastructure | Docker & Kubernetes, CI/CD, AWS & Cloud, Git, Build Tools |
| Computer Science | System Design, Network, OS, DSA, Design Patterns, Trade-offs |
| General | Career, Performance, Security, Testing, SEO, AI Engineering |
| Blockchain | Blockchain Fundamentals, Smart Contracts, DeFi, Web3, Cryptography, NFT, Layer 2 |

**Features:**
- Filter by category, level (Beginner / Intermediate / Advanced), and language (VI / EN)
- Full-text search
- Mark questions as mastered — persisted in localStorage
- Filter to show only unmastered questions
- Dark / light theme
- Keyboard navigation in modal (← →, Esc)

## DSA page (`dsa.html`)

**46 problems** across 12 patterns:

`greedy` · `two-pointer` · `sliding-window` · `binary-search` · `hash-map` · `stack` · `linked-list` · `bfs` · `dfs` · `dp-1d` · `backtracking` · `intervals`

Each problem opens a modal with up to **6 tabs**:

| Tab | Content |
|---|---|
| Problem | Problem statement + Vietnamese notes |
| Brute Force | Code + Big-O + why it needs improvement *(42/46 problems)* |
| Optimal | Optimized code + Big-O + key insight |
| Walkthrough | Step-by-step trace with variable state |
| Edge Cases | Corner cases to watch out for |
| Sources | Reference links |

> **Language note:** only `title` has an English translation; all modal content is in Vietnamese.

## Updating data

`data-browser.js` and `dsa-browser.js` are periodically cloned from the Next.js build (TURBOPACK bundle).

### Update Q&A (`data-browser.js`)

```bash
# Place the new build file at Clone/data.js (TURBOPACK format), then extract + merge with blockchain:
{
  printf 'var INTERVIEW_DATA = [\n'
  sed -n '7,<LAST_ITEM_LINE>p' Clone/data.js
  printf '\n'
  sed -n '<BLOCKCHAIN_START>,<BLOCKCHAIN_END>p' data-browser.js
  printf '    ].sort((a, b) => a.id - b.id);\n'
} > data-browser.js
```

> `additions/blockchain.js` is unaffected — it loads via a separate `<script>` tag and appends itself to `INTERVIEW_DATA` at runtime.

### Update DSA (`dsa-browser.js`)

```bash
# Place the new build file at Clone/dsa.js, then extract the problems array (lines 8 to the line before '], e = ['):
{
  printf 'var DSA_DATA = [\n'
  sed -n '8,<LAST_PROBLEM_LINE>p' Clone/dsa.js
  printf '];\n'
} > dsa-browser.js
```

### Adding custom content (additions)

Create a new file in `additions/`, then add a `<script>` tag in `index.html` after `data-browser.js`. Standard pattern:

```js
;(function () {
  var MY_DATA = [ /* ... */ ];
  if (typeof INTERVIEW_DATA !== 'undefined') {
    INTERVIEW_DATA = INTERVIEW_DATA.concat(MY_DATA).sort(function (a, b) { return a.id - b.id; });
  }
})();
```
