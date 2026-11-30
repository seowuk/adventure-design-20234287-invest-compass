# 투자 나침반 (invest-compass) 전체 코드

생성일: 2026-11-10 · 파일 88개 · 제외: node_modules, dist, package-lock.json, 이미지·PDF, docs 문서

## 목차

- [package.json](#package-json)
- [vite.config.js](#vite-config-js)
- [.oxlintrc.json](#-oxlintrc-json)
- [.gitignore](#-gitignore)
- [index.html](#index-html)
- [.github/workflows/update-market.yml](#-github-workflows-update-market-yml)
- [public/money.html](#public-money-html)
- [scripts/update-market.mjs](#scripts-update-market-mjs)
- [scripts/update-rates.mjs](#scripts-update-rates-mjs)
- [src/App.css](#src-app-css)
- [src/App.jsx](#src-app-jsx)
- [src/components/BrandMark.jsx](#src-components-brandmark-jsx)
- [src/components/HomeContext.js](#src-components-homecontext-js)
- [src/components/HomePlanCard.jsx](#src-components-homeplancard-jsx)
- [src/components/Onboarding.jsx](#src-components-onboarding-jsx)
- [src/components/PlanCard.jsx](#src-components-plancard-jsx)
- [src/components/QuickMenu.jsx](#src-components-quickmenu-jsx)
- [src/components/Summary.jsx](#src-components-summary-jsx)
- [src/components/TabBar.jsx](#src-components-tabbar-jsx)
- [src/components/TopBar.jsx](#src-components-topbar-jsx)
- [src/components/Why.jsx](#src-components-why-jsx)
- [src/data/accounts.js](#src-data-accounts-js)
- [src/data/brokers.js](#src-data-brokers-js)
- [src/data/dividend.js](#src-data-dividend-js)
- [src/data/extras.js](#src-data-extras-js)
- [src/data/fundQuestions.jsx](#src-data-fundquestions-jsx)
- [src/data/global.js](#src-data-global-js)
- [src/data/glossary.js](#src-data-glossary-js)
- [src/data/portfolio.js](#src-data-portfolio-js)
- [src/data/questions.js](#src-data-questions-js)
- [src/data/realMarkets.js](#src-data-realmarkets-js)
- [src/data/recommendations.js](#src-data-recommendations-js)
- [src/data/results.jsx](#src-data-results-jsx)
- [src/index.css](#src-index-css)
- [src/lib/accounts.js](#src-lib-accounts-js)
- [src/lib/backup.js](#src-lib-backup-js)
- [src/lib/budget.js](#src-lib-budget-js)
- [src/lib/checkin.js](#src-lib-checkin-js)
- [src/lib/checklist.js](#src-lib-checklist-js)
- [src/lib/design.js](#src-lib-design-js)
- [src/lib/diagnosis.js](#src-lib-diagnosis-js)
- [src/lib/format.js](#src-lib-format-js)
- [src/lib/goal.js](#src-lib-goal-js)
- [src/lib/ledger.js](#src-lib-ledger-js)
- [src/lib/liveMarket.js](#src-lib-livemarket-js)
- [src/lib/marketHours.js](#src-lib-markethours-js)
- [src/lib/money.js](#src-lib-money-js)
- [src/lib/month.js](#src-lib-month-js)
- [src/lib/plan.js](#src-lib-plan-js)
- [src/lib/planImage.js](#src-lib-planimage-js)
- [src/lib/portfolio.js](#src-lib-portfolio-js)
- [src/lib/rates.js](#src-lib-rates-js)
- [src/lib/retro.js](#src-lib-retro-js)
- [src/lib/review.js](#src-lib-review-js)
- [src/lib/router.js](#src-lib-router-js)
- [src/lib/scenario.js](#src-lib-scenario-js)
- [src/lib/sim.js](#src-lib-sim-js)
- [src/lib/status.js](#src-lib-status-js)
- [src/lib/storage.js](#src-lib-storage-js)
- [src/main.jsx](#src-main-jsx)
- [src/screens/Account.jsx](#src-screens-account-jsx)
- [src/screens/Brokers.jsx](#src-screens-brokers-jsx)
- [src/screens/Budget.jsx](#src-screens-budget-jsx)
- [src/screens/Calculator.css](#src-screens-calculator-css)
- [src/screens/Calculator.jsx](#src-screens-calculator-jsx)
- [src/screens/Dividend.jsx](#src-screens-dividend-jsx)
- [src/screens/Extras.jsx](#src-screens-extras-jsx)
- [src/screens/Feedback.jsx](#src-screens-feedback-jsx)
- [src/screens/Global.jsx](#src-screens-global-jsx)
- [src/screens/Goal.jsx](#src-screens-goal-jsx)
- [src/screens/Hub.jsx](#src-screens-hub-jsx)
- [src/screens/Learn.jsx](#src-screens-learn-jsx)
- [src/screens/Money.jsx](#src-screens-money-jsx)
- [src/screens/Plan.jsx](#src-screens-plan-jsx)
- [src/screens/PortfolioCheck.jsx](#src-screens-portfoliocheck-jsx)
- [src/screens/Quiz.jsx](#src-screens-quiz-jsx)
- [src/screens/Rates.jsx](#src-screens-rates-jsx)
- [src/screens/Result.jsx](#src-screens-result-jsx)
- [src/screens/Retro.jsx](#src-screens-retro-jsx)
- [src/screens/Review.jsx](#src-screens-review-jsx)
- [src/screens/Sim.jsx](#src-screens-sim-jsx)
- [src/screens/Start.jsx](#src-screens-start-jsx)
- [src/screens/Tools.css](#src-screens-tools-css)
- [src/screens/Track.jsx](#src-screens-track-jsx)
- [src/screens/Words.jsx](#src-screens-words-jsx)
- [src/theme-mono.css](#src-theme-mono-css)
- [src/theme-night.css](#src-theme-night-css)
- [src/theme.css](#src-theme-css)

## package.json
<a id="package-json"></a>

```json
{
  "name": "invest-compass",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "recharts": "^3.10.1"
  },
  "devDependencies": {
    "@types/react": "^19.2.18",
    "@types/react-dom": "^19.2.7",
    "@vitejs/plugin-react": "^6.1.1",
    "oxlint": "^1.81.0",
    "vite": "^8.3.0"
  }
}
```

## vite.config.js
<a id="vite-config-js"></a>

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 포트를 5173으로 고정. 이미 쓰는 중이면 다른 번호로 몰래 넘어가지 않고 멈춘다
  // (브라우저 기록은 주소마다 따로라, 번호가 바뀌면 기록이 사라진 것처럼 보인다)
  server: { port: 5173, strictPort: true },
})
```

## .oxlintrc.json
<a id="-oxlintrc-json"></a>

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

## .gitignore
<a id="-gitignore"></a>

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
# 환경 변수 (API 키 등, 절대 올리지 않음)
.env
.env.*
!.env.example

# 작업 중 받은 압축 파일
*.zip
```

## index.html
<a id="index-html"></a>

```html
<!doctype html>
<html lang="ko" data-design="night">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <!-- Pretendard 폰트 (CSS의 @import 대신 여기서 불러와 조금 더 빨리 표시) -->
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
    <link
      rel="stylesheet"
      as="style"
      crossorigin
      href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
    />
    <!-- 제목의 명조 부분 (Noto Serif KR, OFL 라이선스) -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500&display=swap" />
    <title>투자 나침반</title>
    <meta name="description" content="종목은 고르지 않습니다. 방향만 알려드립니다. 6문항 1분 투자 성향 진단부터 복리 계산기, 계좌 안내, 해외 투자까지." />
    <meta name="theme-color" content="#3346f5" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

    <!-- 카톡·페이스북 등 링크 미리보기 (사이트 주소가 바뀌면 아래 두 주소도 함께 바꾼다) -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="투자 나침반" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:title" content="투자 나침반" />
    <meta property="og:description" content="종목은 고르지 않습니다. 방향만 알려드립니다. 6문항, 1분이면 끝나는 투자 성향 진단." />
    <meta property="og:url" content="https://dazzling-profiterole-79b3a6.netlify.app/" />
    <meta property="og:image" content="https://dazzling-profiterole-79b3a6.netlify.app/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="투자 나침반: 종목은 고르지 않습니다. 방향만 알려드립니다." />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <!-- Netlify Forms 인식용 숨은 폼 (앱 평가 화면이 같은 이름으로 전송) -->
    <form name="feedback" data-netlify="true" netlify-honeypot="bot-field" hidden>
      <input type="hidden" name="form-name" value="feedback" />
      <input type="text" name="rating" />
      <input type="text" name="helpful" />
      <input type="text" name="confusing" />
      <textarea name="lacking"></textarea>
      <textarea name="regret"></textarea>
      <textarea name="wish"></textarea>
      <input type="text" name="bot-field" />
    </form>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## .github/workflows/update-market.yml
<a id="-github-workflows-update-market-yml"></a>

```yaml
# 코스피 데이터 자동 갱신
# 평일 오후 2시·7시(한국 시간)에 실행. Actions 탭에서 "Run workflow"로 바로 실행할 수도 있다.
name: 시장 데이터 갱신 (코스피 · 예적금 금리)

on:
  schedule:
    # 공공데이터포털은 전 영업일 종가를 다음 영업일 오후에 올린다.
    # 올라온 직후(14시)에 한 번, GitHub 실행이 밀리거나 실패할 때를 대비해 19시에 한 번 더 (바뀐 게 없으면 저장하지 않음)
    - cron: '0 5 * * 1-5' # 월~금 05:00 UTC = 14:00 KST
    - cron: '0 10 * * 1-5' # 월~금 10:00 UTC = 19:00 KST
  workflow_dispatch: {}

permissions:
  contents: write

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: 공공데이터포털에서 코스피 받기
        env:
          DATA_GO_KR_KEY: ${{ secrets.DATA_GO_KR_KEY }}
        run: node scripts/update-market.mjs
      - name: 금융감독원에서 예적금 금리 받기 (키가 없으면 건너뜀)
        # 금리 받기가 실패해도 코스피 저장은 계속한다
        continue-on-error: true
        env:
          FSS_API_KEY: ${{ secrets.FSS_API_KEY }}
        run: node scripts/update-rates.mjs
      - name: 바뀌었으면 저장 (Netlify 배포는 건너뜀)
        run: |
          git add public/data/*.json
          if git diff --cached --quiet; then
            echo "바뀐 데이터 없음"
            exit 0
          fi
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git commit -m "[skip netlify] 시장 데이터 갱신 $(date -u +%Y-%m-%d)"
          git push
```

## public/money.html
<a id="public-money-html"></a>

```html
<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#101222"><link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><title>투자 나침반 · 돈 관리 v6</title><style>
:root{color-scheme:dark;--bg:#101222;--panel:#1b1e34;--line:#343950;--ink:#f4f5ff;--muted:#b4bad2;--accent:#ffe083;--green:#8ee1ba;--red:#ffb3b7;--purple:#a99cff}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 "Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans KR","Malgun Gothic",sans-serif}button,input,select,textarea{font:inherit}button,a,input,select,textarea{touch-action:manipulation}button{cursor:pointer;min-height:44px;border:1px solid var(--line);border-radius:12px;padding:10px 15px;background:#252a44;color:var(--ink)}button:hover{border-color:var(--purple)}button:disabled{opacity:.5;cursor:not-allowed}button.primary{background:var(--accent);color:#252039;border-color:transparent;font-weight:750}button.quiet{background:transparent}button.danger{color:var(--red)}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}a{color:var(--accent)}header{border-bottom:1px solid var(--line);background:#151729}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:18px;padding-bottom:18px}.brand{display:flex;align-items:center;gap:10px;font-weight:800}.logo{background:#50457f;color:var(--accent);width:35px;height:35px;display:grid;place-items:center;border-radius:10px}.version{font-size:12px;color:var(--muted)}.wrap{max-width:1100px;margin:auto;padding:24px}.page{padding-bottom:120px}h1{font-size:30px;letter-spacing:-.035em;line-height:1.3;margin:8px 0 10px}h2{font-size:19px;margin:0 0 14px}h3{font-size:16px;margin:0 0 10px}p{margin:8px 0 16px}small,.muted{color:var(--muted)}small{font-size:13px}.eyebrow{font-size:13px;letter-spacing:.03em;color:var(--accent);font-weight:700}.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.between{justify-content:space-between}.stack{display:grid;gap:16px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:22px 0}.stat,.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:22px}.stat{padding:17px}.stat strong{display:block;font-size:23px;letter-spacing:-.035em;overflow-wrap:anywhere}.stat small{display:block;margin-bottom:7px}.num{font-variant-numeric:tabular-nums}.hero{background:linear-gradient(115deg,#302857,#1e233c);padding:26px;border-color:#645686}.hero h2{font-size:24px;margin:6px 0 12px}.hero .big{font-size:36px;font-weight:800;letter-spacing:-.04em}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}.note{border-left:3px solid var(--purple);background:#a99cff0d;padding:12px 15px;font-size:14px;color:var(--muted);border-radius:4px;margin:15px 0}.warn{border-color:var(--accent);color:var(--accent)}.error{color:var(--red)}.good{color:var(--green)}.tag{font-size:12px;padding:3px 8px;border-radius:999px;background:#ffffff0c;border:1px solid var(--line);color:var(--muted);white-space:nowrap}.progress{height:7px;border-radius:6px;background:#343951;overflow:hidden;margin:9px 0}.progress>i{display:block;height:100%;background:var(--purple);border-radius:6px}.progress>i.over{background:var(--red)}.fund{padding:16px 0;border-bottom:1px solid var(--line)}.fund:last-child{border-bottom:0}.fund strong{font-size:17px}.fund .amount{font-size:19px;font-weight:750}.fund small{display:block}.nav{position:fixed;bottom:0;left:0;right:0;z-index:20;display:flex;justify-content:center;background:#151729f5;border-top:1px solid var(--line);padding:7px 10px max(7px,env(safe-area-inset-bottom));backdrop-filter:blur(15px)}.nav button{width:min(25%,170px);background:none;border:0;border-radius:10px;color:var(--muted);display:grid;justify-items:center;gap:2px;padding:7px}.nav button svg{width:21px;height:21px}.nav button.active{color:var(--accent);background:#ffe0830b}.nav span{font-size:13px}.tabs{display:flex;gap:7px;overflow:auto;margin:22px 0;padding:3px}.tabs button{white-space:nowrap}.tabs .active{color:var(--accent);border-color:var(--accent);background:#ffe0830b}input,select,textarea{background:#101426;color:var(--ink);border:1px solid #515875;border-radius:10px;padding:11px 12px;width:100%;min-height:46px;font-size:16px}textarea{resize:vertical;min-height:85px}input[type=month]{width:170px}input[type=checkbox]{width:20px;min-height:20px}label{font-size:14px;color:var(--muted);display:grid;gap:7px;margin-bottom:14px}label .num{text-align:right}select{max-width:100%}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.form-grid .full{grid-column:1/-1}dialog{border:1px solid var(--line);border-radius:20px;background:var(--panel);color:var(--ink);width:min(610px,calc(100% - 24px));max-height:90dvh;padding:24px}dialog::backdrop{background:#050611b8;backdrop-filter:blur(4px)}dialog .actions{justify-content:flex-end}.list{list-style:none;margin:0;padding:0}.tx{display:grid;grid-template-columns:1fr auto;gap:10px;padding:16px 0;border-bottom:1px solid var(--line)}.tx:last-child{border-bottom:0}.tx .value{text-align:right;font-weight:750}.tx .edit{min-height:32px;padding:3px 9px;font-size:12px;margin-top:5px}.tx small{display:block}.empty{text-align:center;padding:34px 18px;color:var(--muted)}.empty strong{display:block;color:var(--ink);font-size:19px;margin-bottom:8px}.tool{display:flex;justify-content:space-between;align-items:center;gap:15px;width:100%;text-align:left;margin-bottom:8px;padding:16px}.tool small{display:block;font-weight:400;margin-top:2px}.splitline{border:0;border-top:1px solid var(--line);margin:20px 0}.toast{position:fixed;bottom:100px;left:50%;transform:translateX(-50%);z-index:100;max-width:calc(100% - 24px);width:max-content;padding:13px 18px;background:#f1edff;color:#20213b;border-radius:12px;box-shadow:0 10px 40px #0008}.toast button{background:#302a4d;color:white;margin-left:12px;min-height:35px;padding:4px 10px}.banner{padding:12px 20px;background:#5d3938;color:white}.hide,[hidden]{display:none!important}.inline-input{max-width:160px}.footer{font-size:12px;color:var(--muted);margin:24px 0}.legacy{width:100%;height:76dvh;border:1px solid var(--line);border-radius:16px;background:#191234}.checkline{display:flex;align-items:flex-start;gap:10px;margin:8px 0}.checkline label{display:block;margin:0}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:12px 10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}th:first-child,td:first-child{text-align:left}.mobile-hide{display:block}@media(max-width:700px){.wrap{padding:18px}.grid{grid-template-columns:1fr}.stats{grid-template-columns:1fr 1fr;gap:9px}.stat{padding:15px}.stat strong{font-size:21px}h1{font-size:27px}.card{padding:18px}.hero .big{font-size:30px}.form-grid{grid-template-columns:1fr}.form-grid .full{grid-column:auto}.mobile-hide{display:none}header .wrap{padding:14px 18px}.page{padding-bottom:120px}.version{font-size:11px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.lesson h3{font-size:16px;margin:20px 0 10px}.lesson .steps{margin:14px 0;padding-left:22px;display:grid;gap:10px}.lesson .steps strong,.lesson .compare strong{display:block}.lesson .steps li::marker{color:var(--accent);font-weight:700}.lesson .compare{display:grid;gap:10px}.lesson .compare li{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid var(--line);border-radius:12px}.lesson .compare small{color:var(--muted)}.lesson .tag.ok{color:var(--green);border-color:#8ee1ba55}.lesson a{color:var(--accent)}</style></head><body><div id="banner" class="banner" role="status" hidden></div><header><div class="wrap"><div class="brand"><span class="logo" aria-hidden="true">◈</span><span>투자 나침반 <span class="version">돈 관리 v6</span></span></div><span id="save-status" class="tag" aria-live="polite">기기에 저장</span></div></header><main id="main" class="wrap page"></main><nav id="nav" class="nav" aria-label="주요 메뉴"></nav><dialog id="dialog" aria-labelledby="modal-title"></dialog><div id="toast" class="toast" role="status" aria-live="polite" hidden></div><input id="import-file" type="file" accept=".json,application/json" hidden><script>
'use strict';
const KEY='invest-compass:v6', ROLLBACK='invest-compass:v6-before-restore', BK='invest-compass:v6-backup-status';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const ym=d=>d.slice(0,7), endOf=m=>{const [y,n]=m.split('-').map(Number);return `${m}-${new Date(y,n,0).getDate()}`}, uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const money=n=>Math.round(n).toLocaleString('ko-KR')+'원', pct=(n,d)=>d?Math.round(n/d*100):0;
const monthOK=m=>typeof m==='string'&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(m);
const dateOK=d=>typeof d==='string'&&/^20\d{2}-(0[1-9]|1[0-2])-\d{2}$/.test(d)&&d.slice(8)>='01'&&d<=endOf(d.slice(0,7));
const amtOK=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e12;
const CATS={food:'식비',housing:'주거·관리비',transport:'교통',telecom:'통신·구독',insurance:'보험',health:'건강',fun:'여가·쇼핑',event:'경조사',living:'생활용품',loan:'대출 상환',etc:'기타'};
const TYPES={income:'수입',transfer:'분배·이동',expense:'지출',refund:'환불'};
const KIND={long:'장기 저축·투자',reserve:'비상금',sinking:'예정 지출 적립'};
const SEEDS=[['emergency','비상금','reserve'],['deposit','적금','long'],['savings','예금','long'],['invest','투자','long'],['pension','연금저축','long'],['event','경조사비','sinking']];
function fresh(){return{version:6,revision:0,updatedAt:new Date().toISOString(),startDate:ym(today())+'-01',openingCash:0,funds:SEEDS.map(([id,name,kind])=>({id,name,kind,opening:0,target:0,deadline:'',place:''})),transactions:[],plans:{},reviews:{},archive:{},migration:null}}
function assert(b,msg){if(!b)throw Error(msg)}
function validate(d){
 assert(d&&d.version===6&&Number.isSafeInteger(d.revision)&&d.revision>=0,'지원하지 않는 데이터 버전입니다.');assert(dateOK(d.startDate)&&amtOK(d.openingCash),'기준일 또는 시작 잔액이 올바르지 않습니다.');
 assert(typeof d.updatedAt==='string'&&Number.isFinite(Date.parse(d.updatedAt)),'저장 시각이 올바르지 않습니다.');
 assert(Array.isArray(d.funds)&&d.funds.length<=50,'목적 항목은 50개까지 사용할 수 있습니다.');let ids=new Set(['cash']);
 for(const f of d.funds){assert(f&&typeof f.id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(f.id)&&!ids.has(f.id),'목적 ID가 중복되거나 올바르지 않습니다.');ids.add(f.id);assert(typeof f.name==='string'&&f.name.trim().length>0&&f.name.length<=40&&Object.hasOwn(KIND,f.kind),'목적 이름 또는 유형을 확인하세요.');assert(amtOK(f.opening)&&amtOK(f.target)&&typeof f.place==='string'&&f.place.length<=100&&(f.deadline===''||monthOK(f.deadline)),'목적 잔액 또는 목표 정보를 확인하세요.');}
 assert(Array.isArray(d.transactions)&&d.transactions.length<=20000,'거래는 최대 20,000개까지 지원합니다.');let txids=new Set();
 for(const t of d.transactions){assert(t&&typeof t.id==='string'&&t.id.length<=100&&!txids.has(t.id),'거래 ID를 확인하세요.');txids.add(t.id);assert(dateOK(t.date)&&t.date>=d.startDate&&amtOK(t.amount)&&t.amount>0&&Object.hasOwn(TYPES,t.type),'거래 날짜·유형·금액을 확인하세요.');assert(typeof t.memo==='string'&&t.memo.length<=500&&typeof t.category==='string'&&t.category.length<=40,'거래 메모·분류를 확인하세요.');if(t.type==='transfer')assert(ids.has(t.from)&&ids.has(t.to)&&t.from!==t.to,'이동 출발지와 목적지를 확인하세요.');else if(t.type==='expense')assert(ids.has(t.from)&&t.to===null&&Object.hasOwn(CATS,t.category),'지출 출처·분류를 확인하세요.');else assert(t.from===null&&ids.has(t.to)&&(t.type==='income'||Object.hasOwn(CATS,t.category)),'수입·환불 목적지를 확인하세요.');}
 for(const key of ['plans','reviews','archive'])assert(d[key]&&typeof d[key]==='object'&&!Array.isArray(d[key]),key+' 구조를 확인하세요.');
 assert(Object.keys(d.plans).length<=1200,'계획 기간이 너무 깁니다.');for(const [m,p]of Object.entries(d.plans)){assert(monthOK(m)&&p&&amtOK(p.income)&&p.funds&&p.limits&&typeof p.funds==='object'&&typeof p.limits==='object'&&!Array.isArray(p.funds)&&!Array.isArray(p.limits),'월별 계획을 확인하세요.');for(const [id,v]of Object.entries(p.funds))assert(id!=='cash'&&ids.has(id)&&amtOK(v),'분배 계획을 확인하세요.');for(const [id,v]of Object.entries(p.limits))assert(Object.hasOwn(CATS,id)&&amtOK(v),'지출 예산을 확인하세요.');}
 for(const [m,v]of Object.entries(d.reviews))assert(monthOK(m)&&typeof v==='string'&&v.length<=2000,'회고 내용을 확인하세요.');
 for(const [k,v]of Object.entries(d.archive))assert(k.startsWith('invest-compass:')&&typeof v==='string'&&v.length<=3000000,'이전 자료 형식을 확인하세요.');return d;
}
function balances(d,until){const b={cash:d.openingCash};for(const f of d.funds)b[f.id]=f.opening;if(until<d.startDate){for(const k in b)b[k]=0;return b}for(const t of d.transactions){if(t.date>until)continue;if(t.from)b[t.from]-=t.amount;if(t.to)b[t.to]+=t.amount}return b}
function summary(d,m){const ts=d.transactions.filter(t=>ym(t.date)===m), net={};let income=0,spent=0,refund=0,byCat={};for(const t of ts){if(t.type==='income')income+=t.amount;if(t.type==='expense'){spent+=t.amount;byCat[t.category]=(byCat[t.category]||0)+t.amount}if(t.type==='refund'){refund+=t.amount;byCat[t.category]=(byCat[t.category]||0)-t.amount}if(t.type==='transfer'){if(t.to!=='cash')net[t.to]=(net[t.to]||0)+t.amount;if(t.from!=='cash')net[t.from]=(net[t.from]||0)-t.amount}}
 const plan=d.plans[m]||{income:0,funds:{},limits:{}},b=balances(d,endOf(m));let planned=0,achieved=0,pending=0;for(const f of d.funds){const p=plan.funds[f.id]||0,n=net[f.id]||0;planned+=p;achieved+=Math.min(p,Math.max(0,n));pending+=Math.max(0,p-n)}return{ts,net,income,spent,refund,byCat,plan,b,planned,achieved,pending,unassigned:b.cash-pending,total:Object.values(b).reduce((a,b)=>a+b,0)}}
let state,raw=null,blocked=false,storeError='',demo=false,active=ym(today()),section='ledger',filterType='',filterCat='',query='',undo=null,toastTimer;
try{raw=localStorage.getItem(KEY);state=raw?validate(JSON.parse(raw)):fresh()}catch(e){state=fresh();blocked=true;storeError='기존 저장값을 읽지 못했습니다. 덮어쓰지 않았습니다. 설정에서 원시 데이터 백업 후 정상 백업을 가져오세요. '+e.message}
function toast(msg,action){clearTimeout(toastTimer);$('#toast').innerHTML=esc(msg)+(action?'<button id="undo">되돌리기</button>':'');$('#toast').hidden=false;if(action)$('#undo').onclick=action;toastTimer=setTimeout(()=>$('#toast').hidden=true,7000)}
function save(next,{restore=false}={}){try{validate(next);if(demo){state=next;render();return true}if(blocked&&!restore)throw Error('저장이 잠겨 있습니다. 정상 백업을 가져오거나 원본 데이터를 보관한 뒤 다시 시작하세요.');if(localStorage.getItem(KEY)!==raw)throw Error('다른 탭에서 기록이 변경되었습니다. 입력 내용을 보관한 뒤 페이지를 새로고침하세요.');next.revision=(state.revision||0)+1;next.updatedAt=new Date().toISOString();const text=JSON.stringify(next);localStorage.setItem(KEY,text);raw=text;state=next;blocked=false;storeError='';render();return true}catch(e){toast('저장하지 못했어요: '+e.message);return false}}
const name=id=>id==='cash'?'생활비·미분배':state.funds.find(f=>f.id===id)?.name||'알 수 없음';
const labelMonth=m=>`${Number(m.slice(0,4))}년 ${Number(m.slice(5))}월`;
const route=()=>{const p=location.hash.replace(/^#\/?/,'').split('/');return ['home','money','learn','more'].includes(p[0])?p[0]:'home'};
function go(page,sub){if(sub)section=sub;if(route()===page)render();else location.hash='/'+page}
function icon(n){const p={home:'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',money:'M3 6h18v14H3zM3 10h18M7 15h4',learn:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15',more:'M4 12h1m6 0h1m6 0h1'};return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p[n]}"/></svg>`}
function monthPicker(){return `<div class="row"><button data-act="prev-month" aria-label="이전 달">‹</button><input type="month" id="month" min="2000-01" max="2099-12" value="${active}" aria-label="조회 월"><button data-act="next-month" aria-label="다음 달">›</button></div>`}
function stat(label,value,cls=''){return `<div class="stat"><small>${label}</small><strong class="num ${cls}">${money(value)}</strong></div>`}
function bar(n,d){return `<div class="progress" role="img" aria-label="${d?pct(n,d)+'%':'목표 미설정'}"><i class="${n>d&&d?'over':''}" style="width:${d?Math.max(0,Math.min(100,n/d*100)):0}%"></i></div>`}
function transactionList(ts,limit=200){if(!ts.length)return '<div class="empty"><strong>아직 기록이 없어요</strong>수입을 넣고, 목적별로 돈을 나눠 보세요.<div class="actions" style="justify-content:center"><button data-act="tx" data-type="income">첫 수입 기록</button></div></div>';return '<ul class="list">'+[...ts].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,limit).map(t=>`<li class="tx"><div><span class="tag">${TYPES[t.type]}</span> <strong>${esc(t.memo||CATS[t.category]||'입금')}</strong><small>${t.date} · ${t.type==='transfer'?esc(name(t.from))+' → '+esc(name(t.to)):esc(name(t.from||t.to))}${t.migrated?' · 이전 자료 확인 필요':''}</small></div><div class="value num ${t.type==='income'||t.type==='refund'?'good':''}">${t.type==='expense'?'−':t.type==='transfer'?'': '+'}${money(t.amount)}<br><button class="edit quiet" data-act="edit-tx" data-id="${esc(t.id)}">수정</button></div></li>`).join('')+'</ul>'+(ts.length>limit?`<p class="muted">최근 ${limit}건 표시 · 전체 거래는 CSV로 내보낼 수 있어요.</p>`:'')}
function home(){const s=summary(state,active),todayMonth=ym(today())===active;let next={title:'이번 달 수입부터 기록해 볼까요?',text:'실제 받은 돈을 입력한 뒤, 비상금과 저축으로 나눠 보세요.',act:'tx',type:'income'};if(s.income>0&&!s.planned)next={title:'모을 돈을 먼저 정해 보세요',text:'계획은 잔액을 바꾸지 않아요. 실제 이동을 기록해야 반영돼요.',act:'plan'};else if(s.pending>0)next={title:`계획한 돈 ${money(s.pending)}이 남았어요`,text:'이미 이체했다면 한 번만 기록하세요. 실행률은 자동으로 바뀝니다.',act:'tx',type:'transfer'};else if(s.ts.length)next={title:todayMonth&&Number(today().slice(8))<25?'오늘 쓴 돈, 가볍게 기록하세요':'이번 달을 돌아볼까요?',text:'가계부는 계속 기록하고, 월말에 계획을 조정하면 돼요.',act:todayMonth&&Number(today().slice(8))<25?'tx':'review',type:'expense'};
return `<div class="row between"><div><div class="eyebrow">내 돈의 방향을 한눈에</div><h1>돈을 나누고, 꾸준히 모으기</h1><p class="muted">기록은 한 번만. 잔액과 실행률은 함께 바뀝니다.</p></div>${monthPicker()}</div><div class="grid"><section class="card hero"><span class="eyebrow">다음 할 일</span><h2>${next.title}</h2><p class="muted">${next.text}</p><button class="primary" data-act="${next.act}" data-type="${next.type||''}">지금 기록하기 →</button></section><section class="card"><small>${labelMonth(active)} 말 기준 · 기록한 거래만 반영</small><h2 style="margin-top:8px">생활비·미분배 잔액</h2><div class="hero big num" style="padding:0;background:none;font-size:32px;font-weight:800">${money(s.b.cash)}</div><p class="muted">아직 실행하지 않은 분배 계획 ${money(s.pending)}</p><small>계획까지 남겨 두면 <strong class="${s.unassigned<0?'error':''}">${money(s.unassigned)}</strong> · 미래 고정비는 별도 고려</small></section></div><div class="stats">${stat('이번 달 수입',s.income)}${stat('순지출 · 지출 − 환불',s.spent-s.refund)}${stat('목적별 적립 잔액',s.total-s.b.cash)}${stat('전체 기록 잔액',s.total)}</div>${negativeNote(s.b)}<div class="grid"><section class="card"><div class="row between"><h2>월별 계획 실행</h2><button class="quiet" data-act="money-plan">자세히</button></div>${bar(s.achieved,s.planned)}<p>${s.planned?`${pct(s.achieved,s.planned)}% 실행 · ${money(s.achieved)} / ${money(s.planned)}`:'아직 정한 분배 계획이 없어요.'}</p><small>계획한 목적의 순이동액 기준. 투자 평가손익은 포함하지 않아요.</small></section><section class="card"><div class="row between"><h2>최근 기록</h2><button class="quiet" data-act="money-ledger">전체 보기</button></div>${transactionList(s.ts,3)}</section></div>${!state.transactions.length?'<div class="note">처음이라면 <button class="quiet" data-act="opening">시작 잔액 설정</button> 또는 <button class="quiet" data-act="demo">예시로 둘러보기</button>를 선택하세요. 예시는 실제 기록에 저장되지 않아요.</div>':''}`}
function negativeNote(b){const ns=Object.entries(b).filter(([k,v])=>v<0);return ns.length?`<div class="note warn">잔액 확인이 필요해요: ${ns.map(([k,v])=>esc(name(k))+' '+money(v)).join(', ')}. 시작 잔액 또는 누락된 입금·이동을 확인하세요.</div>`:''}
function moneyPage(){const s=summary(state,active);return `<div class="row between"><div><div class="eyebrow">내 돈</div><h1>이번 달 돈 관리</h1></div>${monthPicker()}</div><div class="tabs" aria-label="돈 관리 메뉴">${[['ledger','거래 기록'],['plan','분배·실행'],['funds','목적별 잔액'],['report','월간 분석']].map(([id,l])=>`<button data-act="section" data-section="${id}" class="${section===id?'active':''}" aria-pressed="${section===id}">${l}</button>`).join('')}</div>${negativeNote(s.b)}${section==='ledger'?ledger(s):section==='plan'?planPage(s):section==='funds'?fundsPage(s):report(s)}`}
function ledger(s){const list=s.ts.filter(t=>(!filterType||t.type===filterType)&&(!filterCat||t.category===filterCat)&&(!query||(t.memo+' '+name(t.from||t.to)+' '+(CATS[t.category]||'')).toLowerCase().includes(query.toLowerCase())));return `<div class="stats">${stat('수입',s.income)}${stat('순지출',s.spent-s.refund)}${stat('생활비·미분배',s.b.cash)}${stat('미실행 분배 계획',s.pending)}</div><section class="card"><div class="row between"><h2>거래를 한 번만 기록하세요</h2><div class="row"><button data-act="tx" data-type="income">＋ 수입</button><button data-act="tx" data-type="transfer">⇄ 분배</button><button class="primary" data-act="tx" data-type="expense">＋ 지출</button></div></div><p class="muted">적립금에서 썼다면 그 목적을 출처로 선택하세요. 생활비에서 다시 빼지 않아요.</p><div class="row"><label style="flex:2;min-width:180px">검색<input id="search" value="${esc(query)}" placeholder="메모·분류·목적 검색"></label><label style="flex:1">유형<select id="filter-type"><option value="">전체 유형</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${filterType===k?'selected':''}>${v}</option>`).join('')}</select></label><label style="flex:1">분류<select id="filter-cat"><option value="">전체 분류</option>${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${filterCat===k?'selected':''}>${v}</option>`).join('')}</select></label></div><div id="tx-list">${transactionList(list)}</div></section>`}
function planPage(s){return `<section class="card"><div class="row between"><div><h2>계획과 실제를 나란히</h2><p class="muted">${labelMonth(active)} 계획은 이 달에만 저장됩니다.</p></div><div class="row"><button data-act="copy-plan">지난달 계획 가져오기</button><button class="primary" data-act="plan">계획 수정</button></div></div>${bar(s.achieved,s.planned)}<p class="num">${money(s.achieved)} / ${money(s.planned)} · ${s.planned?pct(s.achieved,s.planned)+'%':'계획 없음'}</p>${state.funds.map(f=>{const p=s.plan.funds[f.id]||0,a=s.net[f.id]||0;return `<div class="fund"><div class="row between"><div><strong>${esc(f.name)}</strong><small>${KIND[f.kind]}</small></div><div style="text-align:right"><span class="num">실제 ${money(a)} / 계획 ${money(p)}</span><br><button class="quiet" data-act="tx" data-type="transfer" data-to="${f.id}">이동 기록</button></div></div>${bar(a,p)}</div>`}).join('')}<div class="note">실제 = 해당 목적에 들어온 이동 − 다른 곳으로 나간 이동. 적립금 소비는 지출로 집계하고, 분배 실행액을 다시 차감하지 않아요. 계획만 입력해도 돈이 옮겨진 것으로 처리하지 않습니다.</div></section>`}
function fundsPage(s){return `<div class="row between" style="margin-bottom:16px"><p class="muted">${labelMonth(active)} 말 기준 · 이전 달 잔액 자동 이월</p><div class="row"><button data-act="opening">시작 잔액</button><button class="primary" data-act="fund">＋ 목적 추가</button></div></div><div class="grid">${state.funds.map(f=>{const b=s.b[f.id]||0;let gap=Math.max(0,f.target-b),monthly='';if(f.deadline){const start=active.split('-').map(Number),end=f.deadline.split('-').map(Number),n=(end[0]-start[0])*12+end[1]-start[1]+1;monthly=n>0?'수익률 0% 가정 · 남은 '+n+'개월, 월 '+money(Math.ceil(gap/n)):'목표 기한이 지났어요.'}return `<section class="card"><div class="row between"><span class="tag">${KIND[f.kind]}</span><button class="quiet" data-act="fund" data-id="${f.id}">설정</button></div><h2 style="margin-top:12px">${esc(f.name)}</h2><strong class="num ${b<0?'error':''}" style="font-size:29px">${money(b)}</strong><small style="display:block">${esc(f.place||'보관 장소 미입력')} · 장부 잔액</small>${f.target?bar(b,f.target)+`<p>목표 ${money(f.target)} · ${pct(b,f.target)}%</p><small>${esc(monthly)}</small>`:'<p class="muted">목표 금액과 기한을 설정할 수 있어요.</p>'}<div class="actions"><button data-act="tx" data-type="transfer" data-to="${f.id}">모으기</button><button data-act="tx" data-type="expense" data-from="${f.id}">여기서 지출</button></div></section>`}).join('')}</div><div class="note">예금·투자는 평가액이 아니라 기록한 입출금 기준 잔액입니다. 이자·배당 입금은 해당 목적의 수입으로 기록하세요. 실제 금융계좌와 자동 연결되지 않습니다.</div>`}
function report(s){let pm=shiftMonth(active,-1),prev=summary(state,pm),hasPrev=prev.ts.length>0;return `<div class="grid"><section class="card"><h2>이번 달 소비 흐름</h2><p class="num">순지출 <strong>${money(s.spent-s.refund)}</strong></p><p class="muted">${hasPrev?'지난달 대비 '+money((s.spent-s.refund)-(prev.spent-prev.refund))+' 변화':'지난달 기록이 쌓이면 비교해 드려요.'}</p>${Object.entries(CATS).map(([k,v])=>{const used=s.byCat[k]||0,lim=s.plan.limits[k]||0;return used||lim?`<div class="fund"><div class="row between"><strong>${v}</strong><span class="num ${lim&&used>lim?'error':''}">${money(used)}${lim?' / '+money(lim):''}</span></div>${bar(used,lim)}<small>${lim?(used>lim?money(used-lim)+' 초과':money(lim-used)+' 남음'):'예산 미설정'}</small></div>`:''}).join('')||'<p class="muted">아직 지출이 없어요.</p>'}<button data-act="plan">카테고리 예산 설정</button></section><section class="card"><h2>이번 달 한 줄 회고</h2><p class="muted">잘한 것 하나, 다음 달 바꿀 것 하나면 충분해요.</p><form id="review-form"><label>내 기록<textarea id="review" maxlength="2000">${esc(state.reviews[active]||'')}</textarea></label><button class="primary">회고 저장</button></form><hr class="splitline"><h3>모은 돈의 성격</h3>${Object.entries(KIND).map(([k,v])=>`<div class="fund row between"><span>${v} 순이동</span><strong class="num">${money(state.funds.filter(f=>f.kind===k).reduce((a,f)=>a+(s.net[f.id]||0),0))}</strong></div>`).join('')}<small>경조사비 같은 예정 지출 적립은 장기 저축과 구분합니다.</small></section></div><details class="card" style="margin-top:16px"><summary>연간 요약 보기</summary><div class="table-wrap"><table><thead><tr><th>월</th><th>수입</th><th>순지출</th><th>전체 잔액</th><th>계획 실행률</th></tr></thead><tbody>${Array.from({length:12},(_,i)=>active.slice(0,4)+'-'+String(i+1).padStart(2,'0')).map(m=>{const a=summary(state,m);return `<tr><td>${m}</td><td>${money(a.income)}</td><td>${money(a.spent-a.refund)}</td><td>${money(a.total)}</td><td>${a.planned?pct(a.achieved,a.planned)+'%':'—'}</td></tr>`}).join('')}</tbody></table></div><small>기록 기준 잔액이며 미기록 거래·투자 평가손익은 포함하지 않아요.</small></details>`}
function learn(){return `<div class="eyebrow">배우기</div><h1>돈을 다루는 기준부터</h1><p class="muted">짧게 이해하고, 실제 기록에 적용해 보세요.</p><div class="grid"><section class="card"><h2>분배는 지출이 아니에요</h2><p>생활비에서 비상금으로 10만원을 옮겨도 전체 돈은 그대로입니다. 비상금에서 3만원을 쓰면 전체 잔액이 3만원 줄어요.</p><button data-act="tx" data-type="transfer">내 돈 분배하기</button></section><section class="card"><h2>목적과 상품은 달라요</h2><p>‘비상금’은 목적, ‘은행 계좌’는 장소, ‘예금’은 운용 방식입니다. 이름은 편하게 쓰되, 사용할 시점을 먼저 정하세요.</p><button data-act="money-funds">내 목적 살펴보기</button></section></div><section class="card lesson" style="margin-top:16px"><div class="row between"><h2>깨지지 않는 포트폴리오</h2><span class="tag">영상 요약</span></div><p>나스닥(연평균 약 13%)이 금(약 11%)보다 많이 올랐다면 한쪽에 몰빵하는 게 나아 보입니다. 그런데 자산마다 떨어지는 시점이 1~2년씩 어긋납니다. 금이 먼저 조정받기도 하고, 나스닥이 먼저 빠지기도 하죠. 그래서 정해 둔 비율로 나눠 담으면 어떤 하락장에서도 한꺼번에 무너지지 않습니다.</p><ol class="steps"><li><strong>비율을 정해 나눠 담기</strong>주식(S&amp;P 500·나스닥), 금 등 하락 시점이 다른 자산을 섞어요.</li><li><strong>8~10년 주기로 점검하기</strong>미국 시장의 큰 흐름은 보통 8~10년 이어지니, 그 단위로 구성을 조정해요.</li><li><strong>반짝 오르는 곳 쫓지 않기</strong>요즘 단기 자금은 AI 트레이딩이 먼저 움직여요. 오른 걸 보고 따라 사면 이미 늦은 경우가 많아요.</li></ol><h3>돈에 반응하는 세 가지 방법</h3><ul class="list compare"><li><span class="tag">어려움</span><span><strong>빛의 속도로 사고팔기</strong><small>드러켄밀러 같은 대가의 방식. 개인이 따라 하기는 사실상 불가능해요.</small></span></li><li><span class="tag">주의</span><span><strong>대가의 보유 종목 따라 사기</strong><small>13F 공시는 매매 후 몇 달 뒤에 나와요. 공시를 보고 샀을 땐 이미 팔고 난 뒤일 수 있어요.</small></span></li><li><span class="tag ok">추천</span><span><strong>포트폴리오 + 거시 지표 보며 살짝 조정</strong><small>주요 경제 지표를 확인하며 비율만 조금씩 바꾸는 방식. 워런 버핏에 가까운, 개인이 할 수 있는 최대치예요.</small></span></li></ul><div class="note">출처: <a href="https://www.youtube.com/watch?v=vjHv7EyRmlA&amp;t=1944s" target="_blank" rel="noopener noreferrer">지식인사이드 · 지식인초대석 EP.187 박종훈 소장 (32:24~)</a>. 출연자 견해를 요약한 참고용 내용이며 특정 상품 매수 권유가 아닙니다. 투자 판단과 책임은 본인에게 있어요.</div><button data-act="legacy" data-route="check">내 투자 구성 점검하기</button></section><section class="card" style="margin-top:16px"><h2>기존 투자·학습 도구</h2><p class="muted">첨부하신 최신 앱을 별도 화면으로 보존했습니다. 아래 도구는 기존 앱에서 열립니다.</p>${[['quiz','투자 성향 진단','6문항으로 내 반응 살펴보기'],['sim','하락 상황 연습','과거 시장을 통한 모의 체험'],['words','투자 용어 찾기','낯선 용어 이해하기'],['funds','ISA·연금 계좌 이해','돈의 성격과 계좌 살펴보기'],['calc','복리 계산기','가정을 바꾸며 예상 결과 비교'],['check','내 투자 구성 점검','입력한 정보의 위험 신호 확인']].map(([p,t,d])=>`<button class="tool" data-act="legacy" data-route="${p}"><span><strong>${t}</strong><small>${d}</small></span><span aria-hidden="true">↗</span></button>`).join('')}<div class="note">기존 도구의 계획·기록은 새 가계부와 자동 동기화되지 않습니다. 새 돈 관리는 ‘내 돈’에서 사용하세요. 기존 자료는 설정에서 검토 후 가져올 수 있어요. 세법·상품 정보의 기준일도 확인하세요.</div></section><div id="legacy-slot"></div>`}
function more(){let bk=null;try{bk=JSON.parse(localStorage.getItem(BK)||'null')}catch{}return `<div class="eyebrow">더보기</div><h1>기록을 안전하게</h1><p class="muted">이 브라우저에 저장합니다. 다른 기기로 옮기기 전 백업해 주세요.</p><div class="grid"><section class="card"><h2>백업과 복원</h2><p>거래 ${state.transactions.length.toLocaleString()}건 · 목적 ${state.funds.length}개</p><small>${bk?'최근 백업 요청: '+esc(bk.at.slice(0,16).replace('T',' '))+' · '+(bk.revision===state.revision?'이후 새 변경 없음':'이후 기록 변경됨'):'아직 백업한 기록이 없어요.'}</small><div class="actions"><button class="primary" data-act="export">데이터 백업 파일 저장</button><button data-act="import">백업 가져오기</button><button data-act="csv">거래 CSV 저장</button><button data-act="rollback">가져오기 전으로 복원</button></div><div class="note">백업에는 금액·메모가 평문으로 포함됩니다. 다운로드가 끝났는지 확인하고 안전한 장소에 보관하세요.</div></section><section class="card"><h2>기존 기록과 시작 잔액</h2><p class="muted">이전 버전의 분배는 계획으로만 가져옵니다. 실제 이체인지 알 수 없는 금액을 임의로 실적으로 바꾸지 않아요.</p><div class="actions"><button data-act="migrate-local">이 브라우저의 이전 기록 확인</button><button data-act="opening">시작 잔액 설정</button><button data-act="demo">예시로 둘러보기</button></div><small>이전 localhost와 이 HTML 파일은 저장 위치가 다를 수 있어요. 이전 앱에서 JSON으로 백업한 뒤 ‘백업 가져오기’를 사용하세요.</small></section></div>${state.migration?`<div class="note warn">이전 자료를 가져온 기록이 있어요. ${esc(state.migration.note||'날짜와 지출 출처를 확인하세요.')} 원본은 백업 안에 보관돼 있습니다.</div>`:''}<section class="card" style="margin-top:16px"><h2>저장·개인정보 안내</h2><ul><li>새 돈 관리 화면은 서버 전송 없이 동작합니다. 금융기관 연결 기능은 없습니다.</li><li>파일 위치·브라우저·사이트 주소가 바뀌면 기존 기록이 보이지 않을 수 있습니다.</li><li>시크릿 모드나 브라우저 데이터 삭제 시 기록을 잃을 수 있습니다.</li><li>기존 학습 앱은 외부 폰트·기존 온라인 기능을 사용하므로 인터넷이 필요할 수 있습니다.</li><li>전체 기록 잔액은 장부 잔액이며 부채를 반영한 순자산이나 투자 평가액이 아닙니다.</li></ul><button data-act="raw-export">저장 원본 그대로 백업</button><button class="danger" data-act="reset">새 돈 관리 기록 초기화</button></section>`}
function render(){const r=route();$('#banner').hidden=!demo&&!storeError;$('#banner').innerHTML=demo?'예시 모드 · 실제 데이터에는 저장하지 않습니다. <button id="exit-demo">예시 끝내기</button>':esc(storeError);if(demo)$('#exit-demo').onclick=exitDemo;$('#main').innerHTML=({home,money:moneyPage,learn,more}[r])()+'<p class="footer">투자 나침반 · 기록 기반 돈 관리 / 교육 목적이며 투자 자문이 아닙니다.</p>';$('#nav').innerHTML=[['home','홈'],['money','내 돈'],['learn','배우기'],['more','더보기']].map(([k,v])=>`<button data-page="${k}" class="${r===k?'active':''}" ${r===k?'aria-current="page"':''}>${icon(k)}<span>${v}</span></button>`).join('');$('#save-status').textContent=demo?'예시 · 저장 안 함':blocked?'저장 확인 필요':'기기에 저장';$('#month')?.addEventListener('change',e=>{if(monthOK(e.target.value)){active=e.target.value;render()}});$('#review-form')?.addEventListener('submit',e=>{e.preventDefault();const n=clone(state);n.reviews[active]=$('#review').value;if(save(n))toast('회고를 저장했어요.')});$('#filter-type')?.addEventListener('change',e=>{filterType=e.target.value;render()});$('#filter-cat')?.addEventListener('change',e=>{filterCat=e.target.value;render()});$('#search')?.addEventListener('input',e=>{query=e.target.value;const a=summary(state,active).ts.filter(t=>(!filterType||t.type===filterType)&&(!filterCat||t.category===filterCat)&&(!query||(t.memo+' '+name(t.from||t.to)+' '+(CATS[t.category]||'')).toLowerCase().includes(query.toLowerCase())));$('#tx-list').innerHTML=transactionList(a)})}
function shiftMonth(m,n){const [y,mo]=m.split('-').map(Number),d=new Date(y,mo-1+n,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`}
function modal(title,body,submit,label='저장'){const d=$('#dialog');d.innerHTML=`<form id="modal-form"><div class="row between"><h2 id="modal-title">${title}</h2><button type="button" data-close aria-label="닫기">×</button></div>${body}<p id="form-error" class="error" role="alert"></p><div class="actions"><button type="button" data-close>취소</button>${submit?`<button class="primary" type="submit">${label}</button>`:''}</div></form>`;d.showModal();d.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>d.close());$('#modal-form').onsubmit=e=>{e.preventDefault();try{submit?.(new FormData(e.target))}catch(err){$('#form-error').textContent=err.message}}}
function close(){if($('#dialog').open)$('#dialog').close()}
const amount=(fd,k)=>{const v=String(fd.get(k)??'').trim();assert(v===''||/^\d+$/.test(v),'금액은 0 이상의 정수 원으로 입력하세요.');const n=v===''?0:Number(v);assert(amtOK(n),'금액 범위는 0~1조 원입니다.');return n};
function accountOptions(v){return [['cash','생활비·미분배'],...state.funds.map(f=>[f.id,f.name])].map(([k,n])=>`<option value="${k}" ${v===k?'selected':''}>${esc(n)}</option>`).join('')}
function txModal(type='expense',id=null,from=null,to=null){const old=id?state.transactions.find(t=>t.id===id):null;let t=old||{type,date:active===ym(today())?today():active+'-01',amount:'',from:from||'cash',to:to||state.funds[0]?.id||'cash',category:'food',memo:''};modal(old?'거래 수정':'한 번만 기록하기',`<div class="form-grid"><label>거래 유형<select name="type" id="tx-type">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${t.type===k?'selected':''}>${v}</option>`).join('')}</select></label><label>실제 거래 날짜<input type="date" name="date" value="${t.date}" min="${state.startDate}" max="2099-12-31" required></label><label class="full">금액 (원)<input name="amount" inputmode="numeric" type="number" min="1" max="1000000000000" step="1" value="${t.amount}" required class="num" placeholder="예: 100000"></label><label id="from-wrap">어디에서 나갔나요?<select name="from">${accountOptions(t.from||'cash')}</select></label><label id="to-wrap">어디로 들어왔나요?<select name="to">${accountOptions(old?t.to:(type==='income'||type==='refund'?'cash':t.to))}</select></label><label id="category-wrap">지출 분류<select name="category">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${t.category===k?'selected':''}>${v}</option>`).join('')}</select></label><label class="full">메모<input name="memo" maxlength="500" value="${esc(t.memo)}" placeholder="월급, 점심, 축의금 등"></label></div><div class="note">입력 단위는 모두 <b>원</b>입니다. 분배·이동은 전체 잔액을 바꾸지 않고, 지출은 선택한 출처에서만 차감해요. 대출 상환은 현재 현금유출로만 기록됩니다.</div>${old?'<button type="button" class="danger" id="delete-tx">이 기록 삭제</button>':''}`,fd=>{let k=fd.get('type'),x={id:old?.id||uid(),date:fd.get('date'),type:k,amount:amount(fd,'amount'),from:['expense','transfer'].includes(k)?fd.get('from'):null,to:['income','refund','transfer'].includes(k)?fd.get('to'):null,category:['expense','refund'].includes(k)?fd.get('category'):'etc',memo:fd.get('memo').trim()};assert(x.amount>0,'0원보다 큰 금액을 입력하세요.');assert(dateOK(x.date)&&x.date>=state.startDate,'기준일 이후의 올바른 날짜를 선택하세요.');if(x.date>today()&&!confirm('미래 날짜입니다. 예정이 아니라 실제 거래로 잔액에 반영됩니다. 계속할까요?'))return;const n=clone(state);n.transactions=old?n.transactions.map(v=>v.id===old.id?x:v):[...n.transactions,x];validate(n);let b=balances(n,x.date);if(Object.values(b).some(v=>v<0)&&!confirm('이 날짜 기준 음수 잔액이 생깁니다. 누락 입금이나 시작 잔액을 확인해야 합니다. 그래도 기록할까요?'))return;if(save(n)){close();toast('거래를 저장했어요. 잔액과 실행률을 함께 반영했어요.')}});const sync=()=>{const k=$('#tx-type').value;$('#from-wrap').hidden=!['expense','transfer'].includes(k);$('#to-wrap').hidden=!['income','refund','transfer'].includes(k);$('#category-wrap').hidden=!['expense','refund'].includes(k)};$('#tx-type').onchange=sync;sync();if(old)$('#delete-tx').onclick=()=>{if(!confirm('이 거래를 삭제할까요?'))return;const n=clone(state);n.transactions=n.transactions.filter(x=>x.id!==old.id);if(save(n)){close();toast('삭제했어요.',()=>{if(state.transactions.some(x=>x.id===old.id))return;const z=clone(state);z.transactions.push(old);if(save(z))toast('복원했어요.')})}}}
function planModal(){const p=state.plans[active]||{income:0,funds:{},limits:{}};modal(labelMonth(active)+' 계획',`<p class="muted">계획은 실제 수입이나 거래로 자동 기록되지 않습니다.</p><label>예상 수입 (원)<input name="income" type="number" min="0" step="1" value="${p.income||''}"></label><h3>목적별 월 분배</h3><div class="form-grid">${state.funds.map(f=>`<label>${esc(f.name)} (원)<input name="f_${f.id}" type="number" min="0" step="1" value="${p.funds[f.id]||''}"></label>`).join('')}</div><details><summary>생활비 카테고리 예산 설정</summary><div class="form-grid">${Object.entries(CATS).map(([k,v])=>`<label>${v} (원)<input name="c_${k}" type="number" min="0" step="1" value="${p.limits[k]||''}"></label>`).join('')}</div></details>`,fd=>{let n=clone(state),p={income:amount(fd,'income'),funds:{},limits:{}};for(const f of n.funds)p.funds[f.id]=amount(fd,'f_'+f.id);for(const k of Object.keys(CATS))p.limits[k]=amount(fd,'c_'+k);const total=Object.values(p.funds).reduce((a,b)=>a+b,0)+Object.values(p.limits).reduce((a,b)=>a+b,0);if(p.income&&total>p.income&&!confirm('분배·생활비 예산 합계가 예상 수입을 넘습니다. 기존 잔액으로 충당하는 계획인가요?'))return;n.plans[active]=p;if(save(n)){close();toast('이 달의 계획만 저장했어요.')}})}
function openingModal(){modal('기록 시작일과 기존 잔액',`<div class="note warn">시작일 직전의 잔액을 넣으세요. 시작 잔액은 수입이 아닙니다. 날짜를 바꾸면 이전 거래와 충돌할 수 있어요.</div><label>기록 시작일<input name="date" type="date" value="${state.startDate}" required></label><label>생활비·미분배 시작 잔액 (원)<input name="cash" type="number" min="0" step="1" value="${state.openingCash}"></label><div class="form-grid">${state.funds.map(f=>`<label>${esc(f.name)} 시작 잔액 (원)<input name="f_${f.id}" type="number" min="0" step="1" value="${f.opening}"></label>`).join('')}</div>`,fd=>{const n=clone(state);n.startDate=fd.get('date');n.openingCash=amount(fd,'cash');for(const f of n.funds)f.opening=amount(fd,'f_'+f.id);assert(!n.transactions.some(t=>t.date<n.startDate),'이미 기록된 거래보다 뒤로 시작일을 옮길 수 없습니다.');if(save(n)){close();toast('시작 잔액을 반영했어요.')}})}
function fundModal(id){const old=state.funds.find(f=>f.id===id),f=old||{name:'',kind:'sinking',target:0,deadline:'',place:''};modal(old?'목적 설정':'새 목적 만들기',`<label>목적 이름<input name="name" required maxlength="40" value="${esc(f.name)}" placeholder="여행비, 보증금 등"></label><label>분류<select name="kind">${Object.entries(KIND).map(([k,v])=>`<option value="${k}" ${k===f.kind?'selected':''}>${v}</option>`).join('')}</select></label><label>보관 장소 (선택)<input name="place" maxlength="100" value="${esc(f.place)}" placeholder="예: 급여 은행 예금 · 계좌번호는 적지 마세요"></label><div class="form-grid"><label>목표 금액 (원, 선택)<input name="target" type="number" min="0" step="1" value="${f.target||''}"></label><label>목표 월 (선택)<input name="deadline" type="month" value="${f.deadline}" min="2000-01" max="2099-12"></label></div><small>기존 거래를 보호하기 위해 목적 삭제는 제공하지 않습니다. 이름과 목표는 바꿀 수 있어요.</small>`,fd=>{const n=clone(state),v={id:old?.id||uid(),opening:old?.opening||0,name:fd.get('name').trim(),kind:fd.get('kind'),place:fd.get('place').trim(),target:amount(fd,'target'),deadline:fd.get('deadline')};if(old)n.funds=n.funds.map(x=>x.id===old.id?v:x);else n.funds.push(v);if(save(n)){close();toast('목적을 저장했어요.')}})}
function download(text,filename,type='application/json'){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function exportBackup(){download(JSON.stringify({app:'invest-compass',version:6,exportedAt:new Date().toISOString(),data:state},null,2),'invest-compass-v6-'+today()+(demo?'-DEMO':'')+'.json');if(!demo)try{localStorage.setItem(BK,JSON.stringify({at:new Date().toISOString(),revision:state.revision}));render()}catch{}toast('백업 다운로드를 요청했어요. 파일 저장 완료를 확인하세요.')}
function csv(){const cell=v=>'"'+String(v??'').replace(/^[=+@\-\t\r]/,m=>"'"+m).replace(/"/g,'""')+'"';const rows=[['날짜','유형','금액(원)','출처','목적지','분류','메모'],...[...state.transactions].sort((a,b)=>a.date.localeCompare(b.date)).map(t=>[t.date,TYPES[t.type],t.amount,t.from?name(t.from):'',t.to?name(t.to):'',CATS[t.category]||'',t.memo])];download('\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'invest-compass-transactions-'+today()+'.csv','text/csv;charset=utf-8')}
function legacyConvert(data){assert(data&&typeof data==='object'&&!Array.isArray(data),'이전 백업 구조를 확인하세요.');let archive={};for(const [k,v]of Object.entries(data)){assert(k.startsWith('invest-compass:')&&typeof v==='string','이전 백업 항목을 확인하세요.');archive[k]=v}const n=fresh();n.archive=archive;n.migration={at:new Date().toISOString(),note:'날짜가 없던 거래는 각 월 1일로 옮겼습니다. 경조사 지출은 경조사 목적에서 차감합니다. 실제 입금·시작 잔액을 확인하세요. 분배는 계획으로만 가져왔고 기존 실행 기록은 중복 방지를 위해 합산하지 않았습니다.'};let budgets={};if(data['invest-compass:budget'])budgets=JSON.parse(data['invest-compass:budget']);assert(budgets&&typeof budgets==='object'&&!Array.isArray(budgets),'이전 가계부 구조가 올바르지 않습니다.');const keys=Object.keys(budgets).sort();if(keys.length)n.startDate=keys[0]+'-01';const conv=a=>{if(a===''||a==null)return 0;assert(typeof a==='number'||typeof a==='string','이전 금액 형식을 확인하세요.');const v=Number(a);assert(Number.isFinite(v)&&v>=0&&amtOK(Math.round(v*10000)),'이전 금액을 변환하지 못했습니다.');return Math.round(v*10000)};for(const m of keys){assert(monthOK(m),'이전 가계부 월 형식을 확인하세요.');const b=budgets[m];assert(b&&Array.isArray(b.income)&&Array.isArray(b.spend),'이전 가계부의 수입·지출 구조를 확인하세요.');n.plans[m]={income:0,funds:{},limits:{}};for(const [k,v]of Object.entries(b.alloc||{})){assert(n.funds.some(f=>f.id===k),'알 수 없는 이전 분배 항목: '+k);n.plans[m].funds[k]=conv(v)}for(const i of b.income){const a=conv(i.amount);if(a)n.transactions.push({id:uid(),date:m+'-01',type:'income',from:null,to:'cash',amount:a,category:'etc',memo:String(i.memo||'이전 수입').slice(0,500),migrated:true})}for(const i of b.spend){const a=conv(i.amount),cat=i.cat==='event-spent'?'event':Object.hasOwn(CATS,i.cat)?i.cat:'etc';if(a)n.transactions.push({id:uid(),date:m+'-01',type:'expense',from:i.cat==='event-spent'?'event':'cash',to:null,amount:a,category:cat,memo:String(i.memo||'이전 지출').slice(0,500),migrated:true})}}return validate(n)}
function previewImport(n,legacy=false){validate(n);const balancesNow=balances(n,today());modal(legacy?'이전 자료 가져오기 확인':'백업 복원 확인',`<div class="note warn">현재 새 가계부 전체를 아래 자료로 교체합니다. 병합하지 않습니다. 현재 자료는 별도 복구 슬롯에 보관하며 이전 슬롯은 갱신됩니다.</div><p>거래 <b>${n.transactions.length}건</b> · 목적 <b>${n.funds.length}개</b><br>시작일 ${n.startDate}<br>오늘 기준 전체 기록 잔액 ${money(Object.values(balancesNow).reduce((a,b)=>a+b,0))}</p>${legacy?`<div class="note">${esc(n.migration.note)}<p>투자 성향·기존 계획·실행 기록 등 원본은 새 백업의 archive에 보관합니다. 자동 연동하지 않습니다.</p></div>`:''}<div class="checkline"><input type="checkbox" id="confirm-import" required><label for="confirm-import">현재 기록이 교체되는 것과 위 변환 기준을 확인했습니다.</label></div>`,()=>{if(demo){toast('예시 모드를 끝낸 뒤 가져오세요.');return}try{assert(localStorage.getItem(KEY)===raw,'다른 탭의 기록이 변경됐어요. 새로고침 후 다시 시도하세요.');localStorage.setItem(ROLLBACK,raw||JSON.stringify(fresh()));if(save(clone(n),{restore:true})){active=ym(today());close();render();toast('검증한 자료를 복원했어요. 이전 자료도 보관했어요.')}}catch(e){$('#form-error').textContent='복원하지 못했어요: '+e.message}},'확인하고 교체')}
async function importFile(file){try{assert(file.size<=15000000,'15MB 이하의 JSON 파일만 지원합니다.');const obj=JSON.parse(await file.text());assert(obj?.app==='invest-compass','투자 나침반 백업 파일이 아닙니다.');if(obj.version===6)previewImport(validate(obj.data));else if(obj.version===1)previewImport(legacyConvert(obj.data),true);else throw Error('지원하지 않는 백업 버전입니다.')}catch(e){toast('가져오지 못했어요: '+e.message)}}
function migrateLocal(){try{let d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith('invest-compass:')&&!k.startsWith('invest-compass:v6'))d[k]=localStorage.getItem(k)}assert(d['invest-compass:budget'],'이 브라우저 위치에서 이전 가계부를 찾지 못했어요. 이전 앱에서 JSON 백업을 저장한 뒤 가져오세요.');previewImport(legacyConvert(d),true)}catch(e){toast(e.message)}}
let realState=null;
function demoMode(){if(demo)return;realState=state;demo=true;state=fresh();active=ym(today());state.startDate=active+'-01';state.openingCash=150000;state.funds.find(f=>f.id==='event').opening=200000;state.funds.find(f=>f.id==='emergency').opening=700000;state.funds.find(f=>f.id==='emergency').target=3000000;state.plans[active]={income:3000000,funds:{emergency:300000,deposit:500000,invest:400000,event:100000},limits:{food:400000,housing:600000}};const t=(type,amount,from,to,category,memo)=>({id:uid(),date:active+'-01',type,amount,from,to,category,memo});state.transactions=[t('income',3000000,null,'cash','etc','이번 달 월급'),t('transfer',300000,'cash','emergency','etc','비상금 채우기'),t('transfer',500000,'cash','deposit','etc','정기 적금'),t('transfer',100000,'cash','event','etc','경조사 적립'),t('expense',100000,'event',null,'event','친구 결혼식'),t('expense',600000,'cash',null,'housing','월세'),t('expense',180000,'cash',null,'food','이번 달 식비')];render();toast('예시 데이터예요. 실제 기록은 바뀌지 않아요.')}
function exitDemo(){demo=false;state=realState;realState=null;render()}
function legacy(routeName){/* 투자 도구는 같은 사이트의 투자 나침반 앱으로 연다 (사본을 넣지 않아 항상 최신) */const name={check:'review'}[routeName]||routeName||'';location.href='./#/'+name}
document.addEventListener('click',e=>{const page=e.target.closest('[data-page]');if(page){go(page.dataset.page);window.scrollTo(0,0);return}const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;switch(a){case'prev-month':case'next-month':{const m=shiftMonth(active,a==='prev-month'?-1:1);if(monthOK(m)){active=m;render()}break}case'section':section=b.dataset.section;render();break;case'tx':txModal(b.dataset.type||'expense',null,b.dataset.from,b.dataset.to);break;case'edit-tx':txModal('expense',b.dataset.id);break;case'plan':planModal();break;case'opening':openingModal();break;case'fund':fundModal(b.dataset.id);break;case'money-plan':go('money','plan');break;case'money-ledger':go('money','ledger');break;case'money-funds':go('money','funds');break;case'review':go('money','report');break;case'copy-plan':{const p=state.plans[shiftMonth(active,-1)];if(!p){toast('지난달 계획이 없어요.');break}if(state.plans[active]&&!confirm('이번 달 계획만 지난달 값으로 바꿀까요? 거래는 복사하지 않습니다.'))break;const n=clone(state);n.plans[active]=clone(p);if(save(n))toast('계획만 복사했어요. 실제 거래는 추가하지 않았어요.');break}case'export':exportBackup();break;case'csv':csv();break;case'import':if(demo)toast('예시 모드를 먼저 끝내세요.');else $('#import-file').click();break;case'migrate-local':if(demo)toast('예시 모드를 먼저 끝내세요.');else migrateLocal();break;case'demo':demoMode();break;case'legacy':legacy(b.dataset.route);break;case'raw-export':try{download(localStorage.getItem(KEY)||'null','invest-compass-raw-'+today()+'.json')}catch(e){toast(e.message)}break;case'rollback':try{assert(!demo,'예시 모드를 끝내세요.');const saved=localStorage.getItem(ROLLBACK);assert(saved,'복구 슬롯이 없습니다.');previewImport(validate(JSON.parse(saved)))}catch(e){toast(e.message)}break;case'reset':if(demo){toast('예시 모드에서는 초기화하지 않습니다.');break}if(confirm('새 돈 관리의 모든 기록을 지울까요? 기존 투자 도구 기록은 유지합니다. 먼저 백업을 권장합니다.')&&prompt('초기화하려면 초기화 를 입력하세요.')==='초기화'){try{localStorage.setItem(ROLLBACK,raw||JSON.stringify(fresh()));if(save(fresh(),{restore:true}))toast('초기화했어요. 이전 자료는 복구 슬롯에 보관했어요.')}catch(e){toast(e.message)}}break}});
$('#import-file').onchange=async e=>{const f=e.target.files[0];if(f)await importFile(f);e.target.value=''};
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
window.addEventListener('storage',e=>{if(e.key===KEY){toast('다른 탭에서 데이터가 바뀌었어요. 저장 전 새로고침하세요.')}});
window.CompassCore={fresh,validate,balances,summary,legacyConvert,shiftMonth};render();
</script></body></html>
```

## scripts/update-market.mjs
<a id="scripts-update-market-mjs"></a>

```js
// 코스피 데이터 자동 갱신 (GitHub Actions에서 하루 한 번 실행)
//
// 공공데이터포털 "금융위원회_지수시세정보"에서 최근 3년+ 코스피 일별 종가를 받아
//   - 어제(가장 최근 영업일) 종가와 전일 대비
//   - 달마다 마지막 영업일 종가 (모의투자 "최근 3년" 시장용)
// 를 public/data/market.json에 저장한다.
//
// 인증키는 환경변수 DATA_GO_KR_KEY로만 받는다 (GitHub Secrets). 코드와 파일에는 절대 남기지 않는다.
// 받기에 실패하면 기존 파일을 그대로 두고 실패로 끝난다 (앱은 예전 데이터나 기존 시장으로 동작).
//
// 테스트: MOCK_FILE=응답.json node scripts/update-market.mjs

import { readFile, writeFile, mkdir } from 'node:fs/promises'

const KEY = process.env.DATA_GO_KR_KEY
const MOCK = process.env.MOCK_FILE
const OUT = new URL('../public/data/market.json', import.meta.url)
const BASE = 'https://apis.data.go.kr/1160100/GetMarketIndexInfoService_V2'
// 활용자가이드 확인 전이라, 가능한 기능 이름을 차례로 시도한다
const OPERATIONS = ['getStockMarketIndex', 'getStockMarketIndex_V2']
const INDEX_NAME = '코스피'

const ymd = (d) => d.toISOString().slice(0, 10).replaceAll('-', '')

async function fetchPage(op, params) {
  const url = new URL(`${BASE}/${op}`)
  url.search = new URLSearchParams({ serviceKey: KEY, resultType: 'json', ...params }).toString()
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  const text = await res.text()
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`)
  let json
  try {
    json = JSON.parse(text)
  } catch {
    throw new Error(`JSON이 아닌 응답: ${text.slice(0, 200)}`)
  }
  return json
}

// 응답 모양이 조금 달라도 항목 배열을 찾아낸다
function itemsOf(json) {
  const body = json?.response?.body ?? json?.body
  const header = json?.response?.header ?? json?.header
  if (header && header.resultCode && !['00', '0'].includes(String(header.resultCode))) {
    throw new Error(`API 오류 ${header.resultCode}: ${header.resultMsg}`)
  }
  let items = body?.items?.item ?? body?.items ?? []
  if (!Array.isArray(items)) items = items ? [items] : []
  return { items, total: Number(body?.totalCount ?? items.length) }
}

const num = (v) => (v == null || v === '' ? NaN : Number(String(v).replaceAll(',', '')))

async function loadAll() {
  if (MOCK) return itemsOf(JSON.parse(await readFile(MOCK, 'utf8'))).items
  if (!KEY) throw new Error('DATA_GO_KR_KEY가 없어요 (GitHub Secrets 확인)')
  const end = new Date()
  const begin = new Date(end)
  begin.setFullYear(begin.getFullYear() - 3)
  begin.setDate(begin.getDate() - 45)
  let lastErr
  for (const op of OPERATIONS) {
    try {
      const all = []
      for (let page = 1; page <= 10; page++) {
        const json = await fetchPage(op, {
          idxNm: INDEX_NAME,
          beginBasDt: ymd(begin),
          endBasDt: ymd(new Date(end.getTime() + 86_400_000)),
          numOfRows: '1000',
          pageNo: String(page),
        })
        const { items, total } = itemsOf(json)
        if (page === 1) {
          console.log(`기능 ${op}: 전체 ${total}건`)
          if (items[0]) console.log('첫 항목 모양:', JSON.stringify(items[0]))
        }
        all.push(...items)
        if (all.length >= total || items.length === 0) break
      }
      if (all.length) return all
      lastErr = new Error(`${op}: 결과 0건`)
    } catch (e) {
      console.log(`기능 ${op} 실패: ${e.message}`)
      lastErr = e
    }
  }
  throw lastErr ?? new Error('받은 데이터가 없어요')
}

function build(rows) {
  const days = rows
    .filter((r) => !r.idxNm || String(r.idxNm).trim() === INDEX_NAME)
    .map((r) => ({
      date: String(r.basDt),
      close: num(r.clpr ?? r.clsPrc ?? r.closePrice),
      change: num(r.vs),
      changePct: num(r.fltRt),
    }))
    .filter((d) => /^\d{8}$/.test(d.date) && Number.isFinite(d.close) && d.close > 0)
    .sort((a, b) => a.date.localeCompare(b.date))
  // 같은 날짜가 여러 번 오면 하나만
  const uniq = [...new Map(days.map((d) => [d.date, d])).values()]
  if (uniq.length < 200) throw new Error(`일별 데이터가 너무 적어요 (${uniq.length}일)`)

  // 달마다 마지막 영업일 종가
  const byMonth = new Map()
  for (const d of uniq) byMonth.set(`${d.date.slice(0, 4)}-${d.date.slice(4, 6)}`, d.close)
  const monthly = [...byMonth.entries()].map(([month, close]) => ({ month, close }))

  const last = uniq[uniq.length - 1]
  const prev = uniq[uniq.length - 2]
  const change = Number.isFinite(last.change) ? last.change : last.close - prev.close
  const changePct = Number.isFinite(last.changePct) ? last.changePct : (change / prev.close) * 100
  const iso = (s) => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`

  return {
    updatedAt: new Date().toISOString(),
    source: '금융위원회_지수시세정보 (공공데이터포털, 한국거래소 전일 종가 기준)',
    kospi: {
      latest: { date: iso(last.date), close: last.close, change, changePct },
      monthly: monthly.slice(-37),
    },
  }
}

const rows = await loadAll()
const data = build(rows)
await mkdir(new URL('../public/data/', import.meta.url), { recursive: true })
await writeFile(OUT, JSON.stringify(data, null, 2) + '\n')
console.log(`저장: ${data.kospi.latest.date} 코스피 ${data.kospi.latest.close} (${data.kospi.monthly.length}개월)`)
```

## scripts/update-rates.mjs
<a id="scripts-update-rates-mjs"></a>

```js
// 예적금 금리 자동 갱신 (GitHub Actions)
//
// 금융감독원 "금융상품 한눈에" 오픈 API에서 은행·저축은행의 적금·정기예금을 받아
// 상품 이름 없이 "시장 전체 통계"만 public/data/rates.json에 저장한다.
//   - 12개월 기준 기본금리 평균·중간값, 최고(우대 포함)금리 평균·상위 10%
//   - 우대조건으로 자주 붙는 유형의 비율
// 원칙: 특정 상품·금융회사를 추천하지 않는다 → 파일에 상품명·회사명을 남기지 않는다.
//
// 인증키는 환경변수 FSS_API_KEY로만 (GitHub Secrets). 없으면 건너뛴다.
// 받기에 실패하면 기존 파일을 그대로 두고 실패로 끝난다.
// 테스트: MOCK_DIR=폴더 node scripts/update-rates.mjs  (폴더 안에 saving-020000.json 등)

import { readFile, writeFile, mkdir } from 'node:fs/promises'

const KEY = process.env.FSS_API_KEY
const MOCK = process.env.MOCK_DIR
const OUT = new URL('../public/data/rates.json', import.meta.url)
const HOSTS = ['https://finlife.fss.or.kr/finlifeapi', 'http://finlife.fss.or.kr/finlifeapi']
const KINDS = { saving: 'savingProductsSearch.json', deposit: 'depositProductsSearch.json' }
const GROUPS = { bank: '020000', savingsBank: '030300' } // 은행, 저축은행

if (!KEY && !MOCK) {
  console.log('FSS_API_KEY가 없어 금리 갱신을 건너뛰어요')
  process.exit(0)
}

async function fetchJson(kind, grp, page) {
  if (MOCK) return JSON.parse(await readFile(`${MOCK}/${kind}-${grp}.json`, 'utf8'))
  let lastErr
  for (const host of HOSTS) {
    try {
      const url = `${host}/${KINDS[kind]}?auth=${encodeURIComponent(KEY)}&topFinGrpNo=${grp}&pageNo=${page}`
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) })
      const text = await res.text()
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`)
      return JSON.parse(text)
    } catch (e) {
      lastErr = e
    }
  }
  throw lastErr
}

async function loadAll(kind, grp) {
  const base = []
  const options = []
  let dcls = null
  for (let page = 1; page <= 20; page++) {
    const json = await fetchJson(kind, grp, page)
    const r = json?.result ?? json
    if (r?.err_cd && String(r.err_cd) !== '000') throw new Error(`API 오류 ${r.err_cd}: ${r.err_msg}`)
    const bl = r?.baseList ?? []
    const ol = r?.optionList ?? []
    if (page === 1) {
      console.log(`${kind} ${grp}: 상품 ${r?.total_count ?? bl.length}개, ${r?.max_page_no ?? 1}쪽`)
      if (ol[0]) console.log('  옵션 항목 모양:', JSON.stringify(ol[0]))
    }
    base.push(...bl)
    options.push(...ol)
    dcls = dcls ?? bl[0]?.dcls_month ?? ol[0]?.dcls_month ?? null
    if (MOCK || page >= Number(r?.max_page_no ?? 1)) break
  }
  return { base, options, dcls }
}

const num = (v) => (v == null || v === '' ? NaN : Number(v))
const round2 = (x) => Math.round(x * 100) / 100
const avg = (xs) => (xs.length ? round2(xs.reduce((a, b) => a + b, 0) / xs.length) : null)
function pct(xs, p) {
  if (!xs.length) return null
  const s = [...xs].sort((a, b) => a - b)
  return round2(s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))])
}

// 같은 상품의 12개월 옵션 중 기본금리가 가장 높은 것 하나만 (상품 하나 = 표본 하나)
function stats12({ options }) {
  const byPrd = new Map()
  for (const o of options) {
    if (String(o.save_trm) !== '12') continue
    const base = num(o.intr_rate)
    const top = num(o.intr_rate2)
    if (!Number.isFinite(base) || base <= 0) continue
    const key = `${o.fin_co_no}-${o.fin_prdt_cd}`
    const cur = byPrd.get(key)
    if (!cur || base > cur.base) byPrd.set(key, { base, top: Number.isFinite(top) && top >= base ? top : base })
  }
  const bases = [...byPrd.values()].map((x) => x.base)
  const tops = [...byPrd.values()].map((x) => x.top)
  return { n: bases.length, base: { avg: avg(bases), median: pct(bases, 50) }, top: { avg: avg(tops), p90: pct(tops, 90) } }
}

// 우대조건 문구에서 자주 나오는 유형 (상품 수 대비 비율)
const CONDITIONS = [
  ['급여이체', /급여/],
  ['카드 실적', /카드/],
  ['자동이체', /자동\s*이체/],
  ['첫 거래·신규', /첫\s*거래|최초|신규\s*고객|첫\s*가입/],
  ['비대면·앱 가입', /비대면|모바일|앱|인터넷/],
  ['마케팅 동의', /마케팅/],
  ['청년·연령', /청년|만\s*\d+\s*세|연령/],
]
function conditionShares(bases) {
  const texts = bases.map((b) => String(b.spcl_cnd ?? ''))
  if (!texts.length) return []
  return CONDITIONS.map(([label, re]) => ({ label, share: Math.round((texts.filter((t) => re.test(t)).length / texts.length) * 100) }))
    .filter((c) => c.share > 0)
    .sort((a, b) => b.share - a.share)
}

const result = { updatedAt: new Date().toISOString(), source: '금융감독원 금융상품 한눈에 (오픈 API)', saving12: {}, deposit12: {}, conditions: [] }
let dcls = null
const savingBases = []
for (const [g, code] of Object.entries(GROUPS)) {
  const s = await loadAll('saving', code)
  const d = await loadAll('deposit', code)
  result.saving12[g] = stats12(s)
  result.deposit12[g] = stats12(d)
  if (g === 'bank') savingBases.push(...s.base)
  dcls = dcls ?? s.dcls ?? d.dcls
}
result.dclsMonth = dcls // 공시 기준 달 (YYYYMM)
result.conditions = conditionShares(savingBases)
if (!result.saving12.bank?.n) throw new Error('은행 12개월 적금 데이터가 없어요')

await mkdir(new URL('../public/data/', import.meta.url), { recursive: true })
await writeFile(OUT, JSON.stringify(result, null, 2) + '\n')
const b = result.saving12.bank
console.log(`저장: ${dcls} 은행 적금 12개월 ${b.n}개 · 기본 평균 ${b.base.avg}% · 우대 포함 상위 10% ${b.top.p90}%`)
```

## src/App.css
<a id="src-app-css"></a>

```css
/* ---------- 공통 ---------- */

.screen {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px 20px 56px;
}

@media (min-width: 880px) {
  .screen {
    padding-top: 36px;
  }
}

.topbar {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  margin-bottom: 28px;
}

.back {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  margin-left: -8px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
}

.back:hover {
  background: var(--line);
}

.back:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.brand-mark {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  background: var(--night);
  border-radius: 9px;
}

.btn-primary {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  width: 100%;
  padding: 18px 20px;
  border: 0;
  border-radius: 18px;
  background: var(--cobalt);
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.btn-primary:hover {
  background: #2837d9;
}

.btn-primary:active {
  transform: scale(0.985);
}

.btn-primary:focus-visible {
  outline: 3px solid var(--sun);
  outline-offset: 3px;
}

.btn-sub {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
}

.btn-secondary {
  width: 100%;
  padding: 16px 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s;
}

.btn-secondary:hover {
  border-color: var(--ink);
}

.btn-link {
  padding: 10px 4px;
  border: 0;
  background: none;
  font-size: 15px;
  font-weight: 600;
  color: var(--muted);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.btn-link:hover {
  color: var(--ink);
}

.btn-secondary:focus-visible,
.btn-link:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.disclaimer {
  max-width: 560px;
  margin: 40px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
}

/* 빠른 선택 칩 */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.chip {
  border: 1px solid var(--line);
  background: var(--surface);
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

.chip:hover {
  border-color: var(--ink);
}

.chip:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.chip[aria-pressed='true'] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

/* "왜 물어보나요?" */
.why {
  margin-top: 20px;
  border-radius: var(--radius-md);
  background: var(--surface);
}

.why summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent-text);
  list-style: none;
  cursor: pointer;
}

.why summary::-webkit-details-marker {
  display: none;
}

.why summary::after {
  content: '';
  width: 7px;
  height: 7px;
  margin: -3px 4px 0 0;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.2s;
}

.why[open] summary::after {
  margin-top: 3px;
  transform: rotate(-135deg);
}

.why summary:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
  border-radius: var(--radius-md);
}

.why-body {
  padding: 0 16px 16px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-2);
  word-break: keep-all;
}

.why-body p {
  margin: 0 0 10px;
}

.why-body > :last-child {
  margin-bottom: 0;
}

/* ---------- 시작 화면 ---------- */

.start-hero {
  margin-bottom: 28px;
}

.dial {
  display: block;
  width: 112px;
  height: 112px;
  margin-bottom: 28px;
}

/* 첫 화면의 단 하나의 움직임: 바늘이 흔들리다 방향을 잡는다 */
.dial-needle {
  transform-box: view-box;
  transform-origin: 60px 60px;
  transform: rotate(35deg);
  animation: needle-settle 1.8s cubic-bezier(0.2, 0.9, 0.25, 1) both;
}

@keyframes needle-settle {
  0% {
    transform: rotate(-150deg);
  }
  50% {
    transform: rotate(62deg);
  }
  72% {
    transform: rotate(24deg);
  }
  88% {
    transform: rotate(40deg);
  }
  100% {
    transform: rotate(35deg);
  }
}

.start-title {
  margin: 0 0 14px;
  font-size: clamp(30px, 7vw, 44px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.04em;
  word-break: keep-all;
}

.start-lead {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--muted);
  word-break: keep-all;
}

.promises {
  display: grid;
  gap: 10px;
  margin: 0 0 32px;
  padding: 0;
  list-style: none;
}

.promises li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
}

.promises li::before {
  content: '';
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--sky)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5' fill='none' stroke='%2314172b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 12px no-repeat;
}

.start-actions {
  display: grid;
  gap: 10px;
  justify-items: center;
}

/* ---------- 진단 화면 ---------- */

.progress {
  height: 6px;
  margin-bottom: 28px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
}

.progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--cobalt);
  transition: width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.quiz-step {
  animation: step-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes step-in {
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.quiz-count {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--accent-text);
  font-variant-numeric: tabular-nums;
}

.quiz-title {
  margin: 0 0 28px;
  font-size: clamp(24px, 5.5vw, 30px);
  font-weight: 800;
  line-height: 1.38;
  letter-spacing: -0.03em;
  word-break: keep-all;
}

.options {
  display: grid;
  gap: 10px;
}

.option {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 18px;
  border: 2px solid transparent;
  border-radius: 16px;
  background: var(--surface);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
  text-align: left;
  word-break: keep-all;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.option:hover {
  border-color: var(--line);
}

.option:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.option-mark {
  flex: none;
  width: 22px;
  height: 22px;
  border: 2px solid var(--line);
  border-radius: 50%;
  transition: border-width 0.15s, border-color 0.15s;
}

.option[aria-pressed='true'] {
  border-color: var(--cobalt);
  background: var(--tint);
}

.option[aria-pressed='true'] .option-mark {
  border: 7px solid var(--cobalt);
}

.review {
  display: grid;
  gap: 8px;
  margin: 0 0 28px;
  padding: 0;
  list-style: none;
}

.review-item {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 12px;
  width: 100%;
  padding: 14px 16px;
  border: 0;
  border-radius: 14px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  transition: background 0.15s;
}

.review-item:hover {
  background: var(--tint);
}

.review-item:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.review-q {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.review-a {
  grid-column: 1;
  font-size: 15px;
  font-weight: 600;
  word-break: keep-all;
}

.review-edit {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-text);
}

/* ---------- 결과 화면 ---------- */

.warning {
  margin-bottom: 16px;
  padding: 20px;
  border-radius: 18px;
  background: var(--warn-bg);
}

.warning h2 {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--warn);
}

.warning > p {
  margin: 0 0 10px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--warn-text);
  word-break: keep-all;
}

.warning .why {
  margin-top: 14px;
}

.stores {
  margin: 0 0 12px;
}

.stores dt {
  margin-top: 10px;
  font-weight: 700;
  color: var(--ink);
}

.stores dd {
  margin: 2px 0 0;
}

.type-stage {
  margin-bottom: 24px;
  padding: 28px 24px 24px;
  border-radius: var(--radius-lg);
  background: var(--cobalt);
  color: #fff;
}

.type-caption {
  margin: 0;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.72);
}

.type-name {
  margin: 4px 0 10px;
  font-size: clamp(44px, 11vw, 64px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.type-headline {
  margin: 0 0 24px;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.5;
  word-break: keep-all;
}

.scale {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.scale-seg {
  display: block;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
}

.scale-label {
  display: block;
  margin-top: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.scale .is-current .scale-seg {
  background: var(--sun);
}

.scale .is-current .scale-label {
  font-weight: 700;
  color: var(--sun);
}

.type-body {
  margin: 0 0 20px;
  font-size: 16px;
  line-height: 1.75;
  word-break: keep-all;
}

.note {
  margin: 0 0 24px;
  padding: 16px 18px;
  border-left: 4px solid var(--sun);
  border-radius: 0 14px 14px 0;
  background: var(--surface);
  font-size: 15px;
  line-height: 1.7;
  word-break: keep-all;
}

.steps h2 {
  margin: 8px 0 12px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.steps ul {
  display: grid;
  gap: 8px;
  margin: 0 0 32px;
  padding: 0;
  list-style: none;
}

.steps li {
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--surface);
  font-size: 15px;
  line-height: 1.55;
  word-break: keep-all;
}

.result-actions {
  display: grid;
  gap: 10px;
}

/* ---------- 움직임 줄이기 설정 존중 ---------- */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}

/* ---------- 2부 안내 카드 (결과 화면) ---------- */

.next-card {
  margin: 0 0 24px;
  padding: 22px 20px;
  border: 2px solid var(--cobalt);
  border-radius: 20px;
  background: var(--surface);
}

.next-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  word-break: keep-all;
}

.next-card p {
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.next-actions {
  display: grid;
  gap: 4px;
  justify-items: center;
}

/* ---------- 계좌 안내 화면 ---------- */

.draft-badge {
  display: inline-block;
  margin: 0 0 24px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--warn-bg);
  color: var(--warn);
  font-size: 13px;
  font-weight: 700;
}

.guide {
  margin-bottom: 36px;
}

.guide h2,
.accounts h2,
.compare h2 {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
  word-break: keep-all;
}

.guide > p:not(.note) {
  margin: 0 0 12px;
  font-size: 16px;
  line-height: 1.75;
  word-break: keep-all;
}

.guide .note {
  margin: 16px 0 0;
}

.checklists {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

@media (min-width: 560px) {
  .checklists {
    grid-template-columns: 1fr 1fr;
  }
}

.checklist {
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--surface);
}

.checklist h3 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 800;
}

.checklist-fit h3 {
  color: var(--accent-text);
}

.checklist-unfit h3 {
  color: var(--warn);
}

.checklist ul {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.checklist li {
  position: relative;
  padding-left: 22px;
  font-size: 14px;
  line-height: 1.6;
  word-break: keep-all;
}

.checklist li::before {
  position: absolute;
  left: 0;
  top: 0;
  font-weight: 800;
}

.checklist-fit li::before {
  content: '○';
  color: var(--accent-text);
}

.checklist-unfit li::before {
  content: '×';
  color: var(--warn);
}

.accounts {
  margin-bottom: 36px;
}

.accounts h2:not(:first-child) {
  margin-top: 28px;
}

.account {
  margin-bottom: 10px;
  padding: 20px 20px 4px;
  border: 2px solid transparent;
  border-radius: 20px;
  background: var(--surface);
}

.account.is-focus {
  border-color: var(--cobalt);
}

.account h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.account-full {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.account-tagline {
  margin: 0;
  font-size: 15px;
  color: var(--text-2);
  word-break: keep-all;
}

/* 카드 안의 "자세히 보기"는 카드와 한 몸처럼 */
.account .why {
  margin: 8px -20px 0;
  background: transparent;
}

.account .why summary {
  padding: 14px 20px;
}

.account .why-body {
  padding: 0 20px 16px;
}

.why-body h4 {
  margin: 18px 0 8px;
  font-size: 14px;
  font-weight: 800;
  color: var(--ink);
}

.why-body h4:first-child {
  margin-top: 4px;
}

.bullets {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.bullets li {
  position: relative;
  padding-left: 16px;
}

.bullets li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.7em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cobalt);
}

.bullets-caution li::before {
  background: var(--warn);
}

.facts {
  display: grid;
  gap: 8px;
  margin: 0 0 8px;
}

.facts > div {
  display: grid;
  grid-template-columns: 7.5em 1fr;
  gap: 12px;
}

.facts dt {
  font-weight: 700;
  color: var(--ink);
}

.facts dd {
  margin: 0;
}

/* 표: 좁은 화면에서는 표만 가로로 스크롤 */
.table-wrap {
  overflow-x: auto;
  margin: 0 0 12px;
  border-radius: 14px;
  background: var(--surface);
}

.table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.5;
}

.why-body .table {
  min-width: 420px;
  font-size: 13px;
}

.table th,
.table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  word-break: keep-all;
}

.table thead th {
  font-size: 13px;
  font-weight: 800;
  color: var(--muted);
  white-space: nowrap;
}

.table tbody th {
  font-weight: 700;
  white-space: nowrap;
}

.table tr:last-child th,
.table tr:last-child td {
  border-bottom: 0;
}

.table .is-focus {
  background: var(--tint);
}

.table thead .is-focus {
  color: var(--accent-text);
}

.nowrap {
  white-space: nowrap;
}

.basis {
  margin: 0 0 32px;
  font-size: 13px;
  color: var(--muted);
}

.basis a {
  color: var(--accent-text);
  font-weight: 600;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ---------- 결과: 두 축 설명 ---------- */

.type-leaning {
  margin: 16px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--sun);
}

.reasoning {
  margin-bottom: 24px;
}

.reasoning h2,
.pick h2 {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.axes {
  display: grid;
  gap: 8px;
  margin: 0 0 12px;
}

.axes > div {
  display: grid;
  grid-template-columns: 6.5em 1fr;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--surface);
}

.axes dt {
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.axes dd {
  display: grid;
  gap: 2px;
  margin: 0;
}

.axes strong {
  font-size: 16px;
  font-weight: 800;
}

.axes span {
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-2);
  word-break: keep-all;
}

.axes-rule {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.pick {
  margin: 0 0 32px;
}

.pick > p {
  margin: 0;
  font-size: 15px;
  color: var(--text-2);
}

/* ---------- 두 결과 요약 (시작·계좌 화면 공통) ---------- */

.summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.summary-tile {
  display: grid;
  gap: 2px;
  padding: 18px 16px;
  border: 0;
  border-radius: 18px;
  background: var(--cobalt);
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition: transform 0.1s, background 0.15s;
}

.summary-tile:hover:not(:disabled) {
  background: #2837d9;
}

.summary-tile:active:not(:disabled) {
  transform: scale(0.98);
}

.summary-tile:focus-visible {
  outline: 3px solid var(--sun);
  outline-offset: 3px;
}

.summary-tile:disabled {
  cursor: default;
}

.summary-tile.is-empty {
  border: 2px dashed var(--cobalt);
  background: var(--surface);
  color: var(--ink);
}

.summary-tile.is-empty:hover:not(:disabled) {
  background: var(--tint);
}

.summary-label {
  font-size: 13px;
  font-weight: 600;
  opacity: 0.75;
}

.summary-value {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.2;
}

.summary-hint {
  font-size: 13px;
  font-weight: 600;
  color: var(--sun);
}

.summary-tile.is-empty .summary-hint {
  color: var(--accent-text);
}

/* 시작 화면: 다시 온 사용자 */
.saved h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0 0 14px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.saved-date {
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.saved-note {
  margin: 20px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
  text-align: center;
  word-break: keep-all;
}

.inline-link {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.inline-link:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

/* 계좌 화면: 무엇을 담을까 + 어디에 담을까 */
.combo {
  margin-bottom: 36px;
}

.combo-title {
  margin: 0 0 14px;
  font-size: clamp(24px, 5.5vw, 30px);
  font-weight: 800;
  letter-spacing: -0.03em;
}

.combo-what {
  padding: 18px 20px;
  border-radius: 18px;
  background: var(--surface);
}

.combo-what h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 800;
}

.combo-what h2 span {
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.combo-what .bullets {
  margin-bottom: 12px;
  font-size: 15px;
  line-height: 1.6;
  word-break: keep-all;
}

.combo-what .inline-link {
  font-size: 14px;
}

.where-title {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

/* ---------- 학습 자료 추천 ---------- */

.learn-title {
  margin: 0 0 8px;
  font-size: clamp(26px, 6vw, 34px);
  font-weight: 800;
  letter-spacing: -0.035em;
}

.learn-lead {
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.learn-section {
  margin-top: 36px;
}

.learn-section h2 {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.learn-section .chips {
  margin-top: 0;
}

.level-desc {
  margin: 10px 0 14px;
  font-size: 14px;
  color: var(--muted);
}

.cards {
  display: grid;
  gap: 10px;
}

@media (min-width: 560px) {
  .cards {
    grid-template-columns: 1fr 1fr;
  }
}

.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
  border-radius: 18px;
  background: var(--surface);
}

.card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;
  word-break: keep-all;
}

.card-sub {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.card-why {
  flex: 1;
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-2);
  word-break: keep-all;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 6px 0 4px;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--tint);
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-text);
}

.card-link {
  align-self: flex-start;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 700;
  color: var(--accent-text);
  text-underline-offset: 3px;
}

.card-link:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
  border-radius: 4px;
}

.learn-section .checklists {
  margin-top: 0;
}

/* ---------- 계좌를 만든 다음엔 ---------- */

.after {
  margin-bottom: 36px;
}

.after h2 {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.after-lead {
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-2);
  word-break: keep-all;
}

.after-steps {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.after-step {
  padding: 18px 20px 6px;
  border-radius: 18px;
  background: var(--surface);
}

.after-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.after-num {
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--cobalt);
  color: #fff;
  font-size: 15px;
  font-weight: 800;
}

.after-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
}

.after-effort {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.after-name {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 700;
  color: var(--accent-text);
}

.after-desc,
.after-caution {
  margin: 0 0 10px;
  font-size: 14px;
  line-height: 1.65;
  word-break: keep-all;
}

.after-desc {
  color: var(--text-2);
}

.after-caution {
  padding-left: 12px;
  border-left: 3px solid var(--warn);
  color: var(--text-2);
}

.after-step .why {
  margin: 4px -20px 0;
  background: transparent;
}

.after-step .why summary {
  padding: 12px 20px;
}

.after-step .why-body {
  padding: 0 20px 14px;
}

/* 3층 연금 */
.layers {
  display: grid;
  gap: 4px;
  margin: 4px 0 12px;
  padding: 0;
  list-style: none;
}

.layers li {
  display: grid;
  grid-template-columns: 3em 1fr;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--paper);
}

.layers li.is-mine {
  background: var(--tint);
  outline: 2px solid var(--cobalt);
}

.layer-floor {
  font-size: 14px;
  font-weight: 800;
  color: var(--accent-text);
}

.layer-text {
  display: grid;
  gap: 2px;
  font-size: 13px;
  line-height: 1.5;
}

.layer-text strong {
  font-size: 14px;
  color: var(--ink);
}

.accounts > .why {
  margin: 0 0 12px;
}

/* 결과: 앞으로 벌 돈도 자산 */
.future {
  margin: -8px 0 24px;
}

/* ---------- 해외 투자 알아보기 ---------- */

.feature-link {
  display: grid;
  gap: 4px;
  width: 100%;
  margin-top: 8px;
  padding: 18px 20px;
  border: 0;
  border-radius: 18px;
  background: var(--cobalt);
  color: #fff;
  text-align: left;
  cursor: pointer;
}

.feature-link:hover {
  background: #2837d9;
}

.feature-link:focus-visible {
  outline: 3px solid var(--sun);
  outline-offset: 3px;
}

.feature-link-title {
  font-size: 17px;
  font-weight: 800;
}

.feature-link-sub {
  font-size: 13px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
  word-break: keep-all;
}

.reasons {
  display: grid;
  gap: 10px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}

.reasons li {
  display: flex;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--surface);
}

.reason-num {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--cobalt);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
}

.reasons h3 {
  margin: 2px 0 4px;
  font-size: 16px;
  font-weight: 800;
  word-break: keep-all;
}

.reasons p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.caution-box {
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--warn-bg);
}

.caution-box h3 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 800;
  color: var(--warn);
}

.caution-box .bullets {
  font-size: 14px;
  line-height: 1.65;
  color: var(--warn-text);
  word-break: keep-all;
}

.countries {
  display: grid;
  gap: 10px;
}

@media (min-width: 560px) {
  .countries {
    grid-template-columns: 1fr 1fr;
  }
}

.country {
  padding: 18px;
  border-radius: 18px;
  background: var(--surface);
}

.country.is-home {
  outline: 2px dashed var(--line);
  background: transparent;
}

.country-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.country h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
}

.country-weight {
  margin: 4px 0 12px;
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-text);
}

.country .bullets {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-2);
  word-break: keep-all;
}

.meter {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.meter i {
  width: 14px;
  height: 6px;
  border-radius: 3px;
  background: var(--line);
}

.meter i.on {
  background: var(--cobalt);
}

.meter-text {
  margin-left: 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.proscons {
  margin-bottom: 20px;
}

.proscons h3,
.sub-title {
  margin: 0 0 10px;
  font-size: 17px;
  font-weight: 800;
}

.proscons .checklists {
  margin-top: 0;
}

.proscons h4 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 800;
}

.checklist-fit h4 {
  color: var(--accent-text);
}

.checklist-unfit h4 {
  color: var(--warn);
}

.sub-title {
  margin-top: 8px;
}

.top-list {
  display: grid;
  gap: 6px;
  margin: 0 0 10px;
  padding: 0;
  list-style: none;
}

.top-list li {
  display: grid;
  grid-template-columns: 2em 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--surface);
}

.top-rank {
  font-size: 18px;
  font-weight: 800;
  color: var(--accent-text);
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.top-body {
  min-width: 0;
}

.top-name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 800;
}

.top-name span {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.top-what {
  margin: 2px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-2);
  word-break: keep-all;
}

.top-sector {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--tint);
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-text);
  white-space: nowrap;
}

/* ---------- 투자 용어 사전 ---------- */

.feature-link-alt {
  background: var(--night);
}

.feature-link-alt:hover {
  background: #222745;
}

.search input {
  width: 100%;
  margin: 4px 0 14px;
  padding: 14px 16px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--surface);
  font-size: 16px;
  outline: 2px solid transparent;
  transition: outline-color 0.15s;
}

.search input:focus-visible {
  outline-color: var(--cobalt);
}

.search-count {
  margin: 0 0 8px;
  font-size: 14px;
  color: var(--muted);
}

.word-group {
  margin-top: 28px;
}

.word-group h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.word-group h2 span {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.words {
  display: grid;
  gap: 6px;
  margin: 0;
}

.word {
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--surface);
}

.word.is-highlight {
  outline: 2px solid var(--sun);
}

.word dt {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  margin-bottom: 4px;
  font-size: 16px;
  font-weight: 800;
}

.word-en {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.word dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.word-more {
  display: block;
  margin-top: 8px;
  font-size: 13px;
}

/* ---------- 배당만으로 살 수 있을까 ---------- */

.div-stage {
  margin-top: 8px;
}

.div-amount {
  font-size: clamp(36px, 9vw, 52px);
  word-break: keep-all;
}

.div-tax {
  margin-bottom: 24px;
}

.div-tax p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--warn-text);
  word-break: keep-all;
}

.div-real {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.div-real h2 {
  margin: 0 0 14px;
  font-size: 18px;
  font-weight: 800;
  word-break: keep-all;
}

.real-rows {
  display: grid;
  gap: 10px;
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
}

.real-rows li {
  display: grid;
  grid-template-columns: 4em 1fr auto;
  gap: 10px;
  align-items: center;
}

.real-year {
  font-size: 14px;
  font-weight: 700;
}

.real-bar {
  height: 12px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
}

.real-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--warn);
  transition: width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.real-value {
  font-size: 15px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.real-note {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.age-desc {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-2);
  word-break: keep-all;
}

.learn-section .note {
  margin-top: 12px;
}

/* ---------- 시작 화면 바로가기 메뉴 ---------- */

.quick {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 20px;
}

@media (min-width: 560px) {
  .quick {
    grid-template-columns: repeat(4, 1fr);
  }
}

.quick-tile {
  display: grid;
  justify-items: start;
  gap: 4px;
  padding: 16px;
  border: 0;
  border-radius: 18px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.15s;
}

.quick-tile:hover {
  box-shadow: 0 4px 14px rgba(20, 23, 43, 0.1);
}

.quick-tile:active {
  transform: scale(0.97);
}

.quick-tile:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.quick-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 6px;
  border-radius: 13px;
  background: var(--tint);
  color: var(--accent-text);
}

.quick-label {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.quick-sub {
  font-size: 13px;
  line-height: 1.4;
  color: var(--muted);
  word-break: keep-all;
}

/* ---------- 상단 홈 버튼 ---------- */

.home-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  padding: 8px 12px;
  border: 0;
  border-radius: 999px;
  background: var(--surface);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
}

.home-btn:hover {
  background: var(--tint);
}

.home-btn:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

/* 바로가기 6개: 넓은 화면에선 3칸 × 2줄 */
@media (min-width: 560px) {
  .quick {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* ---------- 증권사 앱 고르기 ---------- */

.brand-table {
  min-width: 0;
}

.brand-table tbody th {
  font-size: 15px;
  letter-spacing: 0.02em;
}

.brand-note {
  margin-left: 8px;
  font-size: 13px;
  color: var(--muted);
}

.official-link {
  display: grid;
  gap: 4px;
  margin-top: 4px;
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--tint);
  text-decoration: none;
  color: inherit;
}

.official-link:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.official-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--accent-text);
}

.official-desc {
  font-size: 13px;
  line-height: 1.55;
  color: var(--text-2);
}

.criteria {
  display: grid;
  gap: 6px;
  margin: 0;
}

.criteria > div {
  display: grid;
  grid-template-columns: 9.5em 1fr;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--surface);
}

@media (max-width: 420px) {
  .criteria > div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}

.criteria dt {
  font-size: 14px;
  font-weight: 800;
}

.criteria dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-2);
  word-break: keep-all;
}

.broker h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
}

.broker-app {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--tint);
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-text);
}

.broker .bullets {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-2);
  word-break: keep-all;
}

.broker-note {
  padding-top: 8px;
  border-top: 1px solid var(--line);
}

/* ---------- 앱 평가 ---------- */

.fb-cta {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  margin-top: 10px;
  padding: 16px 18px;
  border: 2px dashed var(--line);
  border-radius: 18px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.fb-cta:hover {
  border-color: var(--sun);
  background: var(--surface);
}

.fb-cta:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.fb-cta-stars {
  flex: none;
  font-size: 18px;
  letter-spacing: 1px;
  color: var(--sun);
}

.fb-cta-text {
  display: grid;
  gap: 2px;
  font-size: 13px;
  color: var(--muted);
}

.fb-cta-text strong {
  font-size: 16px;
  color: var(--ink);
}

.fb {
  display: grid;
  gap: 18px;
  margin-top: 8px;
}

.fb-stars {
  margin: 0;
  padding: 18px;
  border: 0;
  border-radius: 18px;
  background: var(--surface);
}

.fb-stars legend {
  float: left;
  width: 100%;
  margin-bottom: 8px;
  padding: 0;
}

.stars {
  clear: both;
  display: flex;
  gap: 4px;
}

.star-btn {
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
  transition: transform 0.1s;
}

.star-btn:active {
  transform: scale(0.9);
}

.star-btn:focus-visible {
  outline: 2px solid var(--cobalt);
}

.stars-label {
  margin: 8px 0 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-2);
}

.fb-field {
  display: grid;
  gap: 8px;
}

.fb-optional {
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
}

.fb-field textarea {
  width: 100%;
  padding: 14px 16px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--surface);
  font: inherit;
  font-size: 15px;
  line-height: 1.6;
  resize: vertical;
  outline: 2px solid transparent;
  transition: outline-color 0.15s;
}

.fb-field textarea:focus-visible {
  outline-color: var(--cobalt);
}

.fb-privacy {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
  word-break: keep-all;
}

.btn-primary:disabled {
  opacity: 0.45;
  cursor: default;
}

.fb-done {
  margin-bottom: 16px;
}

/* ---------- 나침반 돌리기 ---------- */

.dial-btn {
  display: block;
  margin: 0 0 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.15s;
}

.dial-btn .dial {
  margin-bottom: 0;
}

.dial-btn:hover {
  transform: scale(1.04);
}

.dial-btn:active {
  transform: scale(0.95);
}

.dial-btn:focus-visible {
  outline: 3px solid var(--cobalt);
  outline-offset: 4px;
}

.dial-needle.is-spinning {
  animation: needle-spin 1.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

/* 여러 바퀴 돌다가 지나쳤다가 되돌아오며 멈춘다 */
@keyframes needle-spin {
  0% {
    transform: rotate(35deg);
  }
  70% {
    transform: rotate(calc(var(--spin-end) + var(--overshoot)));
  }
  86% {
    transform: rotate(calc(var(--spin-end) - var(--overshoot) * 0.4));
  }
  100% {
    transform: rotate(var(--spin-end));
  }
}

/* ---------- 국내 상장 vs 미국 상장 ---------- */

.listing {
  display: grid;
  gap: 8px;
}

@media (min-width: 560px) {
  .listing {
    grid-template-columns: repeat(3, 1fr);
  }
}

.listing-card {
  padding: 16px;
  border-radius: 16px;
  background: var(--surface);
}

.listing-who {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.listing-pick {
  margin: 4px 0 8px;
  font-size: 16px;
  font-weight: 800;
  color: var(--accent-text);
  word-break: keep-all;
}

.listing-why {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-2);
  word-break: keep-all;
}

.listing-note {
  margin-top: 12px;
}

/* ---------- 이런 것도 있어요 (금테크) ---------- */

.h2-sub {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.gold-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 4px 0 16px;
  padding: 0;
  list-style: none;
}

.gold-steps li {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 2px;
  padding: 16px 8px;
  border-radius: 16px;
  background: var(--surface);
  text-align: center;
}

.gold-visual {
  display: grid;
  place-items: end center;
  height: 54px;
}

.gold-amount {
  font-size: 22px;
  font-weight: 800;
  color: #b8860b;
}

.gold-label {
  font-size: 13px;
  font-weight: 700;
  word-break: keep-all;
}

.gold-desc {
  font-size: 13px;
  line-height: 1.45;
  color: var(--muted);
  word-break: keep-all;
}

.gold-withdraw {
  margin: 14px 0;
}

.gold-withdraw p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--warn-text);
  word-break: keep-all;
}

.feature-link-gold {
  background: linear-gradient(135deg, #b8860b, #e0a82e);
}

.feature-link-gold:hover {
  background: linear-gradient(135deg, #a6790a, #d19c26);
}

.extra-cta {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  margin-top: 10px;
  padding: 16px 18px;
  border: 0;
  border-radius: 18px;
  background: #fff6dc;
  text-align: left;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.15s;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .extra-cta {
    background: #3a3014;
  }
}

.extra-cta:hover {
  box-shadow: 0 4px 14px rgba(184, 134, 11, 0.2);
}

.extra-cta:active {
  transform: scale(0.98);
}

.extra-cta:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.extra-badge {
  flex: none;
  padding: 6px 10px;
  border-radius: 999px;
  background: #e0a82e;
  color: #14172b;
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
}

.extra-text {
  display: grid;
  gap: 2px;
  font-size: 13px;
  color: var(--muted);
}

.extra-text strong {
  font-size: 16px;
  color: var(--ink);
}

/* ============================================================
   모의투자 — 새 디자인 방향 시험
   카드 반복 대신 큰 글씨, 나침반 눈금, 선으로 나눈 숫자
   ============================================================ */

.sim-kicker {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--accent-text);
}

.sim-title {
  margin: 0 0 14px;
  font-size: clamp(30px, 7vw, 42px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.04em;
  word-break: keep-all;
}

.sim-rules {
  margin: 8px 0 28px;
  padding: 0;
  list-style: none;
  counter-reset: rule;
  border-top: 1px solid var(--line);
}

.sim-rules li {
  counter-increment: rule;
  display: grid;
  grid-template-columns: 2em 1fr;
  gap: 8px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 15px;
  line-height: 1.6;
  word-break: keep-all;
}

.sim-rules li::before {
  content: counter(rule);
  font-size: 20px;
  font-weight: 800;
  color: var(--accent-text);
}

/* 진행: 나침반 눈금 */
.sim-progress {
  margin-bottom: 22px;
}

.sim-month {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0 0 10px;
  font-size: 14px;
  color: var(--muted);
}

.sim-month strong {
  font-size: 20px;
  color: var(--ink);
}

.sim-step {
  margin-left: auto;
  font-size: 13px;
  font-weight: 700;
}

.sim-ticks {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 18px;
}

.sim-ticks i {
  flex: 1;
  height: 8px;
  border-radius: 2px;
  background: var(--line);
}

.sim-ticks i.moment {
  height: 18px;
}

.sim-ticks i.on {
  background: var(--cobalt);
}

/* 상황 헤드라인: 카드 대신 굵은 왼쪽 선 */
.sim-moment {
  padding: 4px 0 4px 16px;
  border-left: 5px solid var(--cobalt);
  animation: step-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.sim-moment.mood-down {
  border-left-color: var(--warn);
}

.sim-moment.mood-flat {
  border-left-color: var(--muted);
}

.sim-headline {
  margin: 0 0 6px;
  font-size: clamp(24px, 6vw, 32px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.035em;
  word-break: keep-all;
}

.mood-down .sim-headline {
  color: var(--warn);
}

.sim-detail {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-2);
  word-break: keep-all;
}

.sim-chart {
  margin: 18px -4px 6px;
}

.sim-chart-legend {
  margin: 2px 4px 0;
  font-size: 13px;
  color: var(--muted);
}

/* 숫자: 선으로만 나눈다 */
.sim-numbers {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  margin: 16px 0 22px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.sim-numbers > div {
  padding: 14px 12px 14px 0;
}

.sim-numbers > div + div {
  padding-left: 12px;
  border-left: 1px solid var(--line);
}

.sim-numbers dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.sim-numbers dd {
  margin: 4px 0 0;
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  word-break: keep-all;
}

.sim-numbers .sim-big {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.sim-numbers .sim-delta {
  margin-top: 2px;
  font-size: 13px;
  color: var(--text-2);
}

@media (max-width: 420px) {
  .sim-numbers {
    grid-template-columns: 1fr 1fr;
  }
  .sim-numbers > div:first-child {
    grid-column: 1 / -1;
    border-bottom: 1px solid var(--line);
  }
  .sim-numbers > div:nth-child(2) {
    padding-left: 0;
    border-left: 0;
  }
}

/* 선택 버튼 */
.sim-choices {
  display: grid;
  gap: 10px;
}

.sim-choice {
  display: grid;
  gap: 2px;
  padding: 16px 18px;
  border: 2px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.1s;
}

.sim-choice:hover:not(:disabled) {
  border-color: var(--cobalt);
}

.sim-choice:active:not(:disabled) {
  transform: scale(0.98);
}

.sim-choice:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.sim-choice:disabled {
  opacity: 0.45;
  cursor: default;
}

.sim-choice strong {
  font-size: 17px;
  font-weight: 800;
}

.sim-choice span {
  font-size: 13px;
  color: var(--muted);
}

.sim-choice.is-sell strong {
  color: var(--warn);
}

.sim-choice.is-buy strong {
  color: var(--accent-text);
}

/* 결과 */
.sim-final {
  margin: 0;
  font-size: clamp(40px, 10vw, 56px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.sim-final-sub {
  margin: 6px 0 24px;
  font-size: 15px;
  color: var(--text-2);
}

.sim-compare {
  margin: 0 0 28px;
  border-top: 1px solid var(--line);
}

.sim-compare > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}

.sim-compare dt {
  font-size: 15px;
  color: var(--text-2);
  word-break: keep-all;
}

.sim-compare dd {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.sim-compare .is-me dt,
.sim-compare .is-me dd {
  color: var(--accent-text);
  font-weight: 800;
}

.sim-behavior,
.sim-vs {
  margin-bottom: 24px;
}

.sim-behavior h2,
.sim-vs h2 {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
  word-break: keep-all;
}

.sim-behavior p,
.sim-vs p {
  margin: 0 0 10px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-2);
  word-break: keep-all;
}

.sim-vs-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-bottom: 12px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  font-size: 14px;
  color: var(--muted);
}

.sim-vs-row strong {
  margin-left: 4px;
  font-size: 18px;
  color: var(--ink);
}

.sim-actions {
  margin-top: 20px;
}

/* 홈 화면 입구 */
.sim-cta {
  display: grid;
  gap: 4px;
  width: 100%;
  margin-top: 20px;
  padding: 20px;
  border: 0;
  border-left: 6px solid var(--sun);
  border-radius: 6px 18px 18px 6px;
  background: var(--night);
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition: transform 0.1s;
}

.sim-cta:active {
  transform: scale(0.985);
}

.sim-cta:focus-visible {
  outline: 3px solid var(--sun);
  outline-offset: 3px;
}

.sim-cta-kicker {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--sun);
}

.sim-cta strong {
  font-size: 18px;
  font-weight: 800;
  word-break: keep-all;
}

.sim-cta > span:last-child {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.72);
  word-break: keep-all;
}

/* 결과 화면 입구 */
.sim-link {
  display: grid;
  gap: 2px;
  width: 100%;
  margin: 16px 0 0;
  padding: 14px 16px;
  border: 2px solid var(--cobalt);
  border-radius: 14px;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.sim-link:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.sim-link strong {
  font-size: 15px;
  font-weight: 800;
  color: var(--accent-text);
}

.sim-link span {
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-2);
  word-break: keep-all;
}

/* 평가: 선택지 묶음 */
.fb-pick {
  margin: 0;
  padding: 0;
  border: 0;
}

.fb-pick legend {
  margin-bottom: 8px;
  padding: 0;
}

.fb-pick .chips {
  margin-top: 0;
}

/* 모의투자 v2: 끝난 뒤 시장 공개 */
.sim-reveal {
  margin-bottom: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.sim-reveal h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.sim-reveal > p:last-child {
  margin: 4px 0 0;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-2);
  word-break: keep-all;
}

.sim-extra {
  padding-left: 12px;
  border-left: 3px solid var(--sun);
}

/* ============================================================
   모의투자: 현재 지점 화살표와 선택 후 오름·내림 효과
   ============================================================ */

.sim-chart {
  position: relative;
  border-radius: 16px;
}

/* 끝 점 화살표가 방향대로 살짝 까딱임 */
.dot-arrow {
  transform-box: fill-box;
  transform-origin: center;
}

.dot-up { animation: nudge-up 1.4s ease-in-out infinite; }
.dot-down { animation: nudge-down 1.4s ease-in-out infinite; }
.dot-flat { animation: nudge-right 1.4s ease-in-out infinite; }

@keyframes nudge-up {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

@keyframes nudge-down {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(3px); }
}

@keyframes nudge-right {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(3px); }
}

/* 효과 레이어 */
.sim-fx {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  border-radius: 16px;
}

/* 오를 때: 초록빛이 은은하게 번짐 */
.sim-chart.fx-up::before,
.sim-chart.fx-down::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  pointer-events: none;
  animation: fx-glow 1s ease-out both;
}

.sim-chart.fx-up::before {
  background: radial-gradient(60% 70% at 75% 40%, rgba(46, 158, 107, 0.22), transparent 70%);
}

/* 떨어질 때: 붉은빛이 두 번 깜빡이고 그래프가 살짝 떨림 */
.sim-chart.fx-down::before {
  background: radial-gradient(70% 80% at 75% 60%, rgba(194, 65, 12, 0.22), transparent 70%);
  animation: fx-alarm 0.9s ease-out both;
}

.sim-chart.fx-down {
  animation: fx-shake 0.42s ease-in-out 2;
}

@keyframes fx-glow {
  0% { opacity: 0; }
  35% { opacity: 1; }
  100% { opacity: 0.6; }
}

@keyframes fx-alarm {
  0% { opacity: 0; }
  20% { opacity: 1; }
  40% { opacity: 0.3; }
  60% { opacity: 1; }
  100% { opacity: 0.5; }
}

@keyframes fx-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

/* 떠오르는 ▲ / 떨어지는 ▼ */
.fx-mark {
  position: absolute;
  font-size: 16px;
  font-weight: 800;
  opacity: 0;
}

.fx-up .fx-mark { color: #2e9e6b; bottom: 30%; animation: float-up 1s ease-out forwards; }
.fx-down .fx-mark { color: #c2410c; top: 25%; animation: fall-down 1s ease-in forwards; }
.fx-flat .fx-mark { display: none; }

.fx-mark.m1 { right: 22%; animation-delay: 0s; }
.fx-mark.m2 { right: 12%; animation-delay: 0.15s; font-size: 13px; }
.fx-mark.m3 { right: 30%; animation-delay: 0.3s; font-size: 11px; }

@keyframes float-up {
  0% { opacity: 0; transform: translateY(10px); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-36px); }
}

@keyframes fall-down {
  0% { opacity: 0; transform: translateY(-10px); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(36px); }
}

/* 변화 표시 칩 */
.fx-chip {
  position: absolute;
  top: 4px;
  right: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
  animation: chip-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.fx-up .fx-chip { background: #e3f5ec; color: #1f7a52; }
.fx-down .fx-chip { background: #fde7dd; color: #b03a0a; }
.fx-flat .fx-chip { background: var(--surface); color: var(--muted); border: 1px solid var(--line); }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .fx-up .fx-chip { background: #143a2a; color: #7ee0b0; }
  :root:not([data-theme='light']) .fx-down .fx-chip { background: #3d1c10; color: #ffab85; }
}

@keyframes chip-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: scale(1); }
}

/* 효과가 도는 동안 버튼 잠금 */
.sim-choices.is-busy .sim-choice {
  pointer-events: none;
  opacity: 0.55;
  transition: opacity 0.2s;
}

/* ---------- 모의투자: 시작 비중 고르기 ---------- */

.sim-pct {
  margin: 4px 0 8px;
  padding: 0;
  border: 0;
}

.sim-pct legend {
  margin-bottom: 10px;
  padding: 0;
  font-size: 16px;
  font-weight: 800;
}

.sim-pct-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.sim-pct-btn {
  display: grid;
  gap: 2px;
  justify-items: center;
  padding: 14px 6px;
  border: 2px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  cursor: pointer;
  transition: border-color 0.15s, transform 0.12s;
}

.sim-pct-btn strong {
  font-size: 20px;
  font-weight: 800;
}

.sim-pct-btn span {
  font-size: 13px;
  color: var(--muted);
}

.sim-pct-btn:hover {
  border-color: var(--cobalt);
}

.sim-pct-btn:active {
  transform: scale(0.96);
}

.sim-pct-btn[aria-pressed='true'] {
  border-color: var(--cobalt);
  background: var(--tint);
}

.sim-pct-btn[aria-pressed='true'] strong {
  color: var(--accent-text);
}

.sim-pct-btn:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.sim-pct-note {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--muted);
  word-break: keep-all;
}

/* ---------- 모의투자: 얼마나 팔거나 살지 ---------- */

.sim-amount {
  padding: 18px;
  border: 2px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
  animation: step-in 0.25s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.sim-amount-q {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 800;
}

.sim-amount-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 8px;
}

.sim-amount-btn {
  display: grid;
  gap: 2px;
  justify-items: center;
  padding: 14px 6px;
  border: 2px solid var(--line);
  border-radius: 14px;
  background: var(--paper);
  cursor: pointer;
  transition: border-color 0.15s, transform 0.12s;
}

.sim-amount-btn strong {
  font-size: 16px;
  font-weight: 800;
}

.sim-amount-btn span {
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.sim-amount-btn.is-sell strong { color: var(--warn); }
.sim-amount-btn.is-buy strong { color: var(--accent-text); }
.sim-amount-btn.is-sell:hover { border-color: var(--warn); }
.sim-amount-btn.is-buy:hover { border-color: var(--cobalt); }
.sim-amount-btn:active { transform: scale(0.96); }

.sim-amount-btn:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.sim-amount .btn-link {
  display: block;
  margin: 4px auto 0;
}

/* ---------- 모의투자 결과: 비중 변화 ---------- */

.sim-ratio {
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--tint);
  font-size: 14px;
}

.sim-ratio strong {
  font-size: 16px;
  color: var(--accent-text);
}

.sim-vs .sim-vs-start {
  margin-top: -2px;
  font-size: 14px;
}

.sim-vs-start strong {
  color: var(--ink);
}

@media (max-width: 380px) {
  .sim-pct-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ---------- 1억 목표 ---------- */

/* 홈 바로가기의 넓은 타일 */
.quick-tile.is-wide {
  grid-column: 1 / -1;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 14px;
  align-items: center;
}

.quick-tile.is-wide .quick-icon {
  grid-row: 1 / span 2;
  margin-bottom: 0;
  background: var(--grad-brand, var(--cobalt));
  color: #fff;
}

/* 기간표 */
.goal-head,
.goal-row {
  display: grid;
  grid-template-columns: 1.1fr 1fr 1fr;
  gap: 8px;
  align-items: center;
}

.goal-head {
  padding: 0 16px 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.goal-rows {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.goal-row {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  text-align: left;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.12s;
}

.goal-row:hover {
  border-color: var(--cobalt);
}

.goal-row:active {
  transform: scale(0.99);
}

.goal-row:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.goal-row.is-selected {
  border-color: var(--cobalt);
  background: var(--tint);
}

.goal-amount {
  font-size: 16px;
  font-weight: 800;
}

.goal-amount em {
  margin-left: 6px;
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
  color: var(--accent-text);
}

.goal-inv {
  font-size: 15px;
  font-weight: 800;
  color: var(--accent-text);
}

.goal-sav {
  font-size: 14px;
  color: var(--muted);
}

.goal-custom {
  margin: 14px 0 0;
}

.goal-custom label {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.goal-custom-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.goal-custom-row input {
  width: 110px;
  padding: 10px 12px;
  border: 2px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  color: var(--ink);
}

.goal-custom-row input:focus-visible {
  outline: none;
  border-color: var(--cobalt);
}

.goal-custom-row .chip {
  margin: 0;
}

/* 고른 금액 자세히 */
.goal-detail {
  margin-top: 28px;
  padding: 24px 20px 20px;
  border-radius: var(--radius-card, 20px);
  background: var(--night);
  color: #fff;
}

.goal-detail-kicker {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--sky);
}

.goal-big {
  margin: 4px 0 6px;
  font-size: clamp(34px, 9vw, 46px);
  font-weight: 800;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.goal-range {
  margin: 0 0 26px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
  word-break: keep-all;
}

/* 이정표 */
.goal-track {
  position: relative;
  height: 64px;
  margin: 0 18px 26px 6px;
}

.goal-line {
  position: absolute;
  top: 7px;
  left: 0;
  right: 0;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--sky), var(--sun));
}

.goal-stop {
  position: absolute;
  top: 0;
  display: grid;
  justify-items: center;
  gap: 2px;
  transform: translateX(-50%);
  white-space: nowrap;
}

.goal-stop i {
  width: 18px;
  height: 18px;
  border: 3px solid var(--night);
  border-radius: 50%;
  background: var(--sky);
}

.goal-stop:last-child i {
  background: var(--sun);
}

.goal-stop strong {
  font-size: 13px;
  font-weight: 800;
}

.goal-stop span {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  font-variant-numeric: tabular-nums;
}

/* 조건 스위치 (어두운 판 위) */
.goal-switches {
  display: grid;
  gap: 8px;
  margin-bottom: 16px;
}

.goal-switch {
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
}

.goal-switch .switch-sub {
  color: rgba(255, 255, 255, 0.7);
}

.goal-switch[aria-checked='true'] .switch-sub {
  color: var(--sun);
  font-weight: 700;
}

.goal-switch .switch-track {
  background: rgba(255, 255, 255, 0.2);
}

.goal-facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 0;
}

.goal-facts > div {
  padding: 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.07);
}

.goal-facts dt {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  word-break: keep-all;
}

.goal-facts dd {
  display: grid;
  gap: 2px;
  margin: 4px 0 0;
  font-size: 17px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.goal-facts dd span {
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
}

/* 1억의 효과 */
.goal-power {
  margin-top: 32px;
}

.goal-power h2,
.goal-lesson h2 {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.goal-power > p {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-2);
  word-break: keep-all;
}

.goal-power strong {
  color: var(--ink);
}

.goal-bars {
  display: grid;
  gap: 12px;
  margin-bottom: 14px;
}

.goal-bars > div {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 10px;
  align-items: center;
}

.goal-bars span {
  grid-column: 1 / -1;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.goal-bars i {
  height: 14px;
  border-radius: 7px;
  transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.goal-bars .bar-me {
  background: var(--sky);
}

.goal-bars .bar-money {
  background: var(--sun);
}

.goal-bars em {
  font-size: 14px;
  font-style: normal;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.goal-power .goal-power-note {
  padding: 12px 14px;
  border-left: 4px solid var(--sun);
  border-radius: 0 12px 12px 0;
  background: var(--surface);
  font-size: 14px;
}

/* 핵심 교훈 */
.goal-lesson {
  margin: 32px 0 8px;
  padding: 20px;
  border-radius: var(--radius-card, 20px);
  background: var(--tint);
}

.goal-lesson ul {
  display: grid;
  gap: 8px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}

.goal-lesson li {
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--surface);
  font-size: 14px;
  word-break: keep-all;
}

.goal-lesson li strong {
  color: var(--accent-text);
}

.goal-lesson p {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-2);
  word-break: keep-all;
}

@media (max-width: 380px) {
  .goal-facts {
    grid-template-columns: 1fr;
  }
}

/* ---------- 예시 계획 ---------- */

.plan-inputs {
  display: grid;
  gap: 18px;
  margin: 8px 0 28px;
}

.plan-q {
  margin: 0;
  padding: 0;
  border: 0;
}

.plan-q legend {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding: 0;
  font-size: 15px;
  font-weight: 800;
}

.plan-q .chips {
  margin-top: 0;
}

.plan-auto {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--tint);
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-text);
}

.plan-opts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 6px;
}

.plan-opt {
  display: grid;
  gap: 2px;
  justify-items: center;
  padding: 12px 8px;
  border: 2px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.12s;
}

.plan-opt strong {
  font-size: 14px;
  font-weight: 800;
  word-break: keep-all;
}

.plan-opt span {
  font-size: 11px;
  color: var(--muted);
}

.plan-opt:hover {
  border-color: var(--cobalt);
}

.plan-opt:active {
  transform: scale(0.97);
}

.plan-opt:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.plan-opt[aria-pressed='true'] {
  border-color: var(--cobalt);
  background: var(--tint);
}

.plan-opt[aria-pressed='true'] strong {
  color: var(--accent-text);
}

/* 결과 판 */
.plan-result {
  padding: 24px 20px 20px;
  border-radius: var(--radius-card, 20px);
  background: var(--night);
  color: #fff;
}

.plan-phase {
  margin-top: 18px;
}

.plan-phase-label {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.75);
}

.plan-bar {
  display: flex;
  gap: 3px;
  height: 18px;
}

.plan-bar i {
  border-radius: 5px;
  transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.plan-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.plan-legend li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.plan-legend i {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

.plan-legend strong {
  color: #fff;
  font-variant-numeric: tabular-nums;
}

.plan-outcome {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.plan-outcome-label {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--sky);
}

.plan-outcome .goal-range {
  margin-bottom: 0;
}

/* 그릇 설명 */
.plan-buckets {
  margin-top: 32px;
}

.plan-buckets h2 {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.plan-bucket {
  margin-bottom: 10px;
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-left: 5px solid var(--b);
  border-radius: 6px 16px 16px 6px;
  background: var(--surface);
}

.plan-bucket-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin-bottom: 6px;
}

.plan-bucket-head i {
  display: none;
}

.plan-bucket-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
}

.plan-bucket-head span {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.plan-bucket p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.plan-bucket .plan-inside {
  margin-top: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--paper);
  font-size: 13px;
  color: var(--ink);
}

.plan-note {
  margin: 12px 0 0;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--warn-bg);
  font-size: 14px;
  line-height: 1.65;
  color: var(--warn-text);
  word-break: keep-all;
}

.plan-note-good {
  background: var(--tint);
  color: var(--ink);
}

.plan-rules {
  margin: 0 0 10px;
  padding-left: 1.2em;
}

.plan-rules li {
  margin-bottom: 6px;
  line-height: 1.6;
}

.plan-next {
  margin: 20px 0 0;
  font-size: 13px;
  color: var(--muted);
  text-align: center;
}

.goal-to-plan {
  margin: 28px 0 8px;
}

/* 홈: 저장된 계획이 있으면 요약을 강조 */
.quick-tile.is-saved .quick-sub {
  font-weight: 700;
  color: var(--accent-text);
}

.quick-tile.is-wide + .quick-tile.is-wide .quick-icon {
  background: linear-gradient(135deg, #6d7bff, #8b5cf6);
}

/* ============================================================
   나만의 자금 계획: 한 장 요약 카드
   들어올 때 빛이 한 번 쓸고, 단계가 차례로 떠오르고, 숫자가 세어진다
   ============================================================ */

.plan-card {
  position: relative;
  overflow: hidden;
  margin: 4px 0 14px;
  padding: 24px 20px 20px;
  border-radius: 24px;
  background:
    radial-gradient(120% 60% at 0% 0%, rgba(51, 70, 245, 0.45), transparent 60%),
    radial-gradient(100% 60% at 100% 100%, rgba(139, 92, 246, 0.35), transparent 60%),
    #14172b;
  color: #fff;
  box-shadow: 0 18px 40px rgba(20, 23, 43, 0.28);
}

/* 처음 열릴 때 빛이 한 번 쓸고 지나감 */
.plan-card::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 45%;
  background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.12), transparent);
  transform: skewX(-18deg);
  animation: pc-shine 1.4s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
  pointer-events: none;
}

@keyframes pc-shine {
  from { left: -60%; }
  to { left: 130%; }
}

.pc-brand {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.6);
}

.pc-title {
  margin: 10px 0 0;
  font-size: 18px;
  font-weight: 800;
  color: var(--sky);
}

.pc-name {
  margin: 2px 0 18px;
  font-size: clamp(26px, 7vw, 32px);
  font-weight: 800;
  letter-spacing: -0.04em;
}

/* 단계 */
.pc-steps {
  position: relative;
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 단계 사이를 잇는 세로선이 위에서 아래로 그려짐 */
.pc-steps::before {
  content: '';
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 21px;
  width: 2px;
  background: rgba(255, 255, 255, 0.15);
  transform-origin: top;
  animation: pc-line 0.8s 0.15s ease-out both;
}

@keyframes pc-line {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}

.pc-step {
  position: relative;
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 12px;
  align-items: start;
  padding: 14px 14px 14px 0;
  border-radius: 16px;
  animation: pc-rise 0.55s calc(0.2s + var(--i) * 0.14s) cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes pc-rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

.pc-num {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--c);
  font-size: 19px;
  font-weight: 800;
  color: #fff;
  box-shadow: 0 0 0 5px #14172b;
  animation: pc-pop 0.5s calc(0.3s + var(--i) * 0.14s) cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.pc-num.is-light { color: #14172b; }

@keyframes pc-pop {
  from { transform: scale(0.3); }
  to { transform: scale(1); }
}

.pc-body {
  padding: 2px 0 0;
}

.pc-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.pc-step-name {
  font-size: 18px;
  font-weight: 800;
}

.pc-amount {
  font-size: 20px;
  font-weight: 800;
  color: var(--sun);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.pc-where {
  margin: 2px 0 0;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.pc-line {
  margin: 4px 0 0;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  word-break: keep-all;
}

.pc-note {
  margin: 6px 0 0 56px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
}

/* 결과 */
.pc-outcome {
  margin-top: 16px;
  padding: 16px 18px;
  border-radius: 18px;
  background: rgba(255, 216, 77, 0.12);
  animation: pc-rise 0.6s 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.pc-out-label {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--sky);
}

.pc-out-big {
  margin: 2px 0 2px;
  font-size: clamp(32px, 9vw, 42px);
  font-weight: 800;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.pc-out-sub {
  margin: 0;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.72);
}

.plan-save {
  margin-bottom: 30px;
}

.plan-section-title {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.plan-result {
  margin-top: 4px;
}

/* ================================================================
   v4 구조 (모든 디자인 공통): 제목, 아래 탭, 목록, 홈 카드, 소개
   색은 토큰으로만 쓰고, 밤하늘 색은 theme-night.css에서 정한다
   ================================================================ */

:root {
  --btn-bg: var(--ink);
  --btn-fg: var(--paper);
  --surface-2: var(--tint);
  --up: #1f9d63;
  --down: #c2410c;
  --tabbar-bg: color-mix(in srgb, var(--paper) 88%, transparent);
}

/* 굵은 고딕 + 명조를 섞은 제목 */
.t-strong {
  display: block;
  font-weight: 800;
  letter-spacing: -0.045em;
}

.t-serif {
  display: block;
  font-family: 'Noto Serif KR', 'Noto Serif CJK KR', 'Nanum Myeongjo', 'AppleMyungjo', 'Batang', serif;
  font-size: 1.04em;
  font-weight: 500;
  letter-spacing: -0.025em;
}

/* 긴 두 줄 제목(자세한 화면)은 조금 작게 */
.screen:not(.home):not(.hub) .page-title {
  font-size: clamp(28px, 7.6vw, 38px);
}

.page-title {
  margin: 6px 0 10px;
  font-size: clamp(34px, 9.5vw, 46px);
  line-height: 1.14;
  word-break: keep-all;
}

.page-lead {
  margin: 0 0 22px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--muted);
  word-break: keep-all;
}

/* 아래 탭이 있는 화면은 바닥을 비워둔다 */
.screen.home,
.screen.hub {
  padding-bottom: calc(104px + env(safe-area-inset-bottom, 0px));
}

.home-greet {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.home-sub {
  margin: 30px 0 4px;
  font-size: 15px;
  font-weight: 700;
  color: var(--muted);
}

/* ---------- 아래 탭 ---------- */
.tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 60;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  width: min(100%, 560px);
  margin: 0 auto;
  padding: 8px 8px calc(10px + env(safe-area-inset-bottom, 0px));
  background: var(--tabbar-bg);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  backdrop-filter: blur(18px) saturate(1.4);
  border-top: 1px solid var(--line);
}

.tab {
  display: grid;
  justify-items: center;
  gap: 3px;
  padding: 6px 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.15s, transform 0.12s;
}

.tab.is-on {
  color: var(--ink);
}

.tab:active {
  transform: scale(0.92);
}

.tab:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: -2px;
}

/* ---------- 목록 (탭 화면, 홈 아래) ---------- */
.hub-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.hub-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 18px 4px;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
}

.hub-row svg {
  color: var(--muted);
  transition: transform 0.2s;
}

.hub-row:hover svg {
  transform: translateX(3px);
}

.hub-row:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
  border-radius: 8px;
}

.hub-text {
  display: grid;
  gap: 3px;
}

.hub-text strong {
  font-size: 17px;
  font-weight: 700;
}

.hub-text span {
  font-size: 13px;
  color: var(--muted);
  word-break: keep-all;
}

.hub-row.is-star {
  margin-bottom: 8px;
  padding: 20px 18px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--surface);
}

.hub-settings {
  margin-top: 32px;
}

.hub-settings h2 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--muted);
}

.hub-settings .design-switch {
  justify-content: flex-start;
  margin: 0 0 12px;
}

.hub-privacy {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
  word-break: keep-all;
}

/* ---------- 홈 메인 카드: 월급 → 그릇 ---------- */
.hp-card {
  margin: 14px 0 0;
  padding: 20px 18px 16px;
  border: 1px solid var(--line);
  border-radius: 28px;
  background: var(--surface);
}

.hp-flow {
  margin: 0;
  padding: 0;
  list-style: none;
}

.hp-row {
  position: relative;
  display: grid;
  grid-template-columns: 52px 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 7px 0;
}

/* 고리와 고리를 잇는 짧은 선 */
.hp-row + .hp-row::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 25px;
  width: 2px;
  height: 16px;
  border-radius: 1px;
  background: var(--line);
}

.hp-ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
}

.hp-ring > svg {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
}

.hp-ring-track {
  fill: var(--surface-2);
  stroke: var(--line);
  stroke-width: 3;
}

.hp-ring-fill {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.hp-ring.is-plain {
  border-radius: 50%;
  background: var(--surface-2);
}

.hp-ring-icon {
  position: relative;
  display: grid;
  place-items: center;
  color: var(--ink);
}

.hp-text {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.hp-text strong {
  font-size: 16px;
  font-weight: 700;
}

.hp-text span {
  font-size: 13px;
  color: var(--muted);
}

.hp-amt {
  font-size: 17px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.hp-amt.is-in {
  color: var(--up);
}

.hp-next {
  margin: 10px 0 0;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--surface-2);
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted);
  word-break: keep-all;
}

.hp-goal {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.hp-goal-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.hp-goal-head span {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.hp-goal-head strong {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.hp-bar {
  height: 6px;
  margin-top: 10px;
  border-radius: 3px;
  background: var(--surface-2);
  overflow: hidden;
}

.hp-bar i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--sun);
  transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.hp-goal-note {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.hp-actions {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 8px;
  margin-top: 16px;
}

.hp-check,
.hp-more {
  padding: 13px 12px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s, color 0.2s;
}

.hp-check {
  border: 0;
  background: var(--btn-bg);
  color: var(--btn-fg);
}

.hp-check.is-on {
  border: 1.5px solid var(--up);
  background: transparent;
  color: var(--up);
}

.hp-more {
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
}

.hp-check:active,
.hp-more:active {
  transform: scale(0.97);
}

.hp-fine {
  margin: 10px 0 0;
  font-size: 11px;
  text-align: center;
  color: var(--muted);
}

/* 계획이 없을 때: 예시를 흐리게 깔고 버튼 */
.hp-empty {
  position: relative;
  margin-top: 14px;
}

.hp-empty-preview {
  opacity: 0.38;
  filter: blur(1.5px);
  pointer-events: none;
}

.hp-empty-preview .hp-card {
  margin: 0;
}

.hp-empty-cta {
  position: absolute;
  inset: auto 14px 16px;
  display: grid;
  gap: 12px;
  text-align: center;
}

.hp-empty-cta p {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  word-break: keep-all;
}

/* 홈 칩: 성향·자금 결과는 작게 */
.home-chips {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 12px;
}

.home-chip {
  display: grid;
  gap: 2px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
}

.home-chip span {
  font-size: 13px;
  color: var(--muted);
}

.home-chip strong {
  font-size: 16px;
  font-weight: 700;
}

.home-chips > :only-child {
  grid-column: 1 / -1;
}

.home-chip.is-cta {
  border-style: dashed;
}

/* ---------- 소개 (처음 온 사람) ---------- */
.ob {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  max-width: 560px;
  margin: 0 auto;
}

.ob-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 18px 24px 0;
  font-size: 15px;
  font-weight: 700;
}

.ob-track {
  display: flex;
  flex: 1;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.ob-track::-webkit-scrollbar {
  display: none;
}

.ob-slide {
  display: flex;
  flex-direction: column;
  flex: 0 0 100%;
  padding: 7vh 24px 8px;
  scroll-snap-align: start;
}

.ob-title {
  margin: 0;
  font-size: clamp(36px, 10vw, 48px);
  line-height: 1.12;
}

.ob-sub {
  margin: 12px 0 0;
  font-size: 15px;
  color: var(--muted);
  word-break: keep-all;
}

.ob-visual {
  display: grid;
  flex: 1;
  align-items: center;
  margin-top: 24px;
}

.ob-card {
  padding: 22px 20px;
  border: 1px solid var(--line);
  border-radius: 28px;
  background: var(--surface);
}

.ob-diag-cap {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.ob-diag-type {
  margin: 4px 0 14px;
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.ob-meter {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.ob-meter i {
  height: 6px;
  border-radius: 3px;
  background: var(--surface-2);
}

.ob-meter i.on {
  background: var(--sun);
}

.ob-diag-sub {
  margin: 14px 0 0;
  font-size: 14px;
  color: var(--muted);
}

.ob-curve {
  position: relative;
  height: 240px;
  margin: 0 -24px;
}

.ob-curve svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.ob-pt {
  position: absolute;
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.ob-pt span {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
}

.ob-pt-1 {
  left: 24px;
  bottom: 30%;
}

.ob-pt-2 {
  right: 20%;
  top: 0;
  text-align: right;
}

.ob-sim svg {
  width: 100%;
  height: 120px;
  margin: 8px 0;
}

.ob-chip-down {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--down) 18%, transparent);
  color: var(--down);
  font-size: 13px;
  font-weight: 700;
}

.ob-sim-btns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.ob-sim-btns span {
  padding: 10px 0;
  border: 1px solid var(--line);
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  color: var(--muted);
}

.ob-sim-btns span.on {
  border-color: var(--ink);
  color: var(--ink);
}

.ob-bottom {
  display: grid;
  gap: 10px;
  padding: 10px 24px calc(18px + env(safe-area-inset-bottom, 0px));
}

.ob-dots {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.ob-dots button {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: var(--line);
  cursor: pointer;
  transition: width 0.25s, background 0.25s;
}

.ob-dots button.on {
  width: 22px;
  background: var(--ink);
}

.ob-primary,
.ob-secondary {
  width: 100%;
  padding: 17px 20px;
  border-radius: 999px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.12s, opacity 0.2s;
}

.ob-primary {
  border: 0;
  background: var(--btn-bg);
  color: var(--btn-fg);
}

.ob-secondary {
  border: 0;
  background: var(--surface-2);
  color: var(--ink);
}

.ob-primary:active,
.ob-secondary:active {
  transform: scale(0.98);
}

.ob-primary:focus-visible,
.ob-secondary:focus-visible {
  outline: 3px solid var(--sun);
  outline-offset: 3px;
}

.ob-promise {
  margin: 4px 0 0;
  font-size: 13px;
  text-align: center;
  color: var(--muted);
}

/* ---------- 미국 대표 기업 순위 목록 ---------- */
.tl-pills {
  display: flex;
  gap: 6px;
  margin: 4px 0 14px;
  overflow-x: auto;
  scrollbar-width: none;
}

.tl-pill {
  flex: none;
  padding: 9px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.tl-pill[aria-pressed='true'] {
  background: var(--btn-bg);
  border-color: var(--btn-bg);
  color: var(--btn-fg);
}

.tl-pill.is-static {
  cursor: default;
  color: var(--muted);
}

.tl-banner {
  word-break: keep-all;
  margin: 0 0 12px;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--surface-2);
  font-size: 14px;
  line-height: 1.5;
}

.tl-head,
.tl-row {
  display: grid;
  grid-template-columns: 28px 44px 1fr auto;
  align-items: center;
  gap: 12px;
}

.tl-head {
  padding: 0 4px 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.tl-head span:nth-child(2) {
  grid-column: 2 / 4;
}

.tl-rows {
  margin: 0;
  padding: 0;
  list-style: none;
}

.tl-row {
  padding: 12px 4px;
  border-bottom: 1px solid var(--line);
}

.tl-rank {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 800;
  color: var(--muted);
}

.tl-rank.is-medal {
  color: #1b1b1b;
}

.tl-rank.m1 { background: #f5c542; }
.tl-rank.m2 { background: #c9ced6; }
.tl-rank.m3 { background: #e0915a; }

.tl-mono {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--surface-2);
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.tl-name {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.tl-name strong {
  font-size: 16px;
  font-weight: 700;
}

.tl-name span {
  font-size: 13px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tl-cap {
  font-size: 17px;
  font-weight: 700;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.tl-cap small {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted);
}

/* 화면에 고정된 요소(아래 탭, 계산기 아래 막대)는 화면이 열릴 때의 떠오르는 움직임에서 뺀다.
   움직임이 위치를 잠깐 덮어써서 옆으로 밀려 보이는 문제가 있었다 */
.screen > :is(.tabbar, .dock) {
  animation: none !important;
}

/* 모의투자 v3: 나라 고르기와 실제 시기 공개 */
.sim-country-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.sim-country-row .sim-pct-btn strong {
  font-size: 17px;
}

.sim-reveal-when {
  margin: -4px 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.sim-source {
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
}

.sim-source a {
  color: inherit;
  text-decoration: underline;
}

/* 모의투자: 매일 갱신되는 코스피 */
.sim-live {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 2px 10px;
  margin: 0 0 18px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
}

.sim-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--up, #1f9d63);
  box-shadow: 0 0 0 0 rgba(99, 230, 168, 0.6);
  animation: live-pulse 2s ease-out infinite;
}

@keyframes live-pulse {
  0% { box-shadow: 0 0 0 0 rgba(99, 230, 168, 0.55); }
  100% { box-shadow: 0 0 0 9px rgba(99, 230, 168, 0); }
}

.sim-live-text {
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.sim-live-text strong {
  font-size: 16px;
}

.sim-live-text em {
  margin-left: 2px;
  font-style: normal;
  font-weight: 700;
}

.sim-live-text .is-up { color: var(--up, #1f9d63); }
.sim-live-text .is-down { color: var(--down, #c2410c); }

.sim-live-sub {
  grid-column: 2;
  font-size: 13px;
  color: var(--muted);
}

/* ================================================================
   v5 타이포·접근성 보정
   (index.css보다 늦게 불러오는 이곳에 둬야 실제로 적용된다)
   ================================================================ */

html {
  -webkit-text-size-adjust: 100%;
}

body {
  line-height: 1.6;
  /* 숫자 폭 고정: 금액·기간이 세로로 줄 맞음 */
  font-variant-numeric: tabular-nums;
}

/* 한글 단어 중간 끊김 방지 + 긴 URL·숫자가 카드 밖으로 튀는 것 방지
   (anywhere는 표 칸을 글자 단위로 좁힐 수 있어 break-word를 쓴다) */
p, li, td, th, dd, label, .plan-inside, .disclaimer {
  word-break: keep-all;
  overflow-wrap: break-word;
}

/* 입력칸이 16px보다 작으면 iOS가 화면을 확대한다.
   :where로 우선순위를 0으로 둬서, 계산기처럼 일부러 크게 만든 칸은 그대로 */
:where(input:not([type='checkbox']):not([type='radio']):not([type='range']), select, textarea) {
  font-size: 16px;
}

/* 어두운 바탕에서 보조 글자를 조금 더 또렷하게 */
.pc-out-sub, .plan-inside {
  opacity: 0.86;
}

/* 보조 글자 최소 13px */
.sim-live-sub, small {
  font-size: 13px;
}

/* 계획 카드의 결과(1억까지)가 늦게 떠서 안 뜨는 줄 알고 넘기는 것 방지 (0.75초 → 0.25초) */
.pc-outcome {
  animation-delay: 0.25s;
}

/* ===== 탭 목록 위계: 큰 카드 + 한 줄 목록 + 완료 배지 ===== */
.hub-cards { display: grid; gap: 10px; margin: 0 0 18px; }
.hub-card {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  width: 100%; text-align: left; padding: 18px; border-radius: 18px;
  border: 1px solid var(--line, rgba(255, 255, 255, 0.14));
  background: rgba(255, 255, 255, 0.08); color: inherit; cursor: pointer;
  transition: transform 0.12s, background 0.12s;
}
.hub-card:hover { background: rgba(255, 255, 255, 0.11); }
.hub-card:active { transform: scale(0.99); }
.hub-card .hub-text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.hub-card strong { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; word-break: keep-all; }
.hub-card .sub { font-size: 13.5px; color: var(--muted); line-height: 1.45; word-break: keep-all; }
.hub-card-side { display: flex; align-items: center; gap: 8px; flex: none; }

.hub-badge {
  flex: none; font-size: 12.5px; font-weight: 500; padding: 4px 9px; border-radius: 999px;
  border: 1px solid var(--line, rgba(255, 255, 255, 0.14)); color: var(--muted); white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.hub-badge.done { color: #63e6a8; border-color: rgba(99, 230, 168, 0.45); }
.hub-badge.todo { color: #ffd66b; border-color: rgba(255, 214, 107, 0.45); }
.hub-row .hub-badge { margin-right: 4px; }

.hub-details { margin-top: 12px; font-size: 13.5px; color: var(--muted); }
.hub-details summary { cursor: pointer; }
.hub-details .design-switch { margin-top: 8px; }

/* ===== 홈: 다음 할 일 하나 ===== */
.home-next {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  width: 100%; text-align: left; padding: 20px 18px; border-radius: 20px;
  border: 1px solid rgba(255, 214, 107, 0.5);
  background: linear-gradient(135deg, rgba(255, 214, 107, 0.16), rgba(255, 255, 255, 0.06));
  color: inherit; cursor: pointer; transition: transform 0.12s;
}
.home-next:active { transform: scale(0.99); }
.home-next.is-done { border-color: rgba(99, 230, 168, 0.5); background: linear-gradient(135deg, rgba(99, 230, 168, 0.14), rgba(255, 255, 255, 0.06)); }
.home-next-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.home-next small { font-size: 12.5px; font-weight: 600; letter-spacing: 0.02em; color: #ffd66b; }
.home-next.is-done small { color: #63e6a8; }
.home-next strong { font-size: 21px; font-weight: 800; letter-spacing: -0.03em; word-break: keep-all; }
.home-next span { font-size: 14px; color: var(--muted); word-break: keep-all; }

.home-quick { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0 4px; }
.home-quick button {
  padding: 12px 8px; border-radius: 14px; font-size: 13.5px; font-weight: 600;
  border: 1px solid var(--line, rgba(255, 255, 255, 0.14));
  background: rgba(255, 255, 255, 0.06); color: inherit; cursor: pointer;
}
.home-quick button:hover { background: rgba(255, 255, 255, 0.1); }

.home .home-sub { margin: 22px 0 8px; }

@media (prefers-reduced-motion: reduce) {
  .hub-card, .home-next { transition: none; }
}

/* 목록 한 줄: 글자 · (배지) · 화살표가 한 줄에 */
.hub-row {
  grid-template-columns: 1fr auto auto;
}

/* 홈 "지금 할 일" 카드: 제목은 또렷하게, 설명만 흐리게
   (.home-next span 규칙이 제목을 감싼 .home-next-text까지 흐리게 만들던 문제) */
.home-next .home-next-text {
  color: var(--ink);
}

.home-next .home-next-text > span {
  color: var(--muted);
}
```

## src/App.jsx
<a id="src-app-jsx"></a>

```jsx
import { useCallback, useEffect, useState } from 'react'
import Start from './screens/Start'
import Quiz from './screens/Quiz'
import Result from './screens/Result'
import Account from './screens/Account'
import Calculator from './screens/Calculator'
import Learn from './screens/Learn'
import Global from './screens/Global'
import Words from './screens/Words'
import Dividend from './screens/Dividend'
import Brokers from './screens/Brokers'
import Feedback from './screens/Feedback'
import Extras from './screens/Extras'
import Sim from './screens/Sim'
import Goal from './screens/Goal'
import Plan from './screens/Plan'
import Track from './screens/Track'
import Review from './screens/Review'
import Money from './screens/Money'
import Retro from './screens/Retro'
import Rates from './screens/Rates'
import { applyRates, loadRates } from './lib/rates'
import { readStatus } from './lib/status'
import { hashFor, isTab, readScreen } from './lib/router'
import { loadPlanInput, makePlan } from './lib/plan'
import { diagnose } from './lib/diagnosis'
import { QUESTIONS } from './data/questions'
import { FUND_QUESTIONS } from './data/fundQuestions'
import { clearSaved, loadAnswers, loadFunds, saveAnswers, saveFunds } from './lib/storage'
import { HomeContext } from './components/HomeContext'
import Hub from './screens/Hub'
import './App.css'
// 밤하늘 디자인의 바탕 (상단바 고정, 화면 진입 움직임, 접이식 배지). 색은 theme-night.css가 덮어쓴다
import './theme.css'
// 디자인 v4 밤하늘 (data-design="night"일 때만 적용, 기본)
import './theme-night.css'
import './screens/Tools.css'

// 화면 흐름 (03 기능명세서 2장)
// 시작 → 성향 5문항 → 결과 → (선택) 자금 3문항 → 계좌 안내
//                         └────────────→ 계산기
const ONBOARDED = 'invest-compass:onboarded'
const readOnboarded = () => {
  try {
    return localStorage.getItem(ONBOARDED) === '1'
  } catch {
    return false
  }
}

function AppScreens({ screen, setScreen, tab }) {
  const [onboarded, setOnboarded] = useState(readOnboarded)
  const markOnboarded = () => {
    try {
      localStorage.setItem(ONBOARDED, '1')
    } catch {
      // 저장이 막혀도 이번에는 넘어간다
    }
    setOnboarded(true)
  }
  // 저장된 진단 기록 { answers, at } — 다시 접속해도 그대로 불러온다
  const [diag, setDiag] = useState(() => loadAnswers())
  const [fundRec, setFundRec] = useState(() => loadFunds())
  const answers = diag?.answers ?? null
  const funds = fundRec?.answers ?? null
  const [calc, setCalc] = useState({ rate: 5, from: 'start' })
  const [learnFrom, setLearnFrom] = useState('start')
  const [globalFrom, setGlobalFrom] = useState('start')
  const [wordsFrom, setWordsFrom] = useState('start')
  const [dividendFrom, setDividendFrom] = useState('words')
  const [extrasFrom, setExtrasFrom] = useState('start')
  const [simFrom, setSimFrom] = useState('start')
  const [plan, setPlan] = useState({ from: 'goal', monthly: null })
  const [goalMonthly, setGoalMonthly] = useState(null)
  const [trackBackup, setTrackBackup] = useState(false) // 더보기 → 백업으로 들어왔는지
  const [moneySheet, setMoneySheet] = useState(null) // 돈 관리에 들어가자마자 열 기록 창 ('income' | 'transfer' | 'expense') // 다른 화면에서 1억 화면을 특정 금액으로 열 때

  const openLearn = (from) => {
    setLearnFrom(from)
    setScreen('learn')
  }

  const openGlobal = (from) => {
    setGlobalFrom(from)
    setScreen('global')
  }

  const openWords = (from) => {
    setWordsFrom(from)
    setScreen('words')
  }

  const openCalculator = (rate, from) => {
    setCalc({ rate, from })
    setScreen('calc')
  }

  // 계획 화면 열기: 계좌 안내처럼 위쪽에서 그려지는 화면도 쓰므로 모든 화면보다 먼저 정의한다
  const openPlan = (from, monthly = null) => {
    setPlan({ from, monthly })
    setScreen('plan')
  }

  if (screen === 'quiz') {
    return (
      <Quiz
        key="quiz"
        questions={QUESTIONS}
        onExit={() => setScreen(tab)}
        onDone={(result) => {
          setDiag(saveAnswers(result))
          setScreen('result')
        }}
      />
    )
  }

  if (screen === 'funds') {
    return (
      <Quiz
        key="funds"
        questions={FUND_QUESTIONS}
        onExit={() => setScreen(answers ? 'result' : 'start')}
        onDone={(result) => {
          setFundRec(saveFunds(result))
          setScreen('account')
        }}
      />
    )
  }

  if (screen === 'result' && answers) {
    return (
      <Result
        answers={answers}
        hasFunds={Boolean(funds)}
        onHome={() => setScreen('start')}
        onRetry={() => setScreen('quiz')}
        onCalculate={(rate) => openCalculator(rate, 'result')}
        onFunds={() => setScreen('funds')}
        onShowAccount={() => setScreen('account')}
        onLearn={() => openLearn('result')}
        onGlobal={() => openGlobal('result')}
        onSim={() => {
          setSimFrom('result')
          setScreen('sim')
        }}
      />
    )
  }

  if (screen === 'account' && funds) {
    return (
      <Account
        answers={answers}
        funds={funds}
        onBack={() => setScreen(answers ? 'result' : 'start')}
        onRetry={() => setScreen('funds')}
        onCalculate={(rate) => openCalculator(rate, 'account')}
        onShowResult={() => setScreen('result')}
        onLearn={() => openLearn('account')}
        onPlan={() => openPlan('account')}
      />
    )
  }

  if (screen === 'learn') {
    return (
      <Learn
        exp={answers ? diagnose(answers).exp : null}
        onBack={() => setScreen(learnFrom)}
        onGlobal={() => openGlobal('learn')}
        onWords={() => openWords('learn')}
        onExtras={() => {
          setExtrasFrom('learn')
          setScreen('extras')
        }}
      />
    )
  }

  if (screen === 'global') {
    return <Global onBack={() => setScreen(globalFrom)} />
  }

  if (screen === 'words') {
    return (
      <Words
        onBack={() => setScreen(wordsFrom)}
        onDividend={() => {
          setDividendFrom('words')
          setScreen('dividend')
        }}
      />
    )
  }

  if (screen === 'dividend') {
    return <Dividend onBack={() => setScreen(dividendFrom)} />
  }

  if (screen === 'track') {
    // 저장된 계획의 monthly는 만원 단위라 원으로 바꿔 넘긴다
    const planInput = loadPlanInput()
    const planned = planInput ? makePlan({ ...planInput, monthly: planInput.monthly * 10_000 }) : null
    const buckets = planned ? [...new Set(planned.phases.flatMap((ph) => Object.keys(ph.split)))] : []
    return (
      <Track
        focusBackup={trackBackup}
        buckets={buckets}
        onBack={() => {
          setTrackBackup(false)
          setScreen(tab)
        }}
        onReview={() => setScreen('review')}
        onMoney={() => setScreen('money')}
      />
    )
  }

  if (screen === 'review') {
    return <Review onBack={() => setScreen(tab)} />
  }

  if (screen === 'rates') {
    return <Rates onBack={() => setScreen(tab)} />
  }

  if (screen === 'retro') {
    return <Retro onBack={() => setScreen(tab)} />
  }

  if (screen === 'money' || screen === 'budget') {
    return (
      <Money
        key={moneySheet ?? 'money'}
        startSheet={moneySheet}
        onBack={() => {
          setMoneySheet(null)
          setScreen(tab)
        }}
      />
    )
  }


  if (screen === 'goal') {
    return (
      <Goal
        key={goalMonthly ?? 'goal'}
        initialMonthly={goalMonthly}
        onBack={() => {
          setGoalMonthly(null)
          setScreen(tab)
        }}
        onPlan={(m) => openPlan('goal', m)}
      />
    )
  }

  if (screen === 'plan') {
    return (
      <Plan
        key={`${plan.from}-${plan.monthly}`}
        answers={answers}
        funds={funds}
        initialMonthly={plan.monthly}
        onBack={() => setScreen(plan.from)}
      />
    )
  }

  if (screen === 'sim') {
    return <Sim answers={answers} onBack={() => setScreen(simFrom)} />
  }

  if (screen === 'extras') {
    return <Extras onBack={() => setScreen(extrasFrom)} />
  }

  if (screen === 'feedback') {
    return <Feedback onBack={() => setScreen(tab)} />
  }

  if (screen === 'brokers') {
    return <Brokers onBack={() => setScreen(tab)} />
  }

  if (screen === 'calc') {
    return (
      <Calculator
        key={calc.rate}
        initialRate={calc.rate}
        onBack={() => setScreen(calc.from)}
      />
    )
  }

  const clearAll = () => {
    clearSaved()
    setDiag(null)
    setFundRec(null)
    setOnboarded(false)
    setScreen('start')
  }

  // 목록·홈의 완료 표시용. 저장소만 읽으므로 렌더마다 불러도 가볍다
  const status = readStatus()

  // 목록에서 고른 화면으로 (돌아올 곳은 지금 탭)
  const go = (to) => {
    if (to === 'backup') {
      setTrackBackup(true)
      return setScreen('track')
    }
    if (to === 'plan') return openPlan(tab)
    if (to === 'calc') return openCalculator(5, tab)
    if (to === 'learn') return openLearn(tab)
    if (to === 'words') return openWords(tab)
    if (to === 'global') return openGlobal(tab)
    if (to === 'sim') {
      setSimFrom(tab)
      return setScreen('sim')
    }
    if (to === 'extras') {
      setExtrasFrom(tab)
      return setScreen('extras')
    }
    if (to === 'dividend') {
      setDividendFrom(tab)
      return setScreen('dividend')
    }
    return setScreen(to)
  }

  if (screen.startsWith('tab-')) {
    return (
      <Hub tab={screen} onTab={setScreen} go={go} status={status} onClear={clearAll} />
    )
  }

  return (
    <Start
      diag={diag}
      funds={fundRec}
      onboarded={onboarded}
      status={status}
      onStart={() => {
        markOnboarded()
        setScreen('quiz')
      }}
      onBrowse={markOnboarded}
      onShowResult={() => setScreen('result')}
      onShowAccount={() => setScreen('account')}
      onFunds={() => setScreen('funds')}
      onPlan={() => openPlan('start')}
      onMoney={(sheet = null) => {
        setMoneySheet(sheet)
        setScreen('money')
      }}
      onRetro={() => setScreen('retro')}
      onGoal={() => setScreen('goal')}
      onTab={setScreen}
    />
  )
}

// 어느 화면에서든 상단 뒤로 가기·하단 탭·브라우저 뒤로 가기가 전부 통한다 (주소: #/화면이름)
export default function App() {
  const [screen, setScreenState] = useState(readScreen)
  const [tab, setTab] = useState(() => (isTab(readScreen()) ? readScreen() : 'start'))

  // 화면 이동 = 주소 이동. 같은 화면이면 기록을 쌓지 않는다
  // 홈·탭 화면으로 가면 그 탭을 기억한다 (자세한 화면의 뒤로 가기가 그곳으로)
  const go = useCallback((to) => {
    if (isTab(to)) setTab(to)
    setScreenState(to)
  }, [])

  const setScreen = useCallback(
    (to) => {
      if (to !== readScreen()) window.history.pushState({ screen: to }, '', hashFor(to))
      go(to)
    },
    [go],
  )

  // 브라우저 뒤로/앞으로 → 화면 맞추기
  useEffect(() => {
    const onPop = () => go(readScreen())
    window.addEventListener('popstate', onPop)
    if (!window.location.hash) window.history.replaceState({ screen: 'start' }, '', '#/')
    // 예전 탭 주소로 들어오면 주소창도 새 이름으로 바꿔 둔다
    else if (hashFor(readScreen()) !== window.location.hash) window.history.replaceState({ screen: readScreen() }, '', hashFor(readScreen()))
    return () => window.removeEventListener('popstate', onPop)
  }, [go])

  // 이번 달 예적금 금리를 불러와 1억·계획 계산의 적금 금리로 (없으면 연 3% 가정 그대로)
  const [, setRatesReady] = useState(false)
  useEffect(() => {
    let alive = true
    loadRates().then((r) => {
      if (!alive || !r) return
      applyRates(r)
      setRatesReady(true) // 다시 그려서 바뀐 금리로 계산
    })
    return () => {
      alive = false
    }
  }, [])

  // 화면이 바뀌면 맨 위로
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  return (
    <HomeContext.Provider value={() => setScreen('start')}>
      <AppScreens screen={screen} setScreen={setScreen} tab={tab} />
    </HomeContext.Provider>
  )
}
```

## src/components/BrandMark.jsx
<a id="src-components-brandmark-jsx"></a>

```jsx
export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18">
        <g transform="rotate(35 12 12)">
          <path d="M12 2 L15.5 12 L8.5 12 Z" fill="var(--sun)" />
          <path d="M12 22 L15.5 12 L8.5 12 Z" fill="#fff" opacity="0.85" />
        </g>
      </svg>
    </span>
  )
}
```

## src/components/HomeContext.js
<a id="src-components-homecontext-js"></a>

```js
import { createContext } from 'react'

// 어느 화면에서든 홈(시작 화면)으로 가는 함수
export const HomeContext = createContext(null)
```

## src/components/HomePlanCard.jsx
<a id="src-components-homeplancard-jsx"></a>

```jsx
import { BUCKETS, makePlan, summarize } from '../lib/plan'
import { duration } from '../lib/goal'

// 12.5만원처럼 소수 한 자리까지 (반올림 때문에 합이 어긋나지 않게)
const man = (won) => `${(Math.round(won / 1e3) / 10).toLocaleString('ko-KR')}만원`

// 아이콘 둘레의 진행률 고리
function Ring({ value, color, children }) {
  const r = 22
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <span className="hp-ring">
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r={r} className="hp-ring-track" />
        <circle
          cx="26"
          cy="26"
          r={r}
          className="hp-ring-fill"
          style={{ stroke: color, strokeDasharray: c, strokeDashoffset: c * (1 - v) }}
        />
      </svg>
      <span className="hp-ring-icon">{children}</span>
    </span>
  )
}

const ICON = {
  in: <path d="M4 12h12m-4-4 4 4-4 4M20 5v14" />,
  emergency: <path d="M12 3a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8Zm0 8v7a2 2 0 0 1-4 0" />,
  savings: (
    <>
      <rect x="4" y="7" width="16" height="12" rx="2" />
      <path d="M8 7V5h8v2M12 11v4" />
    </>
  ),
  isa: <path d="M4 18 9 12l4 3 7-8M15 7h5v5" />,
  pension: (
    <>
      <path d="M5 21V10l7-5 7 5v11" />
      <path d="M10 21v-6h4v6" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON[name]}
    </svg>
  )
}

/**
 * planInput: 저장된 계획 조건 (없으면 예시)
 * status: 돈 관리 기록에서 읽은 이번 달 상태 (lib/status.js). 비상금 잔액·모은 달 수
 * demo: 소개 화면용 예시 (버튼 없음)
 */
export default function HomePlanCard({ planInput, status = null, onOpen, onRecord, demo = false }) {
  const input = planInput ?? { monthly: 70, cushion: 'some', purpose: 'mid', tax: 'yes', style: 'balanced' }
  const plan = makePlan({ ...input, monthly: input.monthly * 10_000 })
  const summary = summarize(plan, input)
  const first = plan.phases[0]
  const last = plan.phases[plan.phases.length - 1]
  // 진행은 돈 관리에 적은 실제 기록으로: 비상금 잔액, 모으기를 기록한 달 수
  const emergencyNow = demo ? 1_000_000 : (status?.emergency ?? 0)
  const done = demo ? 4 : (status?.savedMonthCount ?? 0)
  const savedThisMonth = demo ? 0 : (status?.saved ?? 0)
  // 지금 단계: 비상금이 아직 다 안 찼으면 첫 단계, 다 찼으면 다음 단계 (합계가 항상 매달 저축액과 같다)
  const filling = Boolean(first.split.emergency) && emergencyNow < (plan.emergencyNeed || 0)
  const phase = filling ? first : last
  const ORDER = ['emergency', 'savings', 'isa', 'pension']
  const steps = ORDER.filter((k) => phase.split[k] > 0).map((k) => ({
    key: k,
    name: k === 'emergency' ? '비상금' : BUCKETS[k].name,
    amount: phase.split[k],
  }))
  const m = status?.month ?? 0

  // 비상금: 실제 비상금 잔액만큼 채워짐 / 나머지: 매달 저축액 중 몫
  const share = (key) => (phase.split[key] ?? 0) / (input.monthly * 10_000)
  const ringValue = (s) => (s.key === 'emergency' ? (plan.emergencyNeed ? emergencyNow / plan.emergencyNeed : 1) : share(s.key))
  const ringNote = (s) => {
    if (s.key === 'emergency') return `${man(plan.emergencyNeed)} 중 ${man(Math.min(plan.emergencyNeed, Math.max(0, emergencyNow)))}`
    return `매달의 ${Math.round(share(s.key) * 100)}%`
  }
  // 홈 카드는 1억 진행을 보여준다 (3년 안에 쓸 돈만 그 시기에 모이는 돈으로)
  const total = Number.isFinite(plan.months) && input.purpose !== 'short' ? plan.months : null

  return (
    <article className={`hp-card${demo ? ' is-demo' : ''}`} aria-label="나만의 자금 계획">
      <ol className="hp-flow">
        <li className="hp-row">
          <span className="hp-ring is-plain">
            <span className="hp-ring-icon">
              <Icon name="in" />
            </span>
          </span>
          <span className="hp-text">
            <strong>월급에서</strong>
            <span>매달 모으는 돈</span>
          </span>
          <span className="hp-amt is-in">+{input.monthly}만원</span>
        </li>
        {steps.map((s) => (
          <li key={s.key} className="hp-row">
            <Ring value={ringValue(s)} color={BUCKETS[s.key].color}>
              <Icon name={s.key} />
            </Ring>
            <span className="hp-text">
              <strong>{s.name}</strong>
              <span>{ringNote(s)}</span>
            </span>
            <span className="hp-amt">{man(s.amount)}</span>
          </li>
        ))}
      </ol>
      {filling && (
        <p className="hp-next">
          비상금을 다 채우면({first.months}개월) 그 몫이{' '}
          {Object.keys(last.split)
            .filter((k) => k !== 'emergency')
            .map((k) => `${BUCKETS[k].name} ${man(last.split[k])}`)
            .join(', ')}
          으로 바뀌어요
        </p>
      )}

      <div className="hp-goal">
        <div className="hp-goal-head">
          <span>{total ? '1억까지' : summary.outcome.label}</span>
          <strong>{total ? `약 ${duration(total)}` : summary.outcome.big}</strong>
        </div>
        {total && (
          <>
            <div className="hp-bar" aria-hidden="true">
              <i style={{ width: `${Math.max(2, Math.min(100, (done / total) * 100))}%` }} />
            </div>
            <p className="hp-goal-note">
              {done ? `모으기를 기록한 달 ${done}번` : '이번 달 모으기를 기록해 보세요'}
            </p>
          </>
        )}
      </div>

      {!demo && (
        <>
          <div className="hp-actions">
            <button type="button" className={`hp-check${savedThisMonth ? ' is-on' : ''}`} onClick={onRecord}>
              {savedThisMonth ? `✓ ${m}월 ${man(savedThisMonth)} 모음` : '이번 달 모으기 기록'}
            </button>
            <button type="button" className="hp-more" onClick={onOpen}>
              계획 자세히
            </button>
          </div>
          <p className="hp-fine">돈 관리에 모으기를 적으면 고리와 막대가 채워져요</p>
        </>
      )}
    </article>
  )
}
```

## src/components/Onboarding.jsx
<a id="src-components-onboarding-jsx"></a>

```jsx
import { useRef, useState } from 'react'
import HomePlanCard from './HomePlanCard'
import { monthsTo, duration } from '../lib/goal'

// 2번째 장 곡선의 숫자: 매달 50만원, 연 5%
const M_HALF = monthsTo(50_000_000, 500_000, 5)
const M_FULL = monthsTo(100_000_000, 500_000, 5)

function DiagVisual() {
  return (
    <div className="ob-card ob-diag">
      <p className="ob-diag-cap">지금 답변으로 본 출발점</p>
      <p className="ob-diag-type">중립형</p>
      <div className="ob-meter" aria-hidden="true">
        <i className="on" />
        <i className="on" />
        <i />
      </div>
      <p className="ob-diag-sub">감수할 마음과 감당할 여건을 따로 봤어요</p>
    </div>
  )
}

function CurveVisual() {
  // 화면 아래를 가로지르는 곡선과 두 점
  return (
    <div className="ob-curve">
      <svg viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="obArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 190 C 90 165, 150 140, 200 105 S 300 40, 360 30 L 360 220 L 0 220 Z" fill="url(#obArea)" />
        <path d="M0 190 C 90 165, 150 140, 200 105 S 300 40, 360 30" fill="none" stroke="#fff" strokeWidth="2.5" />
        <circle cx="96" cy="162" r="6" fill="#fff" />
        <circle cx="262" cy="56" r="6" fill="#FFD84D" />
      </svg>
      <p className="ob-pt ob-pt-1">
        5천만원<span>{duration(M_HALF)}</span>
      </p>
      <p className="ob-pt ob-pt-2">
        1억원<span>{duration(M_FULL)}</span>
      </p>
    </div>
  )
}

function SimVisual() {
  return (
    <div className="ob-card ob-sim">
      <span className="ob-chip-down">▼ 18% 떨어졌어요</span>
      <svg viewBox="0 0 300 120" aria-hidden="true">
        <path d="M0 70 C 40 60, 70 40, 110 30 S 160 70, 190 95 S 260 80, 300 60" fill="none" stroke="#fff" strokeWidth="2.5" />
        <circle cx="190" cy="95" r="6" fill="#FF8A7A" />
      </svg>
      <div className="ob-sim-btns" aria-hidden="true">
        <span>팔기</span>
        <span className="on">그대로 두기</span>
        <span>더 사기</span>
      </div>
    </div>
  )
}

const SLIDES = [
  { strong: '방향을', serif: '찾아드려요', sub: '6문항, 1분이면 나의 출발점을 알 수 있어요', visual: <DiagVisual /> },
  { strong: '1억까지', serif: '얼마나 걸릴까', sub: '매달 50만원이면 이만큼 걸려요', visual: <CurveVisual /> },
  { strong: '월급이 들어오면', serif: '어디로 갈까', sub: '비상금부터 차례로, 내 계획을 한눈에', visual: <HomePlanCard demo /> },
  { strong: '떨어질 때의 나를', serif: '미리 만나봐요', sub: '가상의 1,000만원으로 하락장을 겪어봐요', visual: <SimVisual /> },
]

export default function Onboarding({ onStart, onBrowse }) {
  const [index, setIndex] = useState(0)
  const track = useRef(null)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  const goTo = (i) => {
    const el = track.current
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="ob">
      <div className="ob-brand">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#fff" fillOpacity="0.14" />
          <path d="M12 4 14 12h-4z" fill="#FFD84D" />
          <path d="M12 20 14 12h-4z" fill="#fff" />
        </svg>
        투자 나침반
      </div>

      <div
        className="ob-track"
        ref={track}
        onScroll={onScroll}
        aria-roledescription="carousel"
        aria-label="투자 나침반 소개"
      >
        {SLIDES.map((s, i) => (
          <section key={s.strong} className="ob-slide" aria-label={`${i + 1} / ${SLIDES.length}`}>
            <h1 className="ob-title">
              <span className="t-strong">{s.strong}</span>
              <span className="t-serif">{s.serif}</span>
            </h1>
            <p className="ob-sub">{s.sub}</p>
            <div className="ob-visual">{s.visual}</div>
          </section>
        ))}
      </div>

      <div className="ob-bottom">
        <div className="ob-dots" role="tablist" aria-label="소개 넘기기">
          {SLIDES.map((s, i) => (
            <button
              key={s.strong}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`${i + 1}번째 소개`}
              className={index === i ? 'on' : ''}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="ob-primary" onClick={onStart}>
          진단 시작하기
        </button>
        <button type="button" className="ob-secondary" onClick={onBrowse}>
          둘러보기
        </button>
        <p className="ob-promise">로그인 없음 · 개인정보 수집 없음 · 종목 추천 없음</p>
      </div>
    </div>
  )
}
```

## src/components/PlanCard.jsx
<a id="src-components-plancard-jsx"></a>

```jsx
import { useEffect, useRef, useState } from 'react'

// 숫자가 올라가며 세어지는 효과 (움직임 줄이기 설정이면 바로 표시)
function useCountUp(target, ms = 700) {
  const [v, setV] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || target === from.current) {
      from.current = target
      setV(target)
      return
    }
    const start = performance.now()
    const a = from.current
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms)
      const e = 1 - Math.pow(1 - t, 3)
      setV(a + (target - a) * e)
      if (t < 1) raf = requestAnimationFrame(tick)
      else from.current = target
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return v
}

function Amount({ value }) {
  const v = useCountUp(Math.round(value / 1e4))
  return <>{Math.round(v).toLocaleString('ko-KR')}만원</>
}

function Duration({ months, text }) {
  const v = useCountUp(months ?? 0, 900)
  if (months == null || !Number.isFinite(months)) return <>{text}</>
  const m = Math.round(v)
  const y = Math.floor(m / 12)
  const r = m % 12
  return <>약 {y === 0 ? `${r}개월` : r === 0 ? `${y}년` : `${y}년 ${r}개월`}</>
}

/**
 * 한 장 요약 카드. summary는 lib/plan.js의 summarize() 결과
 * 조건이 바뀌면 version이 바뀌어 단계가 다시 차례로 떠오른다
 */
export default function PlanCard({ summary, version }) {
  return (
    <article className="plan-card" aria-label="나만의 자금 계획 요약">
      <header className="pc-head">
        <span className="pc-brand">투자 나침반</span>
        <p className="pc-title">{summary.title}</p>
        <h2 className="pc-name">나만의 자금 계획</h2>
      </header>

      <ol className="pc-steps" key={version}>
        {summary.steps.map((s, i) => (
          <li key={s.key} className="pc-step" style={{ '--i': i, '--c': s.color }}>
            <span className={`pc-num${s.key === 'savings' ? ' is-light' : ''}`}>{i + 1}</span>
            <div className="pc-body">
              <div className="pc-row">
                <strong className="pc-step-name">{s.name}</strong>
                <span className="pc-amount">
                  <Amount value={s.amount} />
                </span>
              </div>
              <p className="pc-where">{s.where}</p>
              <p className="pc-line">{s.line}</p>
            </div>
          </li>
        ))}
      </ol>
      {summary.note && <p className="pc-note">{summary.note}</p>}

      <footer className="pc-outcome">
        <p className="pc-out-label">{summary.outcome.label}</p>
        <p className="pc-out-big">
          <Duration months={summary.monthsValue} text={summary.outcome.big} />
        </p>
        <p className="pc-out-sub">{summary.outcome.sub}</p>
      </footer>
    </article>
  )
}
```

## src/components/QuickMenu.jsx
<a id="src-components-quickmenu-jsx"></a>

```jsx
// 시작 화면의 앱형 바로가기 메뉴
const ICONS = {
  split: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5V12l6.2 5.8M12 12 4.6 15.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="3" width="11" height="18" rx="2.5" />
      <path d="M10.5 18h3M9.5 12.5l2 2 3.5-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="10" cy="7" rx="6" ry="2.6" />
      <path d="M4 7v4c0 1.4 2.7 2.6 6 2.6M4 11v4c0 1.4 2.7 2.6 6 2.6" />
      <ellipse cx="15.5" cy="14" rx="5" ry="2.2" />
      <path d="M10.5 14v3.6c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V14" />
    </>
  ),
  calc: (
    <path d="M5 19V11M10 19V7M15 19v-5M20 19V4" strokeLinecap="round" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5M12 3.5C9.4 5.9 8.2 8.7 8.2 12s1.2 6.1 3.8 8.5" />
    </>
  ),
  words: (
    <>
      <path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z" strokeLinejoin="round" />
      <path d="M5 17a3 3 0 0 1 3-3h10.5M9 8.5h6" strokeLinecap="round" />
    </>
  ),
  books: (
    <>
      <path d="M4.5 5h4v14h-4zM10 5h4v14h-4z" strokeLinejoin="round" />
      <path d="m15.5 6.2 3.8-1 3.2 13.6-3.8 1z" strokeLinejoin="round" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

export default function QuickMenu({ items }) {
  return (
    <nav className="quick" aria-label="바로가기">
      {items.map((it) => (
        <button
          key={it.label}
          type="button"
          className={`quick-tile${it.wide ? ' is-wide' : ''}${it.saved ? ' is-saved' : ''}`}
          onClick={it.onClick}
        >
          <span className="quick-icon">
            <Icon name={it.icon} />
          </span>
          <span className="quick-label">{it.label}</span>
          <span className="quick-sub">{it.sub}</span>
        </button>
      ))}
    </nav>
  )
}
```

## src/components/Summary.jsx
<a id="src-components-summary-jsx"></a>

```jsx
import { classifyFunds } from '../lib/accounts'
import { diagnose } from '../lib/diagnosis'
import { TYPES } from '../data/results'
import { FUND_TYPES } from '../data/accounts'

// 투자 출발점과 돈의 성격을 나란히 보여주는 요약 타일
export default function Summary({ answers, funds, onShowResult, onShowAccount, onFunds }) {
  const type = answers ? TYPES[diagnose(answers).type] : null
  const fund = funds ? FUND_TYPES[classifyFunds(funds).type] : null

  return (
    <div className="summary">
      <button
        type="button"
        className="summary-tile"
        onClick={onShowResult}
        disabled={!onShowResult || !type}
      >
        <span className="summary-label">투자 출발점</span>
        <span className="summary-value">{type ? type.name : '아직 안 함'}</span>
        <span className="summary-hint">무엇을 담을까</span>
      </button>

      {fund ? (
        <button
          type="button"
          className="summary-tile"
          onClick={onShowAccount}
          disabled={!onShowAccount}
        >
          <span className="summary-label">내 돈의 성격</span>
          <span className="summary-value">{fund.name}</span>
          <span className="summary-hint">어디에 담을까</span>
        </button>
      ) : (
        <button
          type="button"
          className="summary-tile is-empty"
          onClick={onFunds}
          disabled={!onFunds}
        >
          <span className="summary-label">내 돈의 성격</span>
          <span className="summary-value">3문항 더</span>
          <span className="summary-hint">계좌 방향 알아보기</span>
        </button>
      )}
    </div>
  )
}
```

## src/components/TabBar.jsx
<a id="src-components-tabbar-jsx"></a>

```jsx
// 앱 아래 탭 4개: 홈 / 내 돈 / 배우기 / 더보기
const TABS = [
  { key: 'start', label: '홈', d: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' },
  { key: 'tab-money', label: '내 돈', d: 'M3 7.5h18v10H3z M3 11h18 M7 15h3' },
  { key: 'tab-learn', label: '배우기', d: 'M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h10.5' },
  { key: 'tab-more', label: '더보기', d: 'M5 12h.01 M12 12h.01 M19 12h.01' },
]

export default function TabBar({ current, onTab }) {
  return (
    <nav className="tabbar" aria-label="주요 메뉴">
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          className={`tab${current === t.key ? ' is-on' : ''}`}
          aria-current={current === t.key ? 'page' : undefined}
          onClick={() => onTab(t.key)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {t.key === 'tab-more' ? (
              // 점 세 개는 선으로 그리면 거의 안 보여서 원으로
              <>
                <circle cx="5.5" cy="12" r="1.7" fill="currentColor" stroke="none" />
                <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
                <circle cx="18.5" cy="12" r="1.7" fill="currentColor" stroke="none" />
              </>
            ) : (
              <path d={t.d} />
            )}
          </svg>
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
```

## src/components/TopBar.jsx
<a id="src-components-topbar-jsx"></a>

```jsx
import BrandMark from './BrandMark'

// 상단은 뒤로 가기와 이름만. 홈은 아래 탭과 뒤로 가기로 (hideHome은 예전 호출부를 위해 받기만 한다)
// eslint-disable-next-line no-unused-vars
export default function TopBar({ onBack, backLabel = '뒤로 가기', hideHome = false }) {

  return (
    <header className="topbar">
      {onBack && (
        <button type="button" className="back" onClick={onBack} aria-label={backLabel}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M15 5 L8 12 L15 19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
      <span className="brand">
        <BrandMark />
        투자 나침반
      </span>
    </header>
  )
}
```

## src/components/Why.jsx
<a id="src-components-why-jsx"></a>

```jsx
// "왜 물어보나요?" 접이식 설명 (03 기능명세서 FR-08)
export default function Why({ title = '왜 물어보나요?', children }) {
  return (
    <details className="why">
      <summary>{title}</summary>
      <div className="why-body">{typeof children === 'string' ? <p>{children}</p> : children}</div>
    </details>
  )
}
```

## src/data/accounts.js
<a id="src-data-accounts-js"></a>

```js
// 계좌·제도 안내 (03 기능명세서 7장)
//
// 2026년 10월 확인 완료 (재정경제부 세제개편안 브리핑 기사, 자산운용사·국세청 기준 자료 교차 확인)
//   - ISA: 비과세 일반형 200만원·서민형 400만원, 초과분 9.9% 분리과세, 연 2천만원·총 1억원 (현행 유지)
//     "500만원·1,000만원 확대"는 2024년 정부안으로 국회 미통과. 블로그에 잘못 퍼져 있음.
//   - 생산적금융 ISA: 2026년 8월 세제개편안으로 신설 추진, 국회 통과 시 2027년 1월부터
//   - 연금저축 600만원 / IRP 합산 900만원, 공제율 16.5%·13.2% (총급여 5,500만원 기준), 납입 1,800만원
//   세법이 바뀌면 이 파일만 고치면 된다.

export const RULES = {
  asOf: '2026년 10월',
  verified: true,
  sources: [
    { name: '국세청 홈택스', url: 'https://www.hometax.go.kr' },
    { name: '금융감독원 파인', url: 'https://fine.fss.or.kr' },
  ],
}

// ---------- 자금 성격 ----------

export const FUND_ORDER = ['free', 'mid', 'long']

export const FUND_TYPES = {
  free: {
    name: '자유형',
    zone: '3년 안',
    label: '언제든 꺼낼 수 있어야 하는 돈이에요.',
    body: '절세 계좌는 대부분 일정 기간 돈이 묶이는 걸 전제로 혜택을 줘요. 중간에 깨면 혜택이 사라지거나 오히려 손해가 날 수 있어서 이 돈에는 맞지 않아요.',
  },
  mid: {
    name: '중기형',
    zone: '55세 전까지',
    label: '몇 년은 둘 수 있지만, 노후까지 묶어두긴 어려운 돈이에요.',
    body: '20·30대에게 가장 흔한 경우예요. 3년 정도는 기다릴 수 있지만, 55세까지 못 꺼내는 건 부담스러운 상황이죠.',
  },
  long: {
    name: '장기형',
    zone: '55세 이후',
    label: '아주 오래 둘 수 있는 돈이에요.',
    body: '복리 효과를 가장 크게 볼 수 있는 조건이에요. 다만 앞으로 20~30년 사이에 이 돈이 필요해질 일이 정말 없을지 한 번 더 생각해보세요.',
  },
}

// ---------- 결과별 안내 ----------

export const SMALL_MONEY_NOTE =
  '절세 계좌는 수익이 나야 의미가 있어요. 월 10만원씩 3년을 넣으면 원금이 360만원인데, 여기서 비과세 한도를 채울 만큼 수익이 나기는 쉽지 않아요. 막 시작하는 단계라면 계좌 고민에 몇 달을 쓰는 것보다 소액으로라도 꾸준히 넣는 습관이 훨씬 중요해요.'

export const PENSION_VIEWS =
  '세액공제 한도를 꽉 채우는 게 항상 유리하진 않다는 견해가 있어요. 노후에 예상 못한 목돈이 필요할 수 있는데 연금계좌는 꺼내기 어렵기 때문이에요. 반대로 지금 돌려받는 세금이 크니 한도를 채우는 게 낫다는 견해도 있어요. 정답은 사람마다 달라요.'

export const GUIDES = {
  free: {
    title: '일반 계좌로 시작하면 돼요',
    body: [
      '절세 혜택은 없지만 언제든 사고팔고 꺼낼 수 있어요. 이 돈의 성격에는 이게 맞아요.',
      '나중에 쓸 곳이 정해지지 않은 여윳돈이 생기면, 그때 ISA를 검토해보세요.',
    ],
    focus: ['general'],
  },
  mid: {
    title: 'ISA를 검토해볼 만해요',
    body: ['다만 조건이 있어요. 아래 두 경우를 먼저 확인해보세요.'],
    fit: ['3년 이상 유지할 수 있어요', '어느 정도 수익이 날 만큼의 금액을 넣을 계획이에요'],
    unfit: [
      '3년을 채울 자신이 없어요. 중간에 해지하면 일반 계좌와 같아져요',
      '월 몇만원 수준의 소액이에요. 비과세 한도를 채울 만큼 수익이 나기 어려워요',
    ],
    note: SMALL_MONEY_NOTE,
    focus: ['isa', 'general'],
  },
  long: {
    title: '연금저축·IRP도 함께 볼 만해요',
    body: [
      '소득이 있으니 세액공제를 받을 수 있어요. 다만 세액공제는 세금을 깎아주는 게 아니라 미루는 것이고, 55세 전에 꺼내면 받았던 혜택보다 더 큰 세금을 낼 수 있어요.',
      '그래서 전부 연금계좌에 넣기보다, 3년이면 되는 ISA와 나눠 담는 방법도 많이 써요.',
    ],
    views: PENSION_VIEWS,
    note: SMALL_MONEY_NOTE,
    focus: ['pension', 'irp', 'isa'],
  },
  longNoDeduction: {
    title: '지금은 ISA를 먼저 보시는 게 좋아요',
    body: [
      '오래 둘 수 있는 돈이지만, 지금은 세액공제를 받을 소득이 없거나 확실하지 않아요. 연금저축·IRP의 가장 큰 혜택이 세액공제라서 지금은 혜택이 거의 없어요.',
      '55세까지 묶이는 연금계좌보다 3년이면 되는 ISA나 일반 계좌가 나은 선택일 가능성이 높아요. 나중에 소득이 생기면 그때 연금계좌를 다시 검토해보세요.',
    ],
    note: SMALL_MONEY_NOTE,
    focus: ['isa', 'general'],
  },
}

// ---------- 계좌별 설명 ----------

export const ACCOUNT_ORDER = ['general', 'isa', 'pension', 'irp']

export const ACCOUNTS = {
  general: {
    name: '일반 계좌',
    tagline: '언제든 사고팔고 꺼낼 수 있는 기본 계좌',
    pros: [
      '돈이 묶이지 않아요. 필요할 때 바로 꺼낼 수 있어요',
      '가입 조건이나 납입 한도가 없어요',
      'ETF를 자유롭게 사고팔 수 있어요',
    ],
    cautions: [
      '절세 혜택이 없어요',
      'ETF 분배금(배당)에는 배당소득세 15.4%가 붙어요',
    ],
  },
  isa: {
    name: 'ISA',
    fullName: '개인종합자산관리계좌',
    tagline: '3년만 두면 세금을 크게 줄여주는 만능 주머니',
    pros: [
      '계좌 안에서 난 이익과 손실을 합쳐서(손익통산) 순수익에만 세금을 매겨요',
      '순수익 일정 금액까지는 세금이 없어요',
      '넘는 부분도 9.9%로 낮게, 다른 소득과 합치지 않고 따로 매겨요(분리과세)',
      '3년만 채우면 돼서 연금계좌보다 훨씬 덜 묶여요',
    ],
    cautions: [
      '3년을 못 채우고 해지하면 세금 혜택이 사라져요',
      '평생 1개만 가질 수 있어요. 처음 만들 때 유형을 잘 골라야 해요',
      'ETF를 직접 사고팔려면 증권사의 중개형이어야 해요',
      '직전 3년 중 금융소득종합과세 대상이었던 적이 있으면 가입할 수 없어요',
    ],
    tiers: [
      { name: '일반형', limit: '200만원', who: '만 19세 이상 거주자 (만 15~19세는 근로소득이 있을 때)' },
      { name: '서민형', limit: '400만원', who: '직전 해 총급여 5,000만원 이하, 또는 종합소득 3,800만원 이하' },
      { name: '농어민형', limit: '400만원', who: '종합소득 3,800만원 이하 농어민' },
    ],
    tierNotes: [
      '자격이 되면 서민형으로 만들지 않을 이유가 없어요. 같은 ISA인데 세금 없는 한도가 두 배예요.',
      '자격은 가입할 때의 직전 해 소득으로 판단해요. 입사 첫해라 소득이 낮은 사회초년생은 서민형이 되는 경우가 많아요.',
      '가입할 때 홈택스에서 발급한 소득확인증명서(ISA 가입용)를 내요.',
      '소득이 없는 학생은 서민형 증빙이 어려울 수 있어요. 금융회사에 먼저 확인해보세요.',
      '"비과세 한도가 500만원으로 늘었다"는 글이 많지만, 2026년 10월 현재 ISA 비과세 한도는 일반형 200만원, 서민형 400만원 그대로예요. 확대안은 국회를 통과하지 못했어요.',
      '2026년 8월 정부 세제개편안에 국내 주식·펀드에만 투자하는 대신 이자·배당을 전액 비과세하는 "생산적금융 ISA"가 새로 담겼어요. 국회를 통과하면 2027년부터 기존 ISA와 따로 가입할 수 있어요.',
    ],
    kinds: [
      { name: '중개형', desc: '내가 직접 사고팔아요. ETF 직접 매매 가능' },
      { name: '신탁형', desc: '내가 지시하면 금융회사가 운용해요' },
      { name: '일임형', desc: '금융회사가 알아서 운용해요. 직접 매매 불가' },
    ],
  },
  pension: {
    name: '연금저축',
    tagline: '소득이 없어도 누구나 만들 수 있는 노후 대비 계좌',
    pros: [
      '소득이 있으면 연말정산 때 세금을 돌려받아요(세액공제)',
      '계좌 안에서 난 수익의 세금을 연금 받을 때까지 미뤄요. 그동안 그 돈까지 굴러가요',
      '연금으로 받을 때 세율이 3.3~5.5%로 낮아요',
      'IRP와 달리 ETF를 100%까지 담을 수 있어요',
    ],
    cautions: [
      '돈을 넣기만 하고 상품을 사지 않으면 그대로 현금으로 남아요. 수익이 거의 없으니, 넣은 뒤에 무엇을 담을지 꼭 골라야 해요',
      '세액공제는 세금을 깎아주는 게 아니라 미루는 거예요. 연금 받을 때 다시 세금을 내요',
      '55세 전에 꺼내면 16.5% 세금을 내요. 받았던 혜택보다 커질 수 있어요',
      '한 해에 연금을 너무 많이 받으면(연 1,500만원 초과) 세금이 늘어나요',
    ],
    facts: [
      { label: '가입 자격', value: '제한 없음' },
      { label: '납입 한도', value: '연 1,800만원 (IRP와 합산)' },
      { label: '세액공제 한도', value: '연 600만원' },
      { label: '세액공제율', value: '총급여 5,500만원 이하 16.5%, 초과 13.2%' },
      { label: '연금 받는 조건', value: '만 55세 이후, 가입 5년 이상, 10년 이상 나눠서' },
    ],
  },
  irp: {
    name: 'IRP',
    fullName: '개인형 퇴직연금',
    tagline: '연금저축과 합쳐 세액공제를 더 받을 수 있는 계좌',
    pros: [
      '연금저축만으로는 600만원까지인 세액공제를 IRP를 더해 900만원까지 늘릴 수 있어요',
      '퇴직금을 IRP로 받으면 퇴직소득세를 미루고, 연금으로 나눠 받으면 세금이 줄어요',
      '예금·ETF·펀드를 한 계좌에서 굴릴 수 있어요',
    ],
    cautions: [
      '소득이 있어야 가입할 수 있어요',
      '넣은 돈으로 직접 상품을 고르지 않으면 현금으로 남아 있을 수 있어요. 미리 정해둔 상품으로 자동 운용되게 하는 제도(사전지정운용)도 있지만, 무엇에 담겨 있는지는 직접 확인하는 게 좋아요',
      '위험자산은 70%까지만 담을 수 있어요. 주식형 ETF만 100% 담기는 불가능해요',
      '법에서 정한 사유(무주택자 주택 구입, 장기 요양 등)가 아니면 중간에 꺼낼 수 없고, 전부 해지해야 해요',
      '금융회사에 따라 수수료가 붙어요. 소액이면 수수료가 수익을 깎아먹을 수 있어요',
    ],
    facts: [
      { label: '가입 자격', value: '소득이 있는 사람 (직장인, 자영업자, 퇴직금 받은 사람)' },
      { label: '세액공제 한도', value: '연금저축과 합쳐 연 900만원' },
      { label: '위험자산 한도', value: '70%' },
    ],
  },
}

// ---------- 계좌를 만든 다음엔 ----------
// ⚠ 사전지정운용(디폴트옵션) 적용 범위, 계좌별로 살 수 있는 상품 종류는 확인 필요

export const AFTER_LEAD =
  '계좌는 그릇일 뿐이라, 만들어서 돈을 넣어도 무엇을 담을지 고르기 전까지는 그냥 현금이에요. 내 손이 얼마나 가길 원하는지에 따라 세 가지 방법이 있어요. 꼭 순서대로 거칠 필요는 없어요.'

export const AFTER_STEPS = [
  {
    key: 'wait',
    step: '잠깐 세워두기',
    effort: '손이 거의 안 가요',
    name: 'MMF 같은 단기 금융상품',
    desc: '아주 짧은 기간의 안전한 채권 등에 넣어서 파킹통장 정도의 이자를 받아요. 무엇을 살지 아직 못 정했을 때 현금으로 그냥 두는 것보다 나아요.',
    caution: '오래 두면 물가 오르는 속도를 따라가기 어려워요. 정할 때까지 잠깐 두는 곳이에요.',
  },
  {
    key: 'trust',
    step: '알아서 맡기기',
    effort: '한 번 고르면 끝',
    name: 'TDF (타깃데이트펀드)',
    desc: '은퇴할 해를 정해두면, 젊을 때는 주식을 많이 담고 은퇴가 가까워질수록 채권 같은 안전한 쪽으로 비중을 알아서 옮겨줘요. 여러 자산을 섞는 어려운 일을 통째로 맡기는 거예요.',
    caution: '직접 ETF를 조합하는 것보다 운용 비용(보수)이 높은 편이에요. 같은 연도라도 상품마다 주식 비중이 다를 수 있어요.',
    tip: true,
  },
  {
    key: 'diy',
    step: '직접 나눠 담기',
    effort: '가끔 비중을 맞춰줘요',
    name: '지수 ETF + 채권 ETF 조합',
    desc: '주식 지수를 따라가는 ETF와 채권 ETF를 정한 비율로 나눠 담고, 비율이 틀어지면 가끔 다시 맞춰줘요(리밸런싱). 비용이 가장 낮고 내 성향에 맞게 조절할 수 있어요.',
    caution: '정한 비율을 지키는 게 핵심이에요. 떨어질 때 비율을 깨고 팔아버리면 이 방법의 장점이 사라져요.',
    example: [
      '많이 쓰이는 기본 비율은 주식 6 : 채권 4예요. 더 안정적으로 가고 싶다면 채권을, 더 적극적으로 가고 싶다면 주식을 늘리는 식으로 조절해요.',
      '주식은 넓은 지수 하나로 시작하면 돼요. 미국 대표 지수처럼 시장이 큰 지수는 어느 운용사 상품을 골라도 큰 차이가 없어요. 금액이 커지면 다른 나라 지수로 조금씩 넓혀가요.',
      '채권은 국내 종합채권 ETF 하나로도 충분해요. 나라를 나눠 담고 싶다면 미국 국채와 한국 국고채를 많이 써요.',
      '정답 비율은 없어요. 위는 많이 쓰이는 예시이고, 내 성향과 돈을 쓸 시점에 맞춰 정하면 돼요.',
    ],
  },
]

export const TDF_TIP =
  'TDF 이름 뒤의 숫자(2050, 2060 같은)는 은퇴할 것 같은 해예요. 대략 태어난 해에 65를 더한 연도에 가까운 걸 고르면 돼요. 예를 들어 2000년생이면 2065 근처예요. 딱 맞는 연도가 없으면 가장 가까운 걸 고르면 되고, 더 공격적으로 가고 싶으면 더 먼 연도를 고르기도 해요.'

export const PENSION_LAYERS = [
  { floor: '3층', name: '개인연금', desc: '연금저축, IRP처럼 내가 직접 계좌를 만들어 넣는 연금', mine: true },
  { floor: '2층', name: '퇴직연금', desc: '회사에 다니는 동안 쌓이는 퇴직금. 퇴사할 때 IRP로 받을 수 있어요' },
  { floor: '1층', name: '국민연금', desc: '일하면서 의무로 내는 공적 연금. 노후의 바닥을 받쳐줘요' },
]

export const PENSION_LAYERS_NOTE =
  '연금저축과 IRP는 노후 준비의 세 층 중 맨 위, 내가 직접 쌓는 층이에요. 아래 두 층이 바닥을 받쳐주니, 3층은 내 형편에 맞게 꾸준히 쌓으면 돼요.'

// ---------- 한눈에 비교 ----------

export const COMPARE = [
  { label: '가입 자격', general: '누구나', isa: '만 19세 이상', pension: '누구나', irp: '소득 있는 사람' },
  { label: '돈이 묶이는 기간', general: '없음', isa: '3년', pension: '55세까지', irp: '55세까지' },
  { label: '절세 방식', general: '없음', isa: '비과세 + 9.9% 분리과세', pension: '세액공제 (미룸)', irp: '세액공제 (미룸)' },
  { label: '세액공제', general: '없음', isa: '없음', pension: '연 600만원', irp: '연금저축 합산 900만원' },
  { label: '중간에 꺼내기', general: '자유', isa: '가능, 혜택 사라짐', pension: '가능, 16.5% 과세', irp: '법정 사유만, 사실상 전액 해지' },
  { label: '위험자산 한도', general: '없음', isa: '없음', pension: '없음', irp: '70%' },
  { label: '계좌 개수', general: '제한 없음', isa: '평생 1개', pension: '여러 개', irp: '여러 개' },
]
```

## src/data/brokers.js
<a id="src-data-brokers-js"></a>

```js
// 증권사 앱과 ETF 운용사 (03 기능명세서 FR-14, 신규)
//
// 원칙: 순위·추천 없이, 여러 비교 기사에서 공통으로 언급되는 특징만 모은다.
//      수수료 숫자는 이벤트에 따라 몇 달마다 바뀌므로 개별 증권사 수수료는 넣지 않고,
//      공식 비교 공시(금융투자협회)로 연결한다. 증권사 가입 링크는 넣지 않는다.
// 확인: 2026년 10월, 2026년 상반기 비교 기사 기준. 앱 개편·이벤트로 바뀔 수 있다.

export const BROKERS_AS_OF = '2026년 10월 확인'

// ---------- 증권사 vs 운용사 ----------

export const ROLES = [
  {
    who: '증권사',
    example: '미래에셋증권, 삼성증권, 키움증권',
    what: 'ETF를 사고파는 곳이에요. 내가 쓰는 앱이 여기예요.',
  },
  {
    who: '자산운용사',
    example: '미래에셋자산운용, 삼성자산운용',
    what: 'ETF를 만드는 곳이에요. KODEX, TIGER 같은 ETF 이름 앞부분이 운용사의 브랜드예요.',
  },
]

export const ROLES_KEY =
  '어느 증권사 앱에서든 모든 운용사의 ETF를 살 수 있어요. 미래에셋증권 앱으로 삼성의 KODEX ETF를 사도 되고, 삼성증권 앱으로 미래에셋의 TIGER ETF를 사도 돼요. 이름이 같은 그룹이어도 증권사와 운용사는 다른 회사예요.'

export const ETF_BRANDS = [
  { brand: 'KODEX', company: '삼성자산운용' },
  { brand: 'TIGER', company: '미래에셋자산운용' },
  { brand: 'ACE', company: '한국투자신탁운용' },
  { brand: 'RISE', company: 'KB자산운용', note: '예전 이름 KBSTAR' },
  { brand: 'SOL', company: '신한자산운용' },
  { brand: 'PLUS', company: '한화자산운용', note: '예전 이름 ARIRANG' },
  { brand: 'KIWOOM', company: '키움투자자산운용', note: '예전 이름 KOSEF' },
  { brand: 'HANARO', company: 'NH-Amundi자산운용' },
]

export const BRAND_TIP =
  '같은 지수(예: S&P 500)를 따라가는 ETF가 여러 브랜드에 있어요. 브랜드보다 총보수(낮을수록 좋음), 거래량(많을수록 원하는 가격에 사고팔기 쉬움), 추적오차(작을수록 지수를 잘 따라감)로 비교하세요.'

// ---------- 수수료, 어디서 차이가 나나 ----------

export const FEE_POINTS = [
  {
    title: '국내 ETF: 증권사끼리 차이가 거의 없어요',
    desc: '2026년 초 기준 주요 증권사의 국내 ETF 우대 수수료는 0.0036~0.005% 수준이에요. 1,000만원어치를 사도 364원과 505원, 차이가 150원 정도예요. 국내 ETF만 한다면 수수료보다 앱이 편한지가 더 중요해요.',
  },
  {
    title: '해외 주식: 여기서 차이가 커요',
    desc: '해외 주식은 기본 매매 수수료가 0.25% 안팎이고, 환전할 때 약 1% 안팎의 비용이 붙어요. 증권사마다 수수료 할인과 환율 우대(환전 비용을 깎아주는 것) 이벤트가 달라서, 해외 투자를 많이 한다면 꼭 비교해야 해요.',
  },
  {
    title: '"평생 우대"와 "이벤트"를 구분하세요',
    desc: '"수수료 무료", "평생 우대"라고 해도 신규 개설 기간 한정이거나, 신청을 따로 해야 적용되는 경우가 많아요. 적용 기간과 신청 방법을 꼭 확인하세요.',
  },
]

export const OFFICIAL_COMPARE = {
  name: '금융투자협회 전자공시서비스',
  url: 'https://dis.kofia.or.kr',
  desc: '증권사별 주식 거래 수수료를 공식적으로 비교 공시하는 곳이에요. 최신 수수료는 여기서 확인하세요.',
}

// ---------- 고를 때 보는 기준 ----------

export const CRITERIA = [
  { label: '국내 매매 수수료', why: '차이는 작지만 적립식은 거래 횟수가 많아 조금씩 쌓여요' },
  { label: '해외 수수료·환율 우대', why: '해외 투자를 한다면 가장 크게 차이 나는 부분이에요' },
  { label: 'ISA 중개형·연금저축·IRP', why: '절세 계좌를 한 앱에서 관리할 수 있는지 확인해요' },
  { label: '소수점 투자', why: '비싼 해외 주식을 1주 미만, 소액으로 살 수 있는지예요' },
  { label: '양도소득세 신고 대행', why: '해외 주식 수익이 250만원을 넘으면 해마다 직접 신고해야 해요. 대신 해주는 곳이 많아요' },
  { label: '넥스트레이드 참여', why: '아침 8시, 저녁 8시까지 국내 주식을 거래할 수 있는지예요' },
  { label: '앱 화면', why: '매일 쓰는 앱이라 결국 편한 게 오래가요. 먼저 둘러보고 고르세요' },
]

// ---------- 주요 증권사 앱 ----------
// 화면에서는 이름순으로 정렬해 순위처럼 보이지 않게 한다.

export const BROKERS = [
  {
    name: '미래에셋증권',
    app: 'M-STOCK',
    good: [
      '연금 자산 규모가 큰 편이고, 펀드·리츠 등 상품 선택 폭이 넓다는 평이 많아요',
      '다이렉트 중개형 ISA의 국내 거래 우대 수수료가 낮은 편으로 자주 소개돼요',
      '해외 주식 양도소득세 무료 신고 대행을 운영해요',
    ],
    note: ['메뉴와 상품이 많아서 처음에는 복잡하게 느낄 수 있어요'],
  },
  {
    name: '삼성증권',
    app: 'mPOP',
    good: [
      'ISA, IRP, 연금저축을 한 앱에서 모아 보고 관리하기 편하다는 평이 많아요',
      'ISA 절세 계산기처럼 절세 계좌를 안내하는 서비스가 있어요',
      '해외 주식 주문 때 필요한 외화를 자동으로 환전하는 기능(통합증거금)이 있어요',
    ],
    note: ['신규 이벤트는 시기에 따라 있고 없고 해서 개설 전 확인이 필요해요'],
  },
  {
    name: '키움증권',
    app: '영웅문S#',
    good: [
      '차트와 분석 도구가 강해서 거래를 자주 하는 투자자가 많이 써요',
      '해외 주식 수수료 할인과 환율 우대 이벤트가 자주 소개돼요',
    ],
    note: [
      '기능이 많아 초보자에게는 화면이 복잡할 수 있어요',
      '우대 혜택은 계좌별로 신청해야 적용되는 경우가 있어요',
    ],
  },
  {
    name: '한국투자증권',
    app: '한국투자',
    good: [
      '미니스탁으로 해외 주식을 소수점, 소액으로 살 수 있어요',
      '비대면 계좌(뱅키스) 우대 수수료가 있어요',
    ],
    note: ['처음 설정이 다소 복잡하다는 평이 있어요'],
  },
  {
    name: 'NH투자증권',
    app: '나무증권',
    good: [
      '해외 주식과 환전 우대가 강점으로 자주 언급돼요',
      '주문 방식이 다양해요',
    ],
    note: ['메뉴 구조에 익숙해지는 데 시간이 걸린다는 평이 있어요'],
  },
  {
    name: '토스증권',
    app: '토스증권',
    good: [
      '화면이 직관적이라 투자 초보자에게 쉽다는 평이 많아요',
      '최소 입금액 없이 소수점으로 해외 주식을 살 수 있어요',
      '해외 주식 수수료 구조가 단순한 편이고, 연금저축 계좌도 열 수 있게 됐어요',
    ],
    note: [
      '전문적인 차트 분석 도구는 대형 증권사보다 적어요',
      '정규 거래 시간 밖에는 환율 우대 폭이 줄어들어요',
    ],
  },
]

export const BROKERS_DISCLAIMER =
  '증권사 정보는 2026년 상반기 여러 비교 기사에서 공통으로 언급된 특징을 모은 것으로, 순위나 추천이 아니에요. 수수료·이벤트·기능은 자주 바뀌니 계좌를 열기 전에 각 증권사와 금융투자협회 공시에서 직접 확인하세요.'
```

## src/data/dividend.js
<a id="src-data-dividend-js"></a>

```js
// 배당만으로 살 수 있을까 (용어 사전 → 커버드콜·배당 관련 용어에서 연결)
// 세금·건보료 기준은 2026년 기준 공개 자료로 확인. 해마다 바뀔 수 있다.

export const TAX_LINE = 20_000_000 // 금융소득종합과세 기준 (연 이자+배당)
export const HIGH_YIELD = 6 // 이보다 높은 배당수익률은 이유를 확인해야 함

export const CHECKS = [
  {
    title: '다 꺼내 쓰면 원금이 자라지 않아요',
    desc: '배당을 재투자하면 받은 돈이 다시 불어나지만, 매달 생활비로 다 쓰면 원금은 제자리예요. 복리의 힘을 스스로 끊는 셈이에요.',
  },
  {
    title: '물가가 가치를 깎아요',
    desc: '매달 받는 금액이 그대로라면 물가가 오르는 만큼 실제로 살 수 있는 게 줄어요. 젊을수록 받아야 할 기간이 길어서 이 영향이 커져요.',
  },
  {
    title: '배당이 어디서 나오는지 보세요',
    desc: '믿을 만한 배당은 기업이 번 이익, 부동산 임대료, 채권 이자에서 나와요. 시장이 흔들려도 계속 나올 이유가 있는 돈이에요. 반면 커버드콜은 옵션을 팔아 받은 수수료를 나눠주는 거라, 오를 때의 이익을 미리 당겨 받는 셈이에요. 주가가 떨어져서 수익률이 높아 보이는 경우도 있으니, 분배금이 높다고 총수익이 높은 건 아니에요.',
  },
  {
    title: '세금과 건강보험료가 따라와요',
    desc: '1년 이자와 배당이 2,000만원을 넘으면 넘는 부분은 다른 소득과 합쳐 최고 49.5%(지방소득세 포함)까지 과세될 수 있어요. 건강보험 피부양자 자격을 잃고 보험료를 새로 내게 될 수도 있어요. 연금계좌 안에서 받는 수익은 이 계산에서 빠져요.',
  },
]

export const BY_AGE = [
  {
    who: '젊을 때',
    desc: '시간이 가장 큰 무기예요. 배당을 받더라도 다시 넣어서 굴리거나, 성장하는 기업과 지수에 투자해 총수익을 키우는 쪽이 보통 더 많이 불어나요. 지금 매달 200만원보다, 그 돈이 20년 동안 불어난 결과가 훨씬 클 수 있어요.',
  },
  {
    who: '은퇴가 가까울 때',
    desc: '평생 모은 돈이 줄어드는 걸 지켜보는 건 생각보다 힘들어서, 큰돈을 갖고도 못 쓰고 아껴 사는 사람이 많아요. 원금은 그대로 두고 배당만 쓰면 이 부담이 줄고, 하락장에서도 마음이 편해요. 이때는 배당이 해마다 늘어나는지, 원금(주가)이 줄고 있지 않은지를 함께 확인하세요.',
  },
]

export const MIDDLE_PATH =
  '중간 방법도 있어요. 배당을 해마다 늘려온 기업이나 그런 기업을 모은 ETF는 지금 배당은 낮아도 받는 돈이 점점 커져서 물가를 따라잡기 유리해요. 또 일부만 배당 상품에 두고 나머지는 성장 쪽에 두는 식으로 나눌 수도 있어요.'

export const CLOSING =
  '배당으로 사는 게 틀린 선택은 아니에요. 언제 시작하는지, 얼마나 오래 받아야 하는지, 어떤 구조의 상품인지에 따라 결과가 크게 달라질 뿐이에요.'
```

## src/data/extras.js
<a id="src-data-extras-js"></a>

```js
// 이런 것도 있어요 (03 기능명세서 FR-15, 신규)
// 주식·ETF 말고도 소액으로 시작할 수 있는 투자 방식. 지금은 금테크 하나.
//
// 2026년 10월 확인 (증권사 안내 자료·기사 교차 확인)
//   - KRX 금시장: 금현물 전용 계좌, 1g 단위, 09:00~15:30, 한국예탁결제원 보관
//   - 계좌 안 매매차익 비과세·부가세 면제. 실물 인출 100g(미니금)·1kg 단위, 부가세 10% + 1개당 약 2만 원
//   - 국내 상장 금 ETF·골드뱅킹 매매차익 15.4%. KRX 금현물은 ISA·퇴직연금 불가
//   비과세는 정부 정책이라 바뀔 수 있다. 바뀌면 이 파일을 고친다.

export const EXTRAS_LEAD =
  '주식과 ETF 말고도 소액으로 시작할 수 있는 투자가 있어요. 무엇이고, 무엇을 감당해야 하는지 알아봐요.'

export const GOLD = {
  title: '금테크',
  sub: '한국거래소 금시장에서 1g씩 모으기',
  what: '증권사에서 금현물 전용 계좌를 따로 열면, 한국거래소 금시장에서 주식처럼 1g 단위로 금을 사고팔 수 있어요. 산 금은 한국예탁결제원이 안전하게 보관해줘요. 일반 주식 계좌와는 다른 계좌라 따로 만들어야 해요.',

  // 1g씩 모아 실물로 받기까지
  steps: [
    { amount: '1g', label: '1g부터 사고팔기', desc: '1g 값만 있으면 시작할 수 있어요' },
    { amount: '100g', label: '미니금 골드바로 받기', desc: '100g이 모이면 실물로 받을 수 있어요' },
    { amount: '1kg', label: '큰 골드바로 받기', desc: '1kg 단위로도 받을 수 있어요' },
  ],

  facts: [
    { label: '거래 단위', value: '1g' },
    { label: '거래 시간', value: '09:00 ~ 15:30 (주식 정규장과 같음)' },
    { label: '팔아서 남긴 이익', value: '세금 없음 (정책에 따라 바뀔 수 있음)' },
    { label: '사고팔 때 수수료', value: '증권사마다 0.2~0.3% 안팎, 일부는 보관료도 있음' },
    { label: '실물로 받을 때', value: '부가세 10% + 1개당 약 2만 원 수수료 (운송비 별도)' },
  ],

  withdrawNote:
    '실물로 받는 순간 부가세 10%가 붙어요. 예를 들어 1g에 20만 원일 때 산 금 100g을 받으면 부가세만 약 200만 원이에요. 금값이 그만큼 올라야 본전이라, 이익을 보는 게 목적이라면 계좌 안에서 사고파는 게 유리해요.',

  good: [
    '계좌 안에서 사고팔면 이익에 세금이 없어요',
    '1g 단위라 적은 돈으로 조금씩 모을 수 있어요',
    '주식과 다르게 움직일 때가 많아서, 일부 섞으면 전체 흔들림을 줄이는 데 도움이 돼요',
    '원하면 모은 금을 진짜 골드바로 받을 수 있어요',
  ],

  bear: [
    '이자나 배당이 전혀 없어요. 금값이 오를 때만 수익이 나요',
    '국내 금값이 국제 시세보다 비싸게 거래되는 "김치 프리미엄"이 생길 때가 있어요. 그때 사면 손해를 보고 시작해요',
    'ISA나 퇴직연금 계좌에는 담을 수 없어요',
    '세금이 없는 건 정부 정책 덕분이라, 정책이 바뀌면 달라질 수 있어요',
  ],
}

// 금에 투자하는 여러 방법
export const GOLD_WAYS = [
  { key: 'krx', name: 'KRX 금현물' },
  { key: 'etf', name: '금 ETF (국내 상장)' },
  { key: 'bank', name: '골드뱅킹 (은행)' },
  { key: 'bar', name: '실물 골드바' },
]

export const GOLD_COMPARE = [
  { label: '이익에 붙는 세금', krx: '없음', etf: '15.4%', bank: '15.4%', bar: '없음 (살 때 부가세 10%)' },
  { label: '얼마부터', krx: '1g', etf: '1주', bank: '0.01g', bar: '골드바 한 개' },
  { label: '실물로 받기', krx: '100g·1kg 단위', etf: '불가', bank: '은행마다 다름', bar: '이미 실물' },
  { label: 'ISA·연금계좌', krx: '불가', etf: '담을 수 있음', bank: '불가', bar: '불가' },
]

export const GOLD_TIP =
  '금은 주식을 대신하는 게 아니라 일부만 섞는 보조 자산으로 많이 써요. 연금계좌 안에서 금에 투자하고 싶다면 국내 상장 금 ETF를 쓰면 돼요.'

export const EXTRAS_DISCLAIMER =
  '이 화면은 투자 방식을 소개하는 교육용 정보이며 금 투자 추천이 아니에요. 수수료와 세금은 2026년 10월 기준이고 바뀔 수 있으니, 계좌를 열기 전에 증권사에서 직접 확인하세요.'
```

## src/data/fundQuestions.jsx
<a id="src-data-fundquestions-jsx"></a>

```jsx
// 자금 성격 진단 2부 3문항 (03 기능명세서 5장)

export const FUND_QUESTIONS = [
  {
    id: 'a1',
    short: '3년 안에 쓸 계획',
    title: '이 돈을 3년 안에 써야 할 계획이 있나요?',
    why: 'ISA는 3년을 채워야 세금 혜택이 유지돼요. 중간에 깨면 일반 계좌와 다를 게 없어져요.',
    options: [
      { label: '네, 있어요', value: 'yes' },
      { label: '아니요, 없어요', value: 'no' },
      { label: '잘 모르겠어요', value: 'unknown' },
    ],
  },
  {
    id: 'a2',
    short: '55세 전에 꺼낼 가능성',
    title: '55세 전에 이 돈을 꺼내 쓸 가능성이 있나요?',
    why: '연금저축과 IRP는 55세 이후에 연금으로 받는 게 전제예요. 그 전에 꺼내면 그동안 받은 혜택보다 더 많은 세금을 낼 수 있어요.',
    options: [
      { label: '네, 있을 것 같아요', value: 'yes' },
      { label: '아니요, 노후까지 둘 거예요', value: 'no' },
      { label: '잘 모르겠어요', value: 'unknown' },
    ],
  },
  {
    id: 'a3',
    short: '연말정산',
    title: '회사에서 월급을 받으면서 연말정산을 하고 계신가요?',
    why: (
      <>
        <p>
          연금저축·IRP의 가장 큰 혜택은 세액공제예요. 이미 낸 세금을 돌려주는 방식이라,{' '}
          <strong>낸 세금이 있어야 받을 수 있어요.</strong> 소득이 없거나 아주 적어 낼 세금이
          없다면 혜택도 거의 없어요.
        </p>
        <p>
          <strong>받을 수 있는 경우</strong>: 매년 초 연말정산을 하는 직장인, 매년 5월
          종합소득세를 신고하는 프리랜서·자영업자, 아르바이트라도 소득이 있어 세금을 내고 있는
          경우
        </p>
        <p>
          <strong>잘 모르겠다면</strong>: 매년 1~2월쯤 회사에 연말정산 서류를 낸 적이 있거나,
          급여명세서에 '소득세'가 찍혀 있다면 세금을 내고 있는 거예요. 소득이 없었다면
          '아니요'에 가까워요.
        </p>
        <p>소득이 없어도 계좌는 만들 수 있어요. 세액공제 혜택이 없을 뿐이에요.</p>
      </>
    ),
    options: [
      { label: '네, 연말정산을 해요', value: 'salary' },
      { label: '종합소득세를 신고해요 (프리랜서·자영업)', value: 'business' },
      { label: '아니요 (학생, 소득이 거의 없음)', value: 'none' },
      { label: '잘 모르겠어요', value: 'unknown' },
    ],
  },
]
```

## src/data/global.js
<a id="src-data-global-js"></a>

```js
// 해외 투자 알아보기 (03 기능명세서 FR-13, 신규)
//
// 2026년 10월 확인
//   - 세금: 국내 상장 해외 ETF 매매차익·분배금 15.4%, 해외 상장 주식·ETF 매매차익 22%(연 250만원 공제)
//   - 미국 시가총액 순위: 2026년 10월 초 여러 집계 자료를 교차 확인함 (S&P 500 편입 기업 기준).
//     순위는 매일 바뀌므로 발표 직전에 한 번 더 확인하고 TOP_US.asOf를 바꾼다.
//     6·7위(메타·브로드컴), 10·11위(버크셔·일라이 릴리)는 차이가 작아 자주 뒤바뀐다.
//   - 나라별 비중 표현은 일부러 "절반 넘게", "2% 안팎"처럼 범위로만 적었다.
//   세법이나 순위가 바뀌면 이 파일을 고친다.

export const GLOBAL_RULES = {
  verified: true,
}

// ---------- 왜 해외를 보는가 ----------

export const WHY_ABROAD = [
  {
    title: '한국은 세계 주식시장의 작은 일부예요',
    desc: '한국 주식시장은 전 세계 주식시장 시가총액의 2% 안팎이에요. 한국에만 투자하면 세계 경제의 아주 작은 조각에만 돈을 거는 셈이에요.',
  },
  {
    title: '한국에 없는 산업에 투자할 수 있어요',
    desc: '세계적인 플랫폼, 클라우드, 신약 개발 기업처럼 한국 시장에서는 찾기 어려운 분야에 직접 닿을 수 있어요.',
  },
  {
    title: '한국 경기와 다르게 움직이는 자산을 갖게 돼요',
    desc: '한국 경기가 나쁠 때 해외는 괜찮을 수 있어요. 서로 다르게 움직이는 자산을 섞으면 전체 흔들림이 줄어들어요.',
  },
]

export const WHY_CAUTION = [
  '최근 몇 년 미국 주식이 강했지만, 2000년대처럼 10년 가까이 제자리였던 시기도 있어요. 과거 수익률이 앞으로를 약속하지 않아요.',
  '원화로 바꿔서 보는 수익에는 환율이 섞여 있어요. 원화가 약해지면 수익이 커 보이고, 강해지면 주가가 그대로여도 손해가 날 수 있어요.',
  '해외라고 다 같은 게 아니에요. 미국 대표 지수도 상위 기업 대부분이 기술 기업이라 생각보다 한 업종에 쏠려 있어요.',
]

// ---------- 나라별 영향력 ----------

export const COUNTRIES = [
  {
    key: 'us',
    name: '미국',
    weight: '세계 주식시장의 절반 넘게',
    level: 3,
    channels: [
      '미국 중앙은행(연준)이 금리를 바꾸면 달러 가치가 움직이고, 원·달러 환율과 한국의 금리 결정에도 영향을 줘요',
      '달러는 세계 무역과 금융의 기본 통화라, 미국으로 돈이 몰리거나 빠질 때 한국에 들어온 외국인 투자금도 같이 움직여요',
      '밤사이 미국 증시가 크게 오르내리면 다음 날 한국 증시도 영향을 받는 경우가 많아요',
    ],
  },
  {
    key: 'cn',
    name: '중국',
    weight: '한국의 가장 큰 수출 상대국 중 하나',
    level: 2,
    channels: [
      '중국 경기가 나빠지면 중국에 많이 파는 한국 기업(화학, 철강, 소비재 등)의 실적이 흔들려요',
      '중국은 원자재를 많이 쓰는 나라라, 중국 수요가 줄면 원자재 가격과 관련 산업 전체가 영향을 받아요',
      '정책이나 규제가 갑자기 바뀌는 경우가 있어서, 투자할 때 예측하기 어려운 위험이 따라요',
    ],
  },
  {
    key: 'tw',
    name: '대만',
    weight: '첨단 반도체 위탁생산의 중심',
    level: 2,
    channels: [
      '세계 최대 반도체 위탁생산 기업 TSMC가 있어서, 최첨단 반도체 공급망의 핵심 고리예요',
      'TSMC는 미국 증시에도 상장돼 있는데, 시가총액이 미국 대형 기술 기업들과 어깨를 나란히 할 만큼 커요',
      '한국 반도체 기업과 경쟁하면서도, AI 반도체 수요 같은 큰 흐름은 같이 타는 경우가 많아요',
      '중국과의 지정학적 긴장이 커지면 반도체 공급망 전체가 흔들릴 수 있다는 위험이 함께 있어요',
    ],
  },
  {
    key: 'kr',
    name: '한국',
    weight: '세계 주식시장의 2% 안팎',
    level: 1,
    channels: [
      '수출 비중이 큰 경제라, 위 나라들의 경기와 금리에 크게 영향을 받아요',
      '반도체 같은 몇몇 업종의 비중이 커서, 그 업종이 흔들리면 지수 전체가 같이 흔들려요',
      '내가 사는 나라라 정보를 얻기 쉽고 환율 걱정이 없다는 건 장점이에요',
    ],
  },
]

// ---------- 투자 방식 비교 ----------

export const WAYS = [
  { key: 'domEtf', name: '국내 상장 해외 지수 ETF', short: '국내 상장 ETF' },
  { key: 'usEtf', name: '해외 상장 ETF (직접 투자)', short: '해외 상장 ETF' },
  { key: 'stock', name: '해외 개별 주식', short: '개별 주식' },
]

export const WAY_COMPARE = [
  {
    label: '나눠 담기',
    domEtf: '수백 개 기업에 자동으로',
    usEtf: '수백 개 기업에 자동으로',
    stock: '내가 고른 기업만',
  },
  {
    label: '한 기업이 무너지면',
    domEtf: '전체에 주는 영향이 작음',
    usEtf: '전체에 주는 영향이 작음',
    stock: '내 돈이 크게 흔들림',
  },
  {
    label: '필요한 공부',
    domEtf: '적음',
    usEtf: '적음 (+ 환전·세금 신고)',
    stock: '많음 (실적, 산업, 뉴스)',
  },
  {
    label: '세금 (매매 차익)',
    domEtf: '15.4% (배당소득세)',
    usEtf: '22% (연 250만원까지 공제, 양도소득세)',
    stock: '22% (연 250만원까지 공제, 양도소득세)',
  },
  {
    label: 'ISA·연금계좌',
    domEtf: '담을 수 있음',
    usEtf: '담을 수 없음',
    stock: '담을 수 없음',
  },
  {
    label: '환전',
    domEtf: '필요 없음 (원화로 거래)',
    usEtf: '달러로 바꿔야 함',
    stock: '달러로 바꿔야 함',
  },
  {
    key: 'hours',
    label: '거래 시간 (한국 시간)',
    domEtf: '09:00 ~ 15:30',
    usEtf: '', // 화면에서 날짜에 맞춰 채움 (서머타임)
    stock: '',
  },
]

export const WAY_PROS_CONS = {
  etf: {
    title: '지수 ETF로 투자할 때',
    good: [
      '한 번에 수백 개 기업에 나눠 담겨서 한 기업의 실패에 덜 흔들려요',
      '어떤 기업이 오를지 맞히지 않아도 시장 평균 수익을 따라가요',
      '국내 상장 ETF는 ISA·연금계좌에 담아 절세 혜택을 받을 수 있어요',
    ],
    bear: [
      '시장 평균만큼만 벌어요. 크게 오르는 한 기업의 수익을 온전히 누리진 못해요',
      '시장 전체가 떨어질 때는 같이 떨어져요',
      '지수도 상위 기업과 특정 업종에 쏠려 있을 수 있어요',
    ],
  },
  stock: {
    title: '해외 개별 주식에 투자할 때',
    good: [
      '잘 고른 기업이 크게 성장하면 지수보다 훨씬 큰 수익을 낼 수 있어요',
      '내가 잘 알고 믿는 기업에 직접 투자하는 재미와 확신이 있어요',
      '수익이 작으면 연 250만원 공제 덕에 세금을 거의 안 낼 수도 있어요',
    ],
    bear: [
      '한 기업이 실패하면 큰 손실이 날 수 있고, 회복된다는 보장이 없어요',
      '실적 발표, 산업 변화, 환율을 계속 지켜봐야 해서 시간과 공부가 많이 들어요',
      'ISA·연금계좌에 담을 수 없어 절세 혜택을 못 받고, 해마다 양도소득세를 직접 신고해야 해요',
    ],
  },
}

// 국내 상장 vs 미국 상장 해외 ETF, 무엇을 고르나 (세율은 2026년 10월 확인)
export const LISTING_CHOICE = [
  {
    who: '투자 금액이 아주 작다면',
    pick: '미국 상장 ETF도 괜찮아요',
    why: '해외에서 직접 산 주식·ETF는 1년 이익 250만원까지 세금이 없어요. 이익이 이 안에 머문다면 세금을 거의 안 내요.',
  },
  {
    who: '대부분의 사람이라면',
    pick: '국내 상장 해외 ETF',
    why: 'ISA·연금저축·IRP에 담을 수 있어서 세금을 크게 줄이거나 미룰 수 있어요. 미국 상장 ETF는 이 계좌들에 담을 수 없어요.',
  },
  {
    who: '금액과 소득이 아주 크다면',
    pick: '미국 상장 ETF가 나을 수 있어요',
    why: '국내 상장 ETF의 이익은 다른 금융소득과 합쳐 1년 2,000만원을 넘으면 더 높은 세율이 붙을 수 있어요. 미국 상장 ETF는 이익이 얼마든 22%로 따로 매겨져요.',
  },
]

export const LISTING_NOTE =
  '"환율 때문에 미국 ETF를 산다"는 말도 있지만, 요즘은 국내 상장 해외 ETF도 대부분 환율 변화가 그대로 반영되는 상품이에요. 그래서 둘 중 고르는 기준은 사실상 세금과 계좌예요.'

export const MIX_NOTE =
  '둘 중 하나를 고를 필요는 없어요. 많은 사람이 대부분은 지수 ETF로 중심을 잡고, 관심 있는 해외 기업은 일부만 따로 담는 방식(핵심·위성)을 써요. 개별 주식 비중이 커질수록 수익의 폭도, 손실의 폭도 함께 커진다는 점만 기억하세요.'

// ---------- 거래 시간 ----------
// 2026년 10월 확인
//   - 한국거래소 애프터마켓(16:00~20:00) 9월 14일 개설, ETF·ETN 제외. 프리마켓은 2027년 말로 연기.
//   - 넥스트레이드(2025년 3월~) 주식 08:00~20:00. ETF 거래는 11월 목표였으나 2027년 이후로 미뤄짐.
//   ETF 거래 시간은 2027년에 바뀔 가능성이 높으니 그때 다시 확인한다.

export const HOURS_KR =
  '코스피·코스닥 정규장은 09:00~15:30이에요. 주식은 대체거래소 넥스트레이드에서 08:00~20:00, 한국거래소 애프터마켓에서 16:00~20:00에도 거래할 수 있어요. 하지만 ETF는 두 곳 모두 정규장 밖 거래가 아직 안 돼서, 국내 상장 ETF는 09:00~15:30에만 사고팔 수 있어요. (넥스트레이드 ETF 거래는 2027년 이후 예정)'

export const HOURS_US =
  '미국 정규장은 뉴욕 시간 09:30~16:00이에요. 미국은 3월 둘째 일요일부터 11월 첫째 일요일까지 서머타임을 써서, 한국 시간으로는 그 기간엔 22:30~다음날 05:00, 나머지 기간엔 23:30~다음날 06:00이에요. 정규장 앞뒤로 프리마켓·애프터마켓도 있는데, 거래할 수 있는 시간은 증권사마다 달라요.'

// ---------- 미국 시가총액 상위 기업 ----------

export const TOP_US = {
  asOf: '2026년 10월 초 기준, 미국 대표 지수(S&P 500)에 들어 있는 기업',
  note: '순위는 주가에 따라 매일 바뀌어요. 투자 추천이 아니라 미국 시장이 어떻게 생겼는지 보여주는 자료예요.',
  bridge: '미국 대표 지수(S&P 500)를 따라가는 ETF 하나만 사도, 아래 기업들이 이미 가장 큰 비중으로 들어 있어요. 따로 고르지 않아도 이 기업들에 나눠 투자하고 있는 셈이에요.',
  concentration: '10곳 중 버크셔 해서웨이를 빼면 모두 기술·플랫폼·반도체 기업이에요. 그래서 미국 지수 투자도 기술 업종이 흔들리면 크게 흔들릴 수 있어요.',
  outside: '미국 증시 전체로 보면 대만의 TSMC와 최근 상장한 SpaceX도 이 정도 규모예요. 다만 TSMC는 대만 기업이고 SpaceX는 S&P 500 기준 목록에 없어서 여기서는 뺐어요.',
  list: [
    { name: '엔비디아', en: 'NVIDIA', ticker: 'NVDA', cap: 5.6, sector: '반도체', what: 'AI 학습·연산에 쓰는 GPU를 만들어요' },
    { name: '애플', en: 'Apple', ticker: 'AAPL', cap: 4.9, sector: '기술 기기', what: '아이폰, 맥과 앱스토어 같은 서비스를 팔아요' },
    { name: '알파벳', en: 'Alphabet', ticker: 'GOOGL', cap: 4.2, sector: '인터넷·플랫폼', what: '구글 검색, 유튜브, 클라우드를 운영해요' },
    { name: '마이크로소프트', en: 'Microsoft', ticker: 'MSFT', cap: 3.8, sector: '소프트웨어', what: '윈도우, 오피스, 클라우드(Azure)를 운영해요' },
    { name: '아마존', en: 'Amazon', ticker: 'AMZN', cap: 2.7, sector: '유통·클라우드', what: '온라인 쇼핑과 클라우드(AWS)를 운영해요' },
    { name: '메타', en: 'Meta', ticker: 'META', cap: 1.9, sector: '인터넷·플랫폼', what: '페이스북, 인스타그램, 왓츠앱을 운영해요' },
    { name: '브로드컴', en: 'Broadcom', ticker: 'AVGO', cap: 1.7, sector: '반도체', what: '통신·AI용 반도체와 기업용 소프트웨어를 만들어요' },
    { name: '테슬라', en: 'Tesla', ticker: 'TSLA', cap: 1.5, sector: '자동차·에너지', what: '전기차와 에너지 저장 장치를 만들어요' },
    { name: '마이크론', en: 'Micron Technology', ticker: 'MU', cap: 1.2, sector: '반도체', what: 'D램, 낸드 같은 메모리 반도체를 만들어요' },
    { name: '버크셔 해서웨이', en: 'Berkshire Hathaway', ticker: 'BRK.B', cap: 1.1, sector: '보험·지주회사', what: '워런 버핏이 세운 회사로, 보험과 여러 기업을 거느려요' },
  ],
}
```

## src/data/glossary.js
<a id="src-data-glossary-js"></a>

```js
// 투자 용어 사전 (03 기능명세서 13 용어집, FR-08 확장)
// 쉬운 말로 한두 문장. 숫자 기준(±30%, 2천만원 등)은 2026년 기준이며 바뀔 수 있다.
// more: 'dividend' → 배당 생활 설명 화면으로 연결

export const GLOSSARY = [
  {
    key: 'market',
    name: '시장과 지수',
    hint: '뉴스에 매일 나오는 것',
    terms: [
      { term: '코스피', en: 'KOSPI', desc: '한국 유가증권시장에 상장된 기업 전체의 주가 흐름을 하나의 숫자로 나타낸 지수예요. 삼성전자 같은 대형 기업이 중심이에요.' },
      { term: '코스닥', en: 'KOSDAQ', desc: '기술·성장 기업 위주의 한국 시장이에요. 코스피보다 기업 규모가 작고 오르내림이 큰 편이에요.' },
      { term: '코스피 200', en: 'KOSPI 200', desc: '코스피에서 대표 기업 200개만 골라 만든 지수예요. 국내 지수 ETF가 가장 많이 따라가는 지수예요.' },
      { term: 'S&P 500', en: 'S&P 500', desc: '미국 대형 기업 500개로 만든 지수예요. "미국 시장 전체"를 말할 때 가장 많이 써요.' },
      { term: '나스닥', en: 'NASDAQ', desc: '기술주가 많은 미국 시장이에요. 나스닥 종합은 이 시장의 전체 종목, 나스닥 100은 그중 금융사를 뺀 대형 100개예요. 이름이 비슷해 헷갈리기 쉬워요.' },
      { term: '다우존스', en: 'Dow Jones', desc: '미국 대표 기업 30개로 만든 오래된 지수예요. 기업 수가 적어서 시장 전체를 보기엔 S&P 500이 더 적합해요.' },
    ],
  },
  {
    key: 'etf',
    name: 'ETF 고를 때',
    hint: '상품 설명서에 나오는 것',
    terms: [
      { term: '기초지수', desc: 'ETF가 따라가는 지수예요. "이 ETF는 무엇을 따라가나"의 답이에요.' },
      { term: '총보수', desc: 'ETF를 갖고 있는 동안 해마다 떼어가는 운용 비용 비율이에요. 같은 지수를 따라간다면 낮을수록 유리해요.' },
      { term: 'NAV', en: '순자산가치', desc: 'ETF 안에 들어 있는 자산의 실제 가치예요.' },
      { term: '괴리율', desc: 'ETF의 시장 가격과 NAV의 차이예요. 크면 실제 가치보다 비싸거나 싸게 사고 있다는 뜻이에요.' },
      { term: '추적오차', desc: 'ETF 수익률이 기초지수를 얼마나 잘 따라가는지 보여줘요. 작을수록 잘 따라가요.' },
      { term: '분배금', desc: 'ETF가 주는 배당이에요. 안에 든 기업의 배당과 이자를 모아서 나눠줘요.' },
      { term: '(H) 환헤지', desc: 'ETF 이름 끝의 (H)는 환율 영향을 줄였다는 뜻이에요. (H)가 없으면 달러 가치 변화가 수익에 그대로 반영돼요.' },
    ],
  },
  {
    key: 'return',
    name: '수익과 위험',
    hint: '얼마나 벌고 얼마나 흔들리나',
    terms: [
      { term: '복리', desc: '불어난 돈에 다시 수익이 붙는 거예요. 목돈이든 적립이든 똑같이 붙어요.' },
      { term: '연평균 수익률', en: 'CAGR', desc: '여러 해 동안의 수익을 "매년 몇 %씩 불어난 셈"으로 바꾼 값이에요.' },
      { term: '총수익', en: '토탈 리턴', desc: '주가 상승과 배당을 합친 전체 수익이에요. 배당만 보면 놓치는 게 많아서, 투자 성과는 총수익으로 비교해야 해요.' },
      { term: '변동성', desc: '가격이 얼마나 크게 오르내리는지예요. 클수록 기대 수익도 위험도 커요.' },
      { term: 'MDD', en: '최대 낙폭', desc: '가장 높았던 때부터 가장 많이 떨어졌을 때까지의 하락 폭이에요. "최악일 때 얼마나 빠졌나"를 보여줘요.' },
      { term: '분산투자', desc: '여러 자산에 나눠 담아 한 곳의 실패에 덜 흔들리게 하는 거예요.' },
      { term: '적립식 투자', desc: '목돈 대신 매달 정해진 금액을 꾸준히 넣는 방식이에요.' },
      { term: '리밸런싱', desc: '정해둔 비율(예: 주식 6, 채권 4)이 틀어지면 다시 맞춰주는 거예요.' },
    ],
  },
  {
    key: 'company',
    name: '기업을 볼 때',
    hint: '회사가 비싼지 싼지',
    terms: [
      { term: '시가총액', desc: '주가 × 주식 수예요. 회사를 통째로 사려면 드는 값, 즉 회사의 크기예요.' },
      { term: 'PER', en: '주가수익비율', desc: '주가가 1년 이익의 몇 배인지예요. 높으면 앞으로의 성장 기대가 크거나, 비싸다는 뜻이에요.' },
      { term: 'PBR', en: '주가순자산비율', desc: '주가가 회사 순자산의 몇 배인지예요. 1보다 낮으면 장부상 가치보다 싸게 거래되고 있어요.' },
      { term: '배당수익률', desc: '주가 대비 1년 배당금 비율이에요. 주가가 떨어져서 높아 보이는 경우도 있으니 이유를 확인하세요.', more: 'dividend' },
      { term: '배당의 원천', desc: '배당이 어디서 나오는지예요. 기업 이익, 부동산 임대료, 채권 이자는 꾸준히 나올 이유가 있는 믿을 만한 원천이에요. 옵션을 팔아 받은 수수료(커버드콜)는 오를 때의 이익을 당겨 받는 것이라 성격이 달라요.', more: 'dividend' },
      { term: '배당 성장', desc: '배당을 해마다 늘려온 기업이나 그런 기업을 모은 ETF예요. 지금 배당은 낮아도 시간이 갈수록 받는 돈이 커져서 물가 상승을 따라잡는 데 유리해요.', more: 'dividend' },
      { term: '상한가·하한가', desc: '한국 주식이 하루에 오르내릴 수 있는 한계(±30%)예요. 미국에는 이런 제한이 없어요.' },
    ],
  },
  {
    key: 'economy',
    name: '경제와 금리',
    hint: '주가가 움직이는 이유',
    terms: [
      { term: '기준금리', desc: '중앙은행이 정하는 금리의 기준이에요. 오르면 대출이 비싸져서 보통 주식에 부담이 돼요.' },
      { term: '연준·FOMC', en: 'Fed', desc: '미국 중앙은행과 그 금리 결정 회의예요. 결과가 전 세계 시장을 움직여요.' },
      { term: '환율', desc: '원화와 달러 같은 외국 돈의 교환 비율이에요. 해외 투자 수익에 직접 영향을 줘요.' },
      { term: '인플레이션', en: '물가 상승', desc: '물가가 올라 같은 돈으로 살 수 있는 게 줄어드는 거예요. 물가가 연 3%씩 오르면 돈의 가치는 약 24년 만에 절반이 돼요.', more: 'dividend' },
      { term: '경기침체', desc: '경제 활동이 줄어드는 시기예요. 보통 기업 이익과 주가가 함께 떨어져요.' },
    ],
  },
  {
    key: 'tax',
    name: '계좌와 세금',
    hint: '실제로 손에 쥐는 돈',
    terms: [
      { term: 'ISA·연금저축·IRP', desc: '세금 혜택을 주는 계좌들이에요. 계좌 안내 화면에서 자세히 비교할 수 있어요.' },
      { term: '세액공제', desc: '낸 세금에서 일부를 돌려받는 거예요. 낸 세금이 있어야 받을 수 있어요.' },
      { term: '비과세·분리과세', desc: '비과세는 세금이 없는 것, 분리과세는 다른 소득과 합치지 않고 따로 낮은 세율로 매기는 거예요.' },
      { term: '손익통산', desc: '이익과 손실을 합쳐서 순이익에만 세금을 매기는 거예요.' },
      { term: '배당소득세·양도소득세', desc: 'ETF 분배금과 국내 상장 해외 ETF(미국 지수 등)를 팔아 남긴 이익에는 배당소득세(15.4%)가 붙어요. 국내 주식형 ETF(코스피200 등)를 팔아 남긴 이익은 세금이 없어요. 해외에서 직접 산 주식·ETF를 팔아 남긴 이익은 1년에 250만원을 빼고 양도소득세(22%)가 붙어요.' },
      { term: '금융소득종합과세', desc: '1년 이자와 배당을 합쳐 2,000만원을 넘으면, 넘는 부분을 다른 소득과 합쳐 더 높은 세율로 매겨요. 건강보험료가 늘거나 피부양자 자격을 잃을 수도 있어요.', more: 'dividend' },
      { term: '예금자보호', desc: '은행 등이 망해도 금융회사마다 1인당 원금과 이자를 합쳐 1억원까지 돌려받게 보장하는 제도예요(2025년 9월 1일부터, 그 전엔 5천만원). 주식과 ETF는 해당되지 않아요.' },
    ],
  },
  {
    key: 'caution',
    name: '조심해야 할 것',
    hint: '초보자가 잘 걸려 넘어지는 것',
    terms: [
      {
        term: '커버드콜',
        en: 'Covered Call',
        desc: '주식을 갖고 있으면서 "가격이 많이 오르면 그 이상의 이익은 넘기겠다"는 권리(콜옵션)를 팔아 수수료를 받는 전략이에요. 그 수수료 덕에 분배금이 높아요. 대신 크게 오를 때 이익이 막혀 있고, 떨어질 때는 그대로 떨어져서 오래 두면 기초지수보다 총수익이 낮아질 수 있어요. 분배금이 높다고 수익이 높은 게 아니에요.',
        more: 'dividend',
      },
      { term: '레버리지 ETF', desc: '하루 수익률의 2배를 따라가는 ETF예요. 오래 들고 있으면 지수의 2배와 크게 달라질 수 있어서 초보자에게 위험해요.' },
      { term: '인버스 ETF', desc: '지수가 떨어지면 오르는 ETF예요. 하락에 거는 상품이라 장기 투자용이 아니에요.' },
      { term: '금현물', en: 'KRX 금시장', desc: '증권사 금현물 계좌로 한국거래소에서 1g 단위로 금을 사고파는 것이에요. 계좌 안에서 사고팔면 이익에 세금이 없지만, 실물로 받으면 부가세 10%가 붙어요. "이런 것도 있어요" 화면에서 자세히 볼 수 있어요.' },
      { term: '테마주', desc: '정치나 신기술 소문 같은 이슈로 실적과 상관없이 급하게 오르내리는 주식이에요.' },
      { term: '리딩방·유사투자자문', desc: '돈을 받고 종목을 찍어주는 곳이에요. 학습 자료 화면에서 피해야 할 기준을 확인하세요.' },
    ],
  },
]
```

## src/data/portfolio.js
<a id="src-data-portfolio-js"></a>

```js
// 내 투자 구성 점검: 지수·자산군 목록과 과거 연간 수익률
//
// 원칙: 특정 상품(ETF 이름)·운용사는 넣지 않는다. 지수와 자산군만.
// 과거 수익률은 출처가 분명한 것만 계산에 쓴다 (모의투자와 같은 데이터)
//   S&P 500: Robert Shiller 데이터 월평균 (datasets/s-and-p-500), 달러 기준·배당 제외
//   코스피: OECD 주가지수(한국, 월별) FRED SPASTT01KRM661N, 원화 기준·배당 제외
//   연간 수익률 = 그해 12월 월평균 ÷ 전해 12월 월평균 − 1 (연말 종가 기준 수익률과 조금 다를 수 있다)

export const GROUPS = {
  equity: '주식형',
  bond: '채권형',
  cash: '현금성',
  gold: '금',
  theme: '테마·업종',
  lev: '레버리지·인버스',
}

// fx: 원화로 투자하면 환율이 함께 움직이는 자산 (환헤지를 하지 않는 경우)
// series: 과거 적립 체험에 쓸 수 있는 실제 데이터 (없으면 계산에서 빠짐)
export const CLASSES = [
  { id: 'sp500', name: 'S&P 500', group: 'equity', fx: true, series: 'sp500', desc: '미국 대표 기업 500곳. 가장 흔한 "넓은 지수"', alias: '미국 대형주 에스앤피 snp s&p 넓은 지수' },
  { id: 'ndx', name: '나스닥 100', group: 'equity', fx: true, series: null, desc: '미국 기술 대형주 100곳. 오르내림이 S&P 500보다 큼', alias: '나스닥 기술주 빅테크 성장주' },
  { id: 'kospi200', name: '코스피 200', group: 'equity', fx: false, series: 'kospi', desc: '한국 대표 기업 200곳. 환율 영향 없음', alias: '한국 국내 주식 코스피' },
  { id: 'world', name: 'MSCI World (선진국 전체)', group: 'equity', fx: true, series: null, desc: '선진국 주식. 미국 비중이 70% 안팎', alias: '전세계 글로벌 선진국 월드 분산' },
  { id: 'em', name: '신흥국 주식', group: 'equity', fx: true, series: null, desc: '중국·인도·대만 등. 변동이 크고 환율 영향도 큼', alias: '이머징 신흥국 중국 인도 대만' },
  { id: 'divg', name: '미국 배당성장', group: 'equity', fx: true, series: null, desc: '배당을 꾸준히 늘려온 미국 기업', alias: '배당 배당성장 배당주 다우존스' },
  { id: 'ustlt', name: '미국 장기 국채', group: 'bond', fx: true, series: null, desc: '만기 20년 이상. 금리에 따라 주식만큼 크게 움직이기도 함', alias: '채권 미국채 30년 장기채 국채' },
  { id: 'usagg', name: '미국 종합 채권', group: 'bond', fx: true, series: null, desc: '국채·회사채 전체. 장기채보다 변동이 작음', alias: '채권 종합채권 회사채' },
  { id: 'krbond', name: '국내 채권', group: 'bond', fx: false, series: null, desc: '국고채 등 원화 채권. 환율 영향 없음', alias: '채권 국고채 국내채권' },
  { id: 'krcash', name: '국내 단기채·금리형', group: 'cash', fx: false, series: null, desc: '예금과 비슷하게 움직이는 현금성 자산', alias: '단기채 cd금리 파킹 현금 대기자금 안전' },
  { id: 'gold', name: '금', group: 'gold', fx: true, series: null, desc: '이자·배당 없음. 주식과 다르게 움직이는 편', alias: '골드 금현물 금테크 안전자산' },
  { id: 'semis', name: '반도체', group: 'theme', fx: true, series: null, desc: '업종 집중. 좋을 때와 나쁠 때 차이가 매우 큼', alias: '반도체 업종 테마' },
  { id: 'lev', name: '레버리지·인버스', group: 'lev', fx: true, series: null, desc: '매일 수익률을 배로 따라감. 오래 모으는 방식과 맞지 않음', alias: '레버리지 인버스 2배 3배 곱버스 단타' },
]

export const YEARS = Array.from({ length: 21 }, (_, i) => 2005 + i) // 2005~2025

// 연간 수익률 (%) — 위 출처에서 계산
export const SERIES = {
  sp500: [5.2, 12.2, 4.4, -40.7, 26.5, 11.8, 0.1, 14.4, 27.1, 13.6, -0.0, 9.4, 18.6, -3.6, 23.7, 16.3, 26.5, -16.3, 19.7, 28.3, 14.0],
  kospi: [53.4, 6.0, 33.9, -41.3, 47.8, 21.5, -7.1, 6.2, 0.7, -2.5, 1.6, 2.5, 22.0, -16.2, 4.0, 28.4, 8.1, -21.2, 8.7, -4.7, 67.7],
}

export const SERIES_SOURCE = {
  sp500: 'Robert Shiller 데이터 월평균 · 달러 기준 · 배당 제외',
  kospi: 'OECD 주가지수(한국) · FRED SPASTT01KRM661N · 배당 제외',
}

export const classOf = (id) => CLASSES.find((c) => c.id === id)
```

## src/data/questions.js
<a id="src-data-questions-js"></a>

```js
// 투자 성향 진단 1부 (03 기능명세서 4장, v1.1 재설계)
//
// 두 축으로 나눠 잰다.
//   의향(willingness): 떨어져도 버틸 마음이 있나   → loss, choice, goal
//   능력(capacity)   : 떨어져도 생활이 괜찮나      → horizon, cushion
//   경험(exp)        : 성향이 아니라 지식이라 점수에서 제외 (설명 수준에만 사용)
// 최종 출발점 = 의향과 능력 중 더 조심스러운 쪽

export const QUESTIONS = [
  {
    id: 'exp',
    short: '투자 경험',
    title: '투자를 해본 경험이 있으신가요?',
    why: '이 답은 성향 점수에 들어가지 않아요. 투자를 해봤다고 해서 위험을 더 좋아하는 건 아니거든요. 설명의 난이도와 추천 자료 수준을 맞추는 데만 써요.',
    options: [
      { label: '전혀 없어요', value: 1 },
      { label: '예금·적금만 해봤어요', value: 2 },
      { label: '펀드나 ETF를 조금 해봤어요', value: 3 },
      { label: '주식을 직접 사고팔아 봤어요', value: 4 },
    ],
  },
  {
    id: 'loss',
    short: '떨어졌을 때',
    title: '100만원을 투자했는데 몇 달 만에 80만원이 되었어요. 어떻게 하시겠어요?',
    why: '실제로 떨어졌을 때 어떻게 반응할지를 봐요. 머리로 생각하는 것과 다를 수 있으니 솔직하게 골라주세요.',
    options: [
      { label: '불안해서 바로 팔 것 같아요', value: 1 },
      { label: '팔지는 않지만 잠이 안 올 것 같아요', value: 2 },
      { label: '원래 오르내리는 거니까 지켜봐요', value: 3 },
      { label: '싸졌으니 더 사볼까 생각해요', value: 4 },
    ],
  },
  {
    id: 'choice',
    short: '확실함과 기회',
    title: '다음 중 하나를 받을 수 있다면 어떤 쪽을 고르시겠어요?',
    why: '아래로 갈수록 평균적으로 받는 돈은 커지지만, 적게 받을 가능성도 커져요. 정답은 없어요. 확실함과 기회 중 어느 쪽에 마음이 가는지를 봐요.',
    options: [
      { label: '확실하게 50만원 받기', value: 1 },
      { label: '반반 확률로 30만원 또는 90만원', value: 2 },
      { label: '반반 확률로 10만원 또는 150만원', value: 3 },
      { label: '반반 확률로 0원 또는 200만원', value: 4 },
    ],
  },
  {
    id: 'goal',
    short: '원하는 방향',
    title: '다음 중 마음이 가는 쪽은 어디인가요?',
    why: '앞의 질문들이 순간의 반응이라면, 이 질문은 평소에 원하는 방향을 봐요.',
    options: [
      { label: '수익이 적어도 원금이 줄지 않는 게 중요해요', value: 1 },
      { label: '조금 흔들려도 은행 이자보다는 나았으면 해요', value: 2 },
      { label: '오르내림이 있어도 평균 이상은 벌고 싶어요', value: 3 },
      { label: '손실 가능성이 커도 크게 벌 기회를 잡고 싶어요', value: 4 },
    ],
  },
  {
    id: 'horizon',
    short: '쓸 시점',
    title: '지금 투자하려는 돈, 언제쯤 쓸 계획이신가요?',
    why: '마음과 별개로, 형편이 허락하는지를 봐요. 돈을 쓸 날이 가까울수록 가격이 오르내리는 걸 기다려줄 시간이 부족해요.',
    options: [
      { label: '1년 안에 쓸 것 같아요', value: 1 },
      { label: '1~3년 정도 뒤에요', value: 2 },
      { label: '3~10년 정도 뒤에요', value: 3 },
      { label: '10년 넘게 안 건드릴 생각이에요', value: 4 },
    ],
  },
  {
    id: 'cushion',
    short: '비상금',
    title: '갑자기 목돈이 필요할 때 쓸 비상금이 따로 있나요?',
    why: '비상금이 없으면 급할 때 투자한 돈을 꺼내야 해요. 문제는 그 시점을 고를 수 없다는 거예요. 하필 가격이 떨어져 있을 때일 수도 있죠.',
    options: [
      { label: '없어요', value: 1 },
      { label: '조금 있지만 부족한 것 같아요', value: 2 },
      { label: '몇 달치 생활비 정도는 있어요', value: 3 },
      { label: '충분히 준비되어 있어요', value: 4 },
    ],
  },
]
```

## src/data/realMarkets.js
<a id="src-data-realmarkets-js"></a>

```js
// 실제 시장 데이터로 만든 모의투자 시나리오 (자동 생성 후 검토)
//
// 한국: OECD 주가지수(한국, 2015=100, 월별) — FRED SPASTT01KRM661N, 2026년 10월 15일 갱신본
// 미국: S&P 500 월평균 — Robert Shiller 데이터(datasets/s-and-p-500)
// 각 구간은 시작 달을 100으로 맞춘 37개월(3년)이다. 월평균 값이라 하루 중 최저점보다는 덜 떨어져 보인다

export const SOURCES = {
  kr: { name: '한국 주가지수 (코스피 기반, OECD 월별)', cite: 'OECD Main Economic Indicators, FRED SPASTT01KRM661N', url: 'https://fred.stlouisfed.org/series/SPASTT01KRM661N' },
  us: { name: '미국 S&P 500 (월평균)', cite: 'Robert Shiller, Yale University (datasets/s-and-p-500)', url: 'https://github.com/datasets/s-and-p-500' },
}

export const REAL_SCENARIOS = [
  {
    key: "kr2008",
    country: "kr",
    name: "급락 후 느린 회복",
    label: "2008년 글로벌 금융위기",
    period: "2007년 10월 ~ 2010년 10월",
    note: "2008년 9월 미국 투자은행 리먼 브라더스 파산으로 시작된 글로벌 금융위기 때의 한국 주식시장이에요. 1년 만에 절반 가까이 떨어졌다가 2년에 걸쳐 거의 회복했어요.",
    base: [100.0, 96.0, 94.9, 86.8, 84.3, 82.4, 88.6, 92.0, 87.9, 78.3, 76.8, 72.2, 60.4, 53.6, 55.7, 57.3, 56.8, 56.9, 65.9, 69.8, 69.6, 72.8, 78.7, 82.8, 81.4, 79.0, 82.3, 83.9, 79.7, 82.9, 86.3, 82.3, 84.2, 86.3, 87.9, 90.7, 94.3],
    moments: [
      { month: 5, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 11, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 14, kind: 'drop', detail: "주변에서 \"다 팔았다\"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요." },
      { month: 17, kind: 'drop', detail: "주변에서 \"다 팔았다\"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요." },
      { month: 27, kind: 'rebound', detail: "바닥에서 올라오고 있어요. 그래도 예전 최고점보다는 낮아요." },
      { month: 30, kind: 'rebound', detail: "조금씩 회복하고 있어요. 이번엔 진짜 오르는 걸까요?" },
    ],
  },
  {
    key: "kr2020",
    country: "kr",
    name: "급락 후 빠른 회복, 그리고 다시 하락",
    label: "2020년 코로나19",
    period: "2019년 9월 ~ 2022년 9월",
    note: "2020년 3월 코로나19가 전 세계로 퍼지며 급락했다가, 각국이 돈을 크게 풀면서 1년 만에 사상 최고 수준까지 올랐어요. 그 뒤 금리가 오르며 다시 내려왔어요.",
    base: [100.0, 100.9, 104.1, 105.2, 107.9, 105.9, 87.3, 90.7, 95.9, 104.4, 107.4, 115.0, 115.8, 115.2, 122.4, 135.1, 150.5, 151.2, 148.2, 154.7, 154.9, 159.3, 159.1, 155.6, 153.6, 146.2, 144.9, 146.1, 139.6, 132.9, 131.8, 132.1, 128.6, 121.9, 115.5, 121.3, 114.3],
    moments: [
      { month: 6, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 11, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 16, kind: 'newHigh', detail: "기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?" },
      { month: 21, kind: 'newHigh', detail: "계속 오르니 더 넣고 싶은 마음이 커져요." },
      { month: 24, kind: 'rise', detail: "순조롭게 오르고 있어요. 지금이라도 더 넣어야 할까요?" },
      { month: 29, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
    ],
  },
  {
    key: "kr2022",
    country: "kr",
    name: "길게 이어진 하락장",
    label: "2022년 금리 인상기",
    period: "2021년 6월 ~ 2024년 6월",
    note: "최고점 근처에서 시작해, 2022년 미국이 기준금리를 빠르게 올리는 동안 1년 넘게 떨어진 한국 주식시장이에요. 3년이 지나도 시작했을 때 수준을 회복하지 못했어요.",
    base: [100.0, 99.9, 97.6, 96.4, 91.7, 91.0, 91.7, 87.6, 83.4, 82.7, 82.9, 80.7, 76.5, 72.5, 76.1, 71.8, 68.3, 74.2, 72.3, 72.6, 75.2, 74.2, 77.4, 77.4, 79.8, 79.6, 78.6, 77.8, 73.6, 75.4, 78.6, 77.5, 80.7, 82.7, 82.1, 83.1, 84.2],
    moments: [
      { month: 5, kind: 'drop', detail: "조금씩 내려가고 있어요. 신경이 쓰이기 시작해요." },
      { month: 11, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 16, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 19, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 23, kind: 'rebound', detail: "바닥에서 올라오고 있어요. 그래도 예전 최고점보다는 낮아요." },
      { month: 29, kind: 'rebound', detail: "조금씩 회복하고 있어요. 이번엔 진짜 오르는 걸까요?" },
    ],
  },
  {
    key: "krbox",
    country: "kr",
    name: "오르내림만 반복",
    label: "\"박스피\" 시기",
    period: "2012년 1월 ~ 2015년 1월",
    note: "한국 주식시장이 몇 년 동안 좁은 범위에 갇혀 \"박스피\"라고 불리던 때예요. 오르면 내리고, 내리면 오르며 3년 내내 제자리 근처였어요.",
    base: [100.0, 105.6, 106.7, 105.2, 99.5, 97.4, 96.3, 101.3, 103.4, 102.7, 100.4, 104.2, 104.8, 104.3, 105.0, 102.2, 104.1, 99.6, 98.7, 100.1, 104.8, 106.9, 106.0, 104.9, 102.8, 102.2, 103.0, 105.0, 104.9, 105.2, 106.6, 108.7, 107.8, 102.6, 103.3, 102.4, 101.3],
    moments: [
      { month: 6, kind: 'drop', detail: "조금씩 내려가고 있어요. 신경이 쓰이기 시작해요." },
      { month: 10, kind: 'drop', detail: "조금씩 내려가고 있어요. 신경이 쓰이기 시작해요." },
      { month: 14, kind: 'rise', detail: "순조롭게 오르고 있어요. 지금이라도 더 넣어야 할까요?" },
      { month: 18, kind: 'drop', detail: "조금씩 내려가고 있어요. 신경이 쓰이기 시작해요." },
      { month: 27, kind: 'rise', detail: "주변에서 \"벌었다\"는 이야기가 들려요." },
      { month: 31, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
    ],
  },
  {
    key: "krbull",
    country: "kr",
    name: "꾸준한 상승장",
    label: "2005~2007년 상승장",
    period: "2005년 1월 ~ 2008년 1월",
    note: "코스피가 사상 처음 2,000을 넘었던(2007년 7월) 상승장이에요. 중간에 몇 번 흔들렸지만 3년 동안 두 배 가까이 올랐어요. 마지막 몇 달은 금융위기 직전의 하락이 시작된 때예요.",
    base: [100.0, 106.5, 109.5, 105.9, 103.9, 109.7, 117.2, 122.1, 129.6, 132.0, 138.7, 148.4, 152.7, 148.5, 147.6, 156.7, 153.8, 138.5, 141.4, 145.6, 150.2, 150.0, 155.4, 157.2, 152.9, 158.9, 158.4, 167.9, 178.6, 194.1, 211.8, 200.9, 208.7, 221.9, 213.1, 210.6, 192.6],
    moments: [
      { month: 6, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 11, kind: 'newHigh', detail: "기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?" },
      { month: 15, kind: 'newHigh', detail: "계속 오르니 더 넣고 싶은 마음이 커져요." },
      { month: 20, kind: 'rise', detail: "순조롭게 오르고 있어요. 지금이라도 더 넣어야 할까요?" },
      { month: 27, kind: 'newHigh', detail: "\"지금 안 사면 늦는다\"는 말이 들려요." },
      { month: 33, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
    ],
  },
  {
    key: "us2008",
    country: "us",
    name: "깊은 하락 후 회복 중",
    label: "2008년 글로벌 금융위기",
    period: "2007년 10월 ~ 2010년 10월",
    note: "리먼 브라더스 파산으로 시작된 글로벌 금융위기 때의 미국 주식시장이에요. 절반 가까이 떨어졌고, 3년이 지나도 시작했을 때보다 낮았어요. 시작 수준을 되찾기까지는 몇 년이 더 걸렸어요.",
    base: [100.0, 95.0, 96.1, 89.5, 88.0, 85.5, 89.0, 91.1, 87.1, 81.7, 83.2, 79.0, 62.9, 57.4, 57.0, 56.2, 52.3, 49.2, 55.1, 58.6, 60.2, 60.8, 65.6, 67.8, 69.3, 70.7, 72.1, 73.0, 70.7, 74.8, 77.8, 73.1, 70.4, 70.1, 70.6, 72.9, 76.1],
    moments: [
      { month: 5, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 11, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 16, kind: 'drop', detail: "주변에서 \"다 팔았다\"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요." },
      { month: 19, kind: 'rebound', detail: "바닥에서 올라오고 있어요. 그래도 예전 최고점보다는 낮아요." },
      { month: 27, kind: 'rebound', detail: "조금씩 회복하고 있어요. 이번엔 진짜 오르는 걸까요?" },
      { month: 30, kind: 'rebound', detail: "회복이 이어지고 있어요. 떨어질 때 판 사람들은 다시 사야 할지 고민이에요." },
    ],
  },
  {
    key: "us2000",
    country: "us",
    name: "회복 없는 긴 하락장",
    label: "2000년 닷컴 버블 붕괴",
    period: "2000년 9월 ~ 2003년 9월",
    note: "인터넷 기업 주가가 크게 부풀었다가 꺼진 \"닷컴 버블 붕괴\" 이후의 미국 주식시장이에요. 2년 넘게 떨어졌고, 3년이 지나도 30% 넘게 낮았어요. 버티기만 하면 된다는 말이 늘 맞지는 않는다는 걸 보여주는 시기예요.",
    base: [100.0, 94.7, 93.9, 90.7, 91.0, 88.9, 80.8, 81.0, 86.5, 84.4, 82.0, 80.3, 71.2, 73.3, 77.0, 78.0, 77.7, 75.0, 78.6, 75.7, 73.5, 69.1, 61.6, 62.2, 59.1, 58.2, 62.0, 61.2, 61.0, 57.0, 57.7, 60.6, 63.8, 67.3, 67.6, 67.4, 69.4],
    moments: [
      { month: 6, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 11, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 14, kind: 'rebound', detail: "바닥에서 올라오고 있어요. 그래도 예전 최고점보다는 낮아요." },
      { month: 21, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 25, kind: 'drop', detail: "주변에서 \"다 팔았다\"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요." },
      { month: 29, kind: 'drop', detail: "주변에서 \"다 팔았다\"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요." },
    ],
  },
  {
    key: "us2020",
    country: "us",
    name: "급락 후 빠른 회복",
    label: "2020년 코로나19",
    period: "2019년 12월 ~ 2022년 12월",
    note: "2020년 3월 코로나19로 한 달 만에 크게 떨어졌다가, 반년도 안 돼 원래 수준을 되찾고 새 최고점까지 오른 미국 주식시장이에요. 2022년에는 금리 인상으로 다시 내려왔어요.",
    base: [100.0, 103.2, 103.2, 83.5, 86.9, 91.9, 97.7, 101.0, 106.8, 105.9, 107.6, 111.7, 116.3, 119.4, 122.2, 123.1, 130.4, 131.2, 133.4, 137.4, 140.2, 139.9, 140.4, 146.9, 147.2, 144.0, 139.6, 138.2, 138.2, 127.2, 122.7, 123.1, 130.9, 121.2, 117.3, 123.3, 123.2],
    moments: [
      { month: 3, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 11, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 16, kind: 'newHigh', detail: "기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?" },
      { month: 20, kind: 'newHigh', detail: "계속 오르니 더 넣고 싶은 마음이 커져요." },
      { month: 24, kind: 'newHigh', detail: "\"지금 안 사면 늦는다\"는 말이 들려요." },
      { month: 32, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
    ],
  },
  {
    key: "us2022",
    country: "us",
    name: "하락 후 새 최고점",
    label: "2022년 금리 인상기",
    period: "2021년 12월 ~ 2024년 12월",
    note: "2022년 미국이 기준금리를 빠르게 올리며 떨어졌다가, 2024년 새 최고점을 넘어선 미국 주식시장이에요.",
    base: [100.0, 97.8, 94.9, 93.9, 93.9, 86.4, 83.4, 83.7, 89.0, 82.4, 79.7, 83.8, 83.7, 84.7, 87.3, 84.9, 88.2, 88.7, 93.0, 96.4, 95.3, 96.6, 91.3, 95.4, 100.2, 102.8, 107.2, 110.6, 109.4, 112.0, 115.8, 118.5, 117.2, 120.2, 123.9, 126.8, 128.6],
    moments: [
      { month: 6, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 10, kind: 'drop', detail: "\"더 떨어질 수 있다\"는 뉴스가 쏟아져요." },
      { month: 13, kind: 'drop', detail: "뉴스에서 \"조정\"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?" },
      { month: 21, kind: 'rebound', detail: "바닥에서 꽤 올라왔어요. 떨어질 때 판 사람들은 다시 사야 할지 고민이에요." },
      { month: 27, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 33, kind: 'newHigh', detail: "기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?" },
    ],
  },
  {
    key: "usbull",
    country: "us",
    name: "꾸준한 상승장",
    label: "2016~2019년 상승장",
    period: "2016년 6월 ~ 2019년 6월",
    note: "꾸준히 오르던 미국 주식시장이에요. 2018년 말 몇 달 동안 크게 흔들렸지만 곧 회복했어요.",
    base: [100.0, 103.1, 104.2, 103.5, 102.8, 103.9, 107.8, 109.2, 111.8, 113.6, 113.2, 114.9, 116.8, 117.8, 117.9, 119.6, 122.7, 124.5, 127.9, 133.9, 129.8, 129.7, 127.3, 129.6, 132.2, 134.1, 137.1, 139.2, 133.7, 130.7, 123.2, 125.1, 132.2, 134.6, 139.3, 137.0, 138.7],
    moments: [
      { month: 6, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 11, kind: 'newHigh', detail: "기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?" },
      { month: 16, kind: 'newHigh', detail: "계속 오르니 더 넣고 싶은 마음이 커져요." },
      { month: 19, kind: 'newHigh', detail: "\"지금 안 사면 늦는다\"는 말이 들려요." },
      { month: 27, kind: 'newHigh', detail: "주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?" },
      { month: 33, kind: 'rise', detail: "순조롭게 오르고 있어요. 지금이라도 더 넣어야 할까요?" },
    ],
  },
]
```

## src/data/recommendations.js
<a id="src-data-recommendations-js"></a>

```js
// 학습 자료 추천 (03 기능명세서 9장, FR-07)
//
// ⚠ 책 제목·저자와 사이트 주소는 기억에 의존해 적은 초안이다.
//   서점과 각 사이트에서 직접 확인한 뒤 틀린 것은 고치거나 지운다.
//   추천은 학습용이며 협찬·제휴가 없다. 상품 판매 링크는 넣지 않는다.

// 투자 경험 답(1~4) → 먼저 보여줄 수준
export function levelFor(exp) {
  if (!exp || exp <= 2) return 'intro'
  if (exp === 3) return 'basic'
  return 'deeper'
}

export const LEVEL_ORDER = ['intro', 'basic', 'deeper']

export const LEVELS = {
  intro: { name: '입문', desc: '투자를 처음 시작한다면' },
  basic: { name: '기초', desc: 'ETF와 자산배분을 알고 싶다면' },
  deeper: { name: '한 걸음 더', desc: '왜 이렇게 투자하는지 원리가 궁금하다면' },
}

export const BOOKS = [
  {
    title: '돈의 속성',
    author: '김승호',
    level: 'intro',
    why: '돈을 어떻게 대하고 모으고 지켜야 하는지, 투자 전에 갖춰야 할 태도를 짧은 글로 쉽게 풀어줘요.',
    tags: ['마음가짐', '돈 관리'],
  },
  // ⚠ 아래 두 권은 저자·내용 미확인. 서점에서 확인 후 author와 why를 채우고 level을 조정할 것
  {
    title: '부의 속성',
    author: '',
    level: 'intro',
    why: '부를 쌓는 원리와 태도를 다룬 책이에요.',
    tags: ['마음가짐'],
  },
  {
    title: '부의 갈림길',
    author: '',
    level: 'deeper',
    why: '부가 갈리는 선택과 흐름을 다룬 책이에요.',
    tags: ['투자 원리'],
  },
  {
    title: '돈의 심리학',
    author: '모건 하우절',
    level: 'intro',
    why: '숫자보다 돈을 대하는 태도를 다뤄요. 떨어질 때 왜 팔고 싶어지는지 이해하는 데 도움이 돼요.',
    tags: ['마음가짐'],
  },
  {
    title: '박곰희 투자법',
    author: '박곰희',
    level: 'intro',
    why: '예적금만 해본 사람 눈높이에서 ETF, 연금계좌, ISA를 쉽게 풀어줘요.',
    tags: ['ETF', '계좌'],
  },
  {
    title: '마법의 돈 굴리기',
    author: '김성일',
    level: 'basic',
    why: 'ETF로 여러 자산에 나눠 담는 자산배분을 숫자와 예시로 보여줘요.',
    tags: ['ETF', '자산배분'],
  },
  {
    title: '마법의 연금 굴리기',
    author: '김성일',
    level: 'basic',
    why: '연금저축과 IRP 안에서 ETF를 어떻게 굴리는지 다뤄요. 계좌 안내를 읽고 더 알고 싶다면 좋아요.',
    tags: ['연금', '계좌'],
  },
  {
    title: '모든 주식을 소유하라',
    author: '존 보글',
    level: 'deeper',
    why: '인덱스 펀드를 처음 만든 사람이 왜 시장 전체를 사는 게 유리한지 설명해요. 지수 추종 ETF의 뿌리예요.',
    tags: ['인덱스'],
  },
  {
    title: '랜덤워크 투자수업',
    author: '버턴 말키엘',
    level: 'deeper',
    why: '시장을 이기려는 시도가 왜 어려운지, 오래 나눠 담는 투자의 근거를 다뤄요.',
    tags: ['투자 원리'],
  },
]

// 서점 검색 링크 (판매 링크가 아니라 검색 결과로 보낸다)
export function bookSearchUrl(book) {
  const q = encodeURIComponent(book.author ? `${book.title} ${book.author}` : book.title)
  return `https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&SearchWord=${q}`
}

export const SITES = [
  {
    name: '금융감독원 파인',
    url: 'https://fine.fss.or.kr',
    why: '금융상품 비교, 예금자보호 여부, 금융 용어까지. 이 앱에서 "확인하세요"라고 한 내용은 대부분 여기서 볼 수 있어요.',
    tags: ['상품 비교', '용어'],
  },
  {
    name: '금융감독원 금융교육센터',
    url: 'https://edu.fss.or.kr',
    why: '무료 금융교육 영상과 자료가 수준별로 정리돼 있어요.',
    tags: ['교육'],
  },
  {
    name: '한국은행 경제교육',
    url: 'https://www.bok.or.kr',
    why: '금리, 물가 같은 경제 기초를 쉽게 풀어주는 자료가 있어요.',
    tags: ['경제 기초'],
  },
  {
    name: 'KRX 정보데이터시스템',
    url: 'https://data.krx.co.kr',
    why: '국내 상장 ETF의 기초지수, 총보수, 거래량 같은 실제 정보를 볼 수 있어요. 기초를 익힌 뒤에 보세요.',
    tags: ['ETF 정보'],
  },
  {
    name: '국세청 홈택스',
    url: 'https://www.hometax.go.kr',
    why: 'ISA 서민형 가입에 필요한 소득확인증명서를 발급받고, 연말정산 세액공제 내용을 확인할 수 있어요.',
    tags: ['세금'],
  },
]

// 유튜브·뉴스레터·커뮤니티를 고를 때
export const CHANNEL_GOOD = [
  '원리와 구조를 설명하고, 정보의 출처를 밝혀요',
  '손실 가능성과 단점도 같이 말해요',
  '"언제 무엇을 사라"보다 "어떻게 생각하면 되는지"를 알려줘요',
]

export const CHANNEL_AVOID = [
  '특정 종목을 지금 사라고 하거나 목표 수익률을 약속해요',
  '수익 인증을 앞세우고 유료 리딩방, 단톡방 가입을 권해요',
  '"원금 보장", "무조건", "지금 아니면 늦는다"처럼 서두르게 만들어요',
]

export const CHANNEL_TIP =
  '돈을 받고 종목을 알려주는 곳은 금융감독원에 유사투자자문업으로 신고해야 해요. 신고했다고 믿을 만하다는 뜻은 아니지만, 신고도 안 했다면 더 조심해야 해요.'
```

## src/data/results.jsx
<a id="src-data-results-jsx"></a>

```jsx
// 진단 결과 문구 (03 기능명세서 6장)
// 문구를 고칠 때는 이 파일만 수정하면 된다.

export const TYPE_ORDER = ['stable', 'balanced', 'active']

export const TYPES = {
  stable: {
    name: '안정형',
    rate: 3,
    headline: '원금이 줄어드는 걸 견디기 어려운 편이에요.',
    body: '이건 단점이 아니에요. 자기 성향을 모르고 무리하게 투자했다가 떨어질 때 팔아버리는 게 가장 큰 손해예요. 편안한 수준에서 시작하는 게 오래 가는 길입니다.',
    steps: [
      '예금·적금 비중을 크게 두고, 투자는 일부만 해보세요',
      '투자하는 부분은 여러 나라·여러 종목에 넓게 퍼진 지수 추종 ETF 위주로 골라보세요',
      '한 번에 큰 금액을 넣기보다 매달 조금씩 나눠 넣으세요',
      '채권이 섞인 상품이 마음 편할 수 있어요',
    ],
  },
  balanced: {
    name: '중립형',
    rate: 5,
    headline: '어느 정도 오르내림은 감수할 수 있는 편이에요.',
    body: '수익을 원하면서도 너무 큰 위험은 피하고 싶은, 가장 일반적인 성향이에요. 균형을 잡는 게 관건입니다.',
    steps: [
      '지수 추종 ETF를 중심으로, 채권이나 예금을 일부 섞어보세요',
      '특정 업종이나 테마에 몰아넣지 마세요',
      '매달 일정 금액을 꾸준히 넣는 방식이 잘 맞아요',
      '떨어졌을 때 계획을 바꾸지 않는 게 중요해요',
    ],
  },
  active: {
    name: '적극형',
    rate: 7,
    headline: '변동을 감수하고 더 큰 수익을 노리는 편이에요.',
    body: '개별 주식이나 코인에 관심이 가는 것도 자연스러워요. 다만 "감수할 수 있다"와 "실제로 겪어봤다"는 달라요. 크게 떨어지는 걸 지나본 적이 없다면 생각보다 힘들 수 있어요.',
    steps: [
      '대부분은 지수 추종 ETF로 중심을 잡으세요. 이게 흔들리지 않는 바탕(핵심)이 돼요',
      '개별 주식이나 코인에 관심이 간다면 일부만 따로 두세요(위성). 이렇게 나누는 걸 핵심·위성 전략이라고 해요',
      '코인은 가격 변동이 매우 크고 예금자보호도 되지 않아요. 전부 잃어도 생활에 지장 없는 금액만 두세요',
      '높은 수익률을 내세우는 상품일수록 손실 폭도 크다는 점을 확인하세요',
    ],
  },
}

// "왜 이렇게 나왔나요" 설명 문구
export const WILL_TEXT = {
  stable: '떨어질 때 불안함이 큰 편이에요',
  balanced: '어느 정도 흔들림은 괜찮은 편이에요',
  active: '흔들림을 감수하고 기회를 잡고 싶은 편이에요',
}

// 능력 수준(0~2)별, 무엇 때문인지에 따라
export const CAP_TEXT = {
  horizon: [
    '3년 안에 쓸 돈이라 오르내림을 기다릴 시간이 짧아요',
    '3~10년 뒤에 쓸 돈이라 기다릴 시간이 어느 정도 있어요',
    '10년 넘게 둘 수 있어요',
  ],
  cushion: [
    '비상금이 없어 급할 때 투자한 돈을 꺼내야 할 수 있어요',
    '비상금이 부족한 편이에요',
    '비상금이 준비되어 있어요',
  ],
}

export const EXPERIENCED =
  '이미 직접 투자해보셨다면, 이 결과는 지금 투자하는 방식이 내 여건에 맞는지 점검하는 용도로 써보세요. 특히 비상금과 돈을 쓸 시점을 한 번 더 확인해보세요.'

// 미래 소득의 현재 가치(인적 자본) — 20·30대에게 "일찍, 꾸준히"의 근거
// 예시 검증: 연 2,000만원 저축, 매년 3% 증가, 20년, 할인율 5% → 약 3억 1,930만원
export const FUTURE_INCOME = [
  '지금 모은 돈만 내 재산이 아니에요. 앞으로 벌어서 모을 돈도 큰 자산이에요.',
  '예를 들어 매년 2,000만원을 모을 수 있고 그 금액이 해마다 3%씩 늘어난다면, 앞으로 20년 동안 모을 돈을 지금 가치로 바꿔도 약 3억 2천만원이에요. 미래의 돈은 지금의 돈보다 가치가 낮아서 해마다 5%씩 깎아서 계산한 값이에요.',
  '20·30대는 지금 통장 잔고보다 이 "앞으로 모을 돈"이 훨씬 커요. 그래서 금액이 작아도 일찍 시작해서 꾸준히 넣는 게 가장 큰 힘이 돼요.',
  '다만 이건 소득이 꾸준할 때의 이야기예요. 소득이 들쭉날쭉하거나 곧 끊길 수 있다면 앞으로 모을 돈을 믿고 무리하지 말고, 비상금부터 단단히 챙기세요.',
]

export const UNTESTED =
  '실제로 크게 떨어지는 걸 겪어본 적이 없다면, 지금 답과 실제 반응이 다를 수 있어요. 처음에는 적은 금액으로 시작해 내 반응을 확인해보세요.'

export const HOW_IT_WORKS = [
  '이 진단은 6문항짜리 교육용 자가점검이에요. 전문 기관이 검증한 심리검사가 아니에요.',
  '재무설계에서 흔히 쓰는 원칙을 따랐어요. 위험을 감수할 마음(의향)과 감당할 여건(능력)을 따로 보고, 둘이 다르면 더 조심스러운 쪽을 출발점으로 삼아요. 마음이 대담해도 곧 쓸 돈이거나 비상금이 없다면 무리하지 않는 게 맞으니까요.',
  '마음은 세 가지 다른 방식(떨어졌을 때 반응, 확실함과 기회 중 선택, 평소 원하는 방향)으로 물어서, 한 문항 답에 결과가 휘둘리지 않게 했어요.',
  '투자 경험은 성향과 다른 것이라 점수에 넣지 않았어요. 경험이 많다고 위험을 더 좋아하는 건 아니거든요.',
  '한계도 있어요. 말로 답한 반응과 실제 하락장에서의 행동은 다를 수 있고, 시장 분위기에 따라 답이 바뀌기도 해요. 결과는 출발점일 뿐이니, 나와 다르다고 느끼면 아래에서 직접 골라보세요.',
]

export const MISMATCH =
  '크게 벌고 싶은 마음은 크지만, 실제로 떨어질 때 견디기는 어려워 보여요. 이런 경우 급하게 큰 비중을 넣기보다 소액으로 시작해 내 반응을 확인해보는 편이 좋아요.'

export const WARNINGS = {
  emergency: {
    title: '투자보다 비상금이 먼저예요',
    body: [
      '비상금 없이 투자를 시작하면, 갑자기 돈이 필요할 때 투자한 돈을 꺼내야 해요. 문제는 그 시점을 고를 수 없다는 거예요. 하필 가격이 떨어져 있을 때 목돈이 필요해지면 손해를 보고 팔 수밖에 없어요.',
      '투자에서 가장 흔한 실패는 종목을 잘못 고르는 게 아니라, 버틸 수 있었는데 버티지 못하는 거예요. 먼저 몇 달치 생활비를 언제든 꺼낼 수 있는 곳에 모아두세요. 그다음에 시작해도 전혀 늦지 않아요.',
    ],
    detail: {
      title: '비상금은 어디에 두면 좋을까요?',
      content: (
        <>
          <p>
            비상금의 조건은 두 가지예요. 언제든 꺼낼 수 있을 것, 그리고 가만히 둬도 줄어들지
            않을 것.
          </p>
          <dl className="stores">
            <dt>수시입출금 통장</dt>
            <dd>가장 편하지만 이자가 거의 없어요.</dd>
            <dt>파킹통장</dt>
            <dd>하루만 맡겨도 이자가 붙는 입출금 통장이에요. 은행에서 만들어요.</dd>
            <dt>CMA 통장</dt>
            <dd>
              증권사에서 만드는 입출금 통장이에요. 맡긴 돈을 단기 채권 등에 굴려 하루 단위로
              이자를 줘요. 쓰임새는 파킹통장과 비슷해요.
            </dd>
            <dt>정기예금</dt>
            <dd>금리는 높지만 만기 전에 깨면 약속한 이자를 못 받아요. 비상금에는 맞지 않아요.</dd>
          </dl>
          <p>
            CMA는 은행 예금이 아니라 증권사 상품이라, 종류에 따라 예금자보호 대상이 아닐 수
            있어요. 가입 전에 금융감독원 파인(fine.fss.or.kr)에서 확인해보세요.
          </p>
          <p>어디에 두느냐보다 일단 모으기 시작하는 게 더 중요해요.</p>
        </>
      ),
    },
  },
  shortTerm: {
    title: '이 돈은 투자보다 예금·적금이 맞아요',
    body: [
      '투자가 나쁘다는 뜻이 아니라 기간이 맞지 않아요. 주식이나 ETF는 짧게 보면 오르내리는 폭이 커서, 몇 달 사이에 20~30% 떨어지는 일도 드물지 않아요. 1년 안에 꼭 써야 하는 돈은 회복을 기다릴 시간이 없어요.',
      '전세보증금, 등록금, 결혼 자금처럼 쓸 날짜가 정해진 돈은 금액이 확실히 지켜지는 게 훨씬 중요해요. "투자하지 마세요"가 아니라 "이 돈은 아니에요"라는 뜻이에요.',
    ],
    detail: {
      title: '그래도 투자를 해보고 싶다면',
      content: (
        <p>
          없어져도 생활에 지장이 없는 아주 적은 금액으로 경험만 쌓아보는 건 괜찮아요. 목적은
          돈을 버는 게 아니라, 가격이 떨어질 때 내가 어떻게 반응하는지 확인하는 거예요.
        </p>
      ),
    },
  },
}
```

## src/index.css
<a id="src-index-css"></a>

```css
:root {
  /* 색 */
  --paper: #f3f4f8;
  --surface: #ffffff;
  --ink: #14172b;
  --muted: #6b7090;
  --line: #e1e3ec;
  --cobalt: #3346f5;
  --sky: #9fb4ff;
  --sun: #ffd84d;
  --warn: #c2410c;
  --night: #14172b;
  --tint: #eef0ff;
  --accent-text: #3346f5;
  --text-2: #3a3f5c;
  --warn-bg: #fff3e8;
  --warn-text: #3a2a1f;

  /* 모서리 */
  --radius-lg: 28px;
  --radius-md: 14px;

  font-family: 'Pretendard Variable', Pretendard, -apple-system,
    BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui,
    sans-serif;
  color: var(--ink);
  background: var(--paper);
  color-scheme: light;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  -webkit-font-smoothing: antialiased;
}

/* 어두운 테마: 기기 설정을 따르되 data-theme으로 강제 가능 */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    --paper: #0f1222;
    --surface: #1a1e33;
    --ink: #eef0f8;
    --muted: #9aa0bf;
    --line: #2b3050;
    --tint: #242b5e;
  --accent-text: #a3b0ff;
    --text-2: #c3c7de;
    --warn: #ff9a5c;
    --warn-bg: #3a2616;
    --warn-text: #f3dccb;
    color-scheme: dark;
  }
}

:root[data-theme='dark'] {
  --paper: #0f1222;
  --surface: #1a1e33;
  --ink: #eef0f8;
  --muted: #9aa0bf;
  --line: #2b3050;
  --tint: #242b5e;
  --accent-text: #a3b0ff;
  --text-2: #c3c7de;
  --warn: #ff9a5c;
  --warn-bg: #3a2616;
  --warn-text: #f3dccb;
  color-scheme: dark;
}

html {
  scroll-padding-top: env(safe-area-inset-top, 0px);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--paper);
}

button,
input {
  font: inherit;
  color: inherit;
}
```

## src/lib/accounts.js
<a id="src-lib-accounts-js"></a>

```js
// 자금 성격 판정 (03 기능명세서 5장)
// funds: [a1, a2, a3]
//   a1 3년 안 사용?     'yes' | 'no' | 'unknown'
//   a2 55세 전 인출?    'yes' | 'no' | 'unknown'
//   a3 소득 신고 방식   'salary' | 'business' | 'none' | 'unknown'
// "잘 모르겠어요"는 항상 더 유동적인 쪽으로 해석한다.

export function classifyFunds([a1, a2, a3]) {
  let type = 'long'
  if (a1 !== 'no') type = 'free'
  else if (a2 !== 'no') type = 'mid'

  const deduction = a3 === 'salary' || a3 === 'business'

  // 오래 둘 돈이어도 세액공제를 못 받으면 연금계좌를 앞세우지 않는다
  const guideKey = type === 'long' && !deduction ? 'longNoDeduction' : type

  return { type, deduction, guideKey }
}
```

## src/lib/backup.js
<a id="src-lib-backup-js"></a>

```js
// 서버가 없으므로 기기 바꾸면 다 사라진다. JSON 한 파일로 내보내고 가져온다.
const PREFIX = 'invest-compass:'

export function collectSaved() {
  const out = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(PREFIX)) out[k] = localStorage.getItem(k)
  }
  return out
}

export function exportBackup() {
  const payload = {
    app: 'invest-compass',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: collectSaved(),
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `invest-compass-${payload.exportedAt.slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return Object.keys(payload.data).length
}

export async function importBackup(file) {
  const text = await file.text()
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('JSON 파일이 아니에요')
  }
  if (parsed?.app !== 'invest-compass' || typeof parsed.data !== 'object') {
    throw new Error('투자 나침반 백업 파일이 아니에요')
  }
  const entries = Object.entries(parsed.data).filter(
    ([k, v]) => k.startsWith(PREFIX) && typeof v === 'string',
  )
  if (!entries.length) throw new Error('가져올 내용이 없어요')
  entries.forEach(([k, v]) => localStorage.setItem(k, v))
  return entries.length
}
```

## src/lib/budget.js
<a id="src-lib-budget-js"></a>

```js
// 가계부: 한 달 = { income: [수입 줄], alloc: { 저축 그릇: 금액 }, spend: [지출 줄] }
// 상품명·회사명 없음. '어디에 얼마'까지만 기록한다.
const KEY = 'invest-compass:budget'

export const INCOME_TYPES = [
  { id: 'salary', label: '월급' },
  { id: 'side', label: '부수입' },
  { id: 'other', label: '용돈·기타' },
]

// group: save(저축·투자) / fixed(고정지출) / vary(변동지출)
export const CATEGORIES = [
  { id: 'emergency', group: 'save', label: '비상금', hint: '생활비 3개월치가 찰 때까지' },
  { id: 'deposit', group: 'save', label: '적금', hint: '1~2년 안에 쓸 돈' },
  { id: 'savings', group: 'save', label: '예금', hint: '목돈을 묶어 두는 곳' },
  { id: 'invest', group: 'save', label: 'ISA·투자', hint: '3년 이상 안 쓸 돈' },
  { id: 'pension', group: 'save', label: '연금저축', hint: '55세 이후 · 세액공제' },
  { id: 'event', group: 'save', label: '경조사비 적립', hint: '1년 예상액 ÷ 12를 매달 떼어 두면 갑자기 안 흔들려요' },
  { id: 'housing', group: 'fixed', label: '주거·관리비' },
  { id: 'telecom', group: 'fixed', label: '통신·구독' },
  { id: 'insurance', group: 'fixed', label: '보험' },
  { id: 'transport', group: 'fixed', label: '교통' },
  { id: 'loan', group: 'fixed', label: '대출 상환' },
  { id: 'food', group: 'vary', label: '식비' },
  { id: 'living', group: 'vary', label: '생활용품' },
  { id: 'event-spent', group: 'vary', label: '경조사비', hint: '적립해 둔 돈에서 나간 금액' },
  { id: 'health', group: 'vary', label: '의료·건강' },
  { id: 'fun', group: 'vary', label: '여가·쇼핑' },
  { id: 'etc', group: 'vary', label: '기타' },
]

export const GROUP_LABEL = { save: '저축·투자', fixed: '고정지출', vary: '변동지출' }
export const SAVE_CATS = CATEGORIES.filter((c) => c.group === 'save')
export const SPEND_CATS = CATEGORIES.filter((c) => c.group !== 'save')
export const catOf = (id) => CATEGORIES.find((c) => c.id === id)

export const uid = () => Math.random().toString(36).slice(2, 9)
export const emptyMonth = () => ({ income: [], alloc: {}, spend: [] })

export const currentYm = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
export const ymLabel = (ym) => `${Number(ym.slice(5, 7))}월`

export function recentMonths(n = 6) {
  const out = []
  const d = new Date()
  d.setDate(1)
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1)
    out.push(currentYm(x))
  }
  return out
}

export function loadBudget() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

export function saveBudget(all) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    // 저장이 막혀도 이번 화면에서는 반영
  }
}

const sum = (arr, pick) => arr.reduce((a, x) => a + (Number(pick(x)) || 0), 0)

// 한 달 요약. 금액은 전부 만원
export function summarize(m = emptyMonth()) {
  const income = sum(m.income, (x) => x.amount)
  const saved = sum(SAVE_CATS, (c) => m.alloc[c.id])
  const fixed = sum(m.spend.filter((x) => catOf(x.cat)?.group === 'fixed'), (x) => x.amount)
  const vary = sum(m.spend.filter((x) => catOf(x.cat)?.group === 'vary'), (x) => x.amount)
  const spent = fixed + vary
  const left = income - saved - spent
  const saveRate = income > 0 ? Math.round((saved / income) * 100) : 0
  const byCat = {}
  for (const x of m.spend) byCat[x.cat] = (byCat[x.cat] || 0) + (Number(x.amount) || 0)
  return { income, saved, fixed, vary, spent, left, saveRate, byCat }
}

// 지난달 분배 + 고정지출을 이번 달로 복사 (변동지출은 안 가져온다)
export function copyPrevious(all, ym) {
  const [y, mo] = ym.split('-').map(Number)
  const prevYm = currentYm(new Date(y, mo - 2, 1))
  const prev = all[prevYm]
  if (!prev) return null
  return {
    income: prev.income.map((x) => ({ ...x, id: uid() })),
    alloc: { ...prev.alloc },
    spend: prev.spend
      .filter((x) => catOf(x.cat)?.group === 'fixed')
      .map((x) => ({ ...x, id: uid() })),
  }
}

// 연간 표
export function yearRows(all, year) {
  return Array.from({ length: 12 }, (_, i) => {
    const ym = `${year}-${String(i + 1).padStart(2, '0')}`
    const s = all[ym] ? summarize(all[ym]) : null
    return { ym, label: ymLabel(ym), ...(s || {}) , has: !!s }
  })
}

// 실행(Track) 화면이 "이번 달 넣은 금액" 기본값으로 쓴다
export function savedTotalFor(ym) {
  const m = loadBudget()[ym]
  return m ? summarize(m).saved : null
}

// 만원 단위 값(소수 가능)을 읽기 쉽게: 8만원 / 1만 2,345원 / 3,500원
export function fmtMan(man) {
  const w = Math.round((Number(man) || 0) * 10_000)
  const a = Math.abs(w)
  const m = Math.floor(a / 10_000)
  const r = a % 10_000
  const t = r === 0 ? `${m.toLocaleString('ko-KR')}만원` : m === 0 ? `${r.toLocaleString('ko-KR')}원` : `${m.toLocaleString('ko-KR')}만 ${r.toLocaleString('ko-KR')}원`
  return (w < 0 ? '-' : '') + t
}
```

## src/lib/checkin.js
<a id="src-lib-checkin-js"></a>

```js
// "이번 달 넣었어요" 체크 (이 기기에만 저장)
// 앱은 실제 잔고를 모르므로, 체크한 달 수로 계획의 진행을 보여준다
const KEY = 'invest-compass:checkins'

export function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function loadCheckins() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function toggleThisMonth() {
  const now = monthKey()
  const list = loadCheckins()
  const next = list.includes(now) ? list.filter((m) => m !== now) : [...list, now].sort()
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // 저장이 막혀도 화면에는 반영된다
  }
  return next
}

// 특정 달의 체크를 켜거나 끈다 (실행 화면에서 금액을 기록하면 홈의 체크도 맞춰진다)
export function setMonthChecked(month, on) {
  const list = loadCheckins().filter((m) => m !== month)
  const next = on ? [...list, month].sort() : list
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // 저장이 막혀도 화면에는 반영된다
  }
  return next
}
```

## src/lib/checklist.js
<a id="src-lib-checklist-js"></a>

```js
// 계획(그릇) → 실행 단계. 상품명·회사명은 쓰지 않는다. '유형'과 '기준'까지만.
const KEY = 'invest-compass:checklist'

export const STEPS = [
  { id: 'emergency-account', bucket: 'emergency', title: '비상금 둘 통장 정하기',
    detail: '입출금이 자유로운 유형(파킹통장·CMA 중 하나)이면 돼요. 목표는 생활비 3개월치.' },
  { id: 'autopay', bucket: 'all', title: '월급날 다음 날 자동이체 걸기',
    detail: '순서는 비상금 → 적금 → ISA → 연금. 손이 안 가야 계획이 지켜져요.' },
  { id: 'broker-account', bucket: 'isa', title: '증권사 앱에서 비대면 계좌 열기',
    detail: 'ISA는 "중개형"으로. 탐색 탭 "증권사 고르기"의 기준표를 보고 고르세요.' },
  { id: 'etf-type', bucket: 'isa', title: 'ISA 안에 넣을 ETF 유형 정하기',
    detail: '"넓은 지수 추종"과 "채권형" 두 유형이면 충분해요. 특정 상품이 아니라 유형을 먼저 정하세요.' },
  { id: 'compare-rule', bucket: 'isa', title: '같은 지수 ETF 비교 기준 4가지 확인하기',
    detail: '총보수 · 순자산 규모 · 추적오차 · 분배금 여부. 증권사 앱 검색창에 지수 이름을 치면 여러 개가 나와요.' },
  { id: 'pension-account', bucket: 'pension', title: '연금저축 계좌 열고 자동이체',
    detail: '세액공제 한도(연 600만원)를 넘기지 않게. 55세 전 해지는 불이익이 있으니 금액은 보수적으로.' },
  { id: 'first-buy-review', bucket: 'isa', title: '첫 매수 뒤 "내가 고른 것 점검" 돌려보기',
    detail: '한 종목 쏠림·보수·설명 가능 여부를 스스로 확인해요.' },
  { id: 'calendar', bucket: 'all', title: '매달 기록하는 날 캘린더에 넣기',
    detail: '월급날 +1일. 이 앱의 "실행" 화면에서 넣은 금액을 적으면 계획 대비 진행률이 쌓여요.' },
]

export function loadDone() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

export function toggleDone(id) {
  const done = loadDone()
  if (done[id]) delete done[id]
  else done[id] = new Date().toISOString()
  try {
    localStorage.setItem(KEY, JSON.stringify(done))
  } catch {
    // 저장 막혀도 이번 화면에서는 반영
  }
  return done
}

// 계획에 없는 그릇(예: 연금 0원)의 단계는 숨긴다. buckets: 계획에 들어 있는 그릇 키 배열
export function stepsFor(buckets) {
  if (!buckets || !buckets.length) return STEPS
  const set = new Set(buckets)
  return STEPS.filter((s) => s.bucket === 'all' || set.has(s.bucket))
}
```

## src/lib/design.js
<a id="src-lib-design-js"></a>

```js
// 디자인 전환: 'night'(v4 밤하늘, 기본) | 'mono'(v3 Moto 레퍼런스) | 'color'(v2 인디고 그라디언트)
// 고른 값은 이 기기에만 저장하고, 화면을 그리기 전에 적용해서 깜빡임이 없게 한다
const KEY = 'invest-compass:design'
export const DESIGNS = [
  { key: 'night', label: '밤하늘' },
  { key: 'mono', label: '모노' },
  { key: 'color', label: '컬러' },
]

export function getDesign() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'color' || v === 'mono' ? v : 'night'
  } catch {
    return 'night'
  }
}

export function applyDesign(d) {
  document.documentElement.dataset.design = d
  try {
    localStorage.setItem(KEY, d)
  } catch {
    // 저장이 막혀도 지금 화면에는 적용된다
  }
}
```

## src/lib/diagnosis.js
<a id="src-lib-diagnosis-js"></a>

```js
// 투자 성향 판정 (03 기능명세서 4장, v1.1 재설계)
//
// 근거로 삼은 원칙
//  1. 의향과 능력을 따로 보고, 서로 다르면 더 조심스러운 쪽을 따른다
//  2. 의향은 형식이 다른 세 문항을 같은 무게로 더한다 (한 문항에 휘둘리지 않게)
//  3. 능력은 점수를 더하지 않고 '상한선'으로 쓴다
//     (비상금이 없거나 곧 쓸 돈이면, 마음이 아무리 대담해도 올라가지 않는다)
//  4. 투자 경험은 성향이 아니므로 점수에서 뺀다
import { QUESTIONS } from '../data/questions'

export const LEVELS = ['stable', 'balanced', 'active']

function toMap(answers) {
  return Object.fromEntries(QUESTIONS.map((q, i) => [q.id, answers[i]]))
}

// 의향 합계 3~12 → 안정 3~5 / 중립 6~8 / 적극 9~12 (문항 평균 2 미만 / 2~3 미만 / 3 이상)
function willingnessLevel(sum) {
  if (sum <= 5) return 0
  if (sum <= 8) return 1
  return 2
}

// 쓸 시점: 3년 안이면 안정까지만, 3~10년이면 중립까지, 10년 이상이면 제한 없음
function horizonCap(h) {
  if (h <= 2) return 0
  if (h === 3) return 1
  return 2
}

// 비상금: 없으면 안정까지만, 부족하면 중립까지, 몇 달치 이상이면 제한 없음
function cushionCap(c) {
  if (c === 1) return 0
  if (c === 2) return 1
  return 2
}

export function diagnose(answers) {
  const a = toMap(answers)

  const willSum = a.loss + a.choice + a.goal
  const will = willingnessLevel(willSum)
  const hCap = horizonCap(a.horizon)
  const cCap = cushionCap(a.cushion)
  const cap = Math.min(hCap, cCap)
  const level = Math.min(will, cap)

  // 무엇이 출발점을 끌어내렸나
  let limitedBy = null
  if (cap < will) {
    if (hCap === cCap) limitedBy = 'both'
    else limitedBy = hCap < cCap ? 'horizon' : 'cushion'
  }

  // 경계 점수: 한 칸 차이로 유형이 갈리는 경우 "OO형에 가까워요"
  // 위쪽으로 기우는 건 여건이 허락할 때만 알려준다
  let leaning = null
  if (!limitedBy) {
    if ((willSum === 5 || willSum === 8) && cap > will) leaning = LEVELS[will + 1]
    else if (willSum === 6 || willSum === 9) leaning = LEVELS[will - 1]
  }

  const warnings = []
  if (a.cushion === 1) warnings.push('emergency')
  if (a.horizon === 1) warnings.push('shortTerm')

  return {
    type: LEVELS[level],
    // 점수에는 안 쓰고, 설명·추천 자료 수준에만 쓴다
    exp: a.exp,
    willingness: LEVELS[will],
    capacity: LEVELS[cap],
    willSum,
    hCap,
    cCap,
    limitedBy,
    leaning,
    warnings,
    // 욕심은 크지만 실제 하락은 못 견디는 경우
    mismatch: a.goal - a.loss >= 2,
    // 적극적으로 답했지만 실제 하락을 겪어본 적 없는 경우
    untested: a.exp <= 2 && will === 2,
  }
}
```

## src/lib/format.js
<a id="src-lib-format-js"></a>

```js
// 금액 표시 도우미 (계산기 밖 화면에서 공용으로 사용)
export function comma(value) {
  return Math.round(value).toLocaleString('ko-KR')
}

// 1억 1,058만원 형식
export function koreanUnit(value) {
  const n = Math.round(value)
  if (n < 10000) return comma(n) + '원'
  const eok = Math.floor(n / 100_000_000)
  const man = Math.floor((n % 100_000_000) / 10000)
  const parts = []
  if (eok > 0) parts.push(`${eok}억`)
  if (man > 0) parts.push(`${comma(man)}만`)
  return parts.join(' ') + '원'
}
```

## src/lib/goal.js
<a id="src-lib-goal-js"></a>

```js
// 1억까지 얼마나 걸릴까 (03 기능명세서 FR-17, 신규)
//
// 가정 (화면에도 그대로 밝힌다)
//   - 투자: 연 수익률을 "1년 뒤 정확히 그만큼"으로 보고 매달 복리 (계산기와 같은 방식)
//     비관 3%, 보통 5%, 낙관 7%. 세금·수수료는 빼지 않음
//   - 적금: 연 3% 적금을 매년 다시 드는 것으로 단순화하고, 이자 세금 15.4%를 뺀 2.54%로 계산
//   - 저축은 매달 말에 넣는다

export const TARGET = 100_000_000
export const AMOUNTS = [50, 60, 70, 80, 100, 150, 200] // 만원
export const RATES = { low: 3, mid: 5, high: 7 }
// 적금 세후 금리. 기본은 연 3% 가정, 금감원 공시가 들어오면 이번 달 은행 평균으로 바뀐다 (lib/rates.js)
export let SAVINGS_RATE = 3 * (1 - 0.154)
export function setSavingsGross(gross) {
  SAVINGS_RATE = gross * (1 - 0.154)
}
export const INFLATION = 3
export const MILESTONES = [10_000_000, 30_000_000, 50_000_000, 100_000_000]
export const CRASH = { month: 60, pct: 30 } // 5년째에 30% 하락 한 번
export const GROW = 3 // 저축액을 매년 늘리는 비율 (%)

const MAX_MONTHS = 1200

/**
 * 목표 금액까지 걸리는 개월 수
 * @param {number} target 목표 (원)
 * @param {number} monthly 매달 넣는 돈 (원)
 * @param {number} annualPct 연 수익률 (%)
 * @param {{ grow?: boolean, crash?: boolean }} opts
 */
export function monthsTo(target, monthly, annualPct, opts = {}) {
  if (monthly <= 0) return Infinity
  const r = Math.pow(1 + annualPct / 100, 1 / 12) - 1
  let balance = 0
  let pay = monthly
  for (let m = 1; m <= MAX_MONTHS; m++) {
    balance = balance * (1 + r) + pay
    if (opts.crash && m === CRASH.month) balance *= 1 - CRASH.pct / 100
    if (balance >= target) return m
    if (opts.grow && m % 12 === 0) pay *= 1 + GROW / 100
  }
  return Infinity
}

export function duration(months) {
  if (!Number.isFinite(months)) return '100년 넘게'
  const y = Math.floor(months / 12)
  const m = months % 12
  if (y === 0) return `${m}개월`
  if (m === 0) return `${y}년`
  return `${y}년 ${m}개월`
}

// 두 기간의 차이를 "1년 3개월 빨라져요 / 늦어져요"로
export function diffText(base, other) {
  const d = other - base
  if (d === 0) return '차이가 없어요'
  return `${duration(Math.abs(d))} ${d < 0 ? '빨라져요' : '늦어져요'}`
}

// 그때의 목표 금액이 지금 돈으로 얼마인지
export function presentValue(amount, months) {
  return amount / Math.pow(1 + INFLATION / 100, months / 12)
}

// 1억이 되었을 때 1년·한 달에 벌어오는 돈 (세금 전)
export function earnings(amount, annualPct) {
  const year = amount * (annualPct / 100)
  return { year, month: year / 12 }
}
```

## src/lib/ledger.js
<a id="src-lib-ledger-js"></a>

```js
// 월별 "실제로 넣은 금액" 기록. 기존 checkin(예/아니오)과 별도 키.
const KEY = 'invest-compass:ledger'

export const ym = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`

export function loadLedger() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

// amount: 원 단위. null이면 삭제
export function saveEntry(month, amount) {
  const ledger = loadLedger()
  if (amount == null) delete ledger[month]
  else ledger[month] = { amount: Math.max(0, Math.round(amount)), at: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(ledger))
  } catch {
    // 무시
  }
  return ledger
}

export function lastMonths(n = 12) {
  const out = []
  const d = new Date()
  d.setDate(1)
  for (let i = 0; i < n; i++) {
    out.push(ym(d))
    d.setMonth(d.getMonth() - 1)
  }
  return out.reverse()
}

export function summarizeLedger(ledger, plannedMonthly) {
  const rows = lastMonths(12).map((month) => ({
    month,
    actual: ledger[month]?.amount ?? null,
    planned: plannedMonthly ?? null,
  }))
  const recorded = rows.filter((r) => r.actual != null)
  const total = recorded.reduce((s, r) => s + r.actual, 0)
  const plannedTotal = plannedMonthly ? plannedMonthly * recorded.length : 0

  // 최근 달부터 거꾸로 연속 기록
  let streak = 0
  for (let i = rows.length - 1; i >= 0; i--) {
    if (rows[i].actual != null && rows[i].actual > 0) streak++
    else break
  }

  return {
    rows,
    total,
    plannedTotal,
    months: recorded.length,
    streak,
    rate: plannedTotal ? total / plannedTotal : null,
  }
}
```

## src/lib/liveMarket.js
<a id="src-lib-livemarket-js"></a>

```js
// 매일 자동 갱신되는 코스피 데이터 읽기 (scripts/update-market.mjs가 만든 파일)
//
// 파일은 GitHub 저장소에 저장되므로, 어디에 배포된 앱이든 같은 주소에서 최신 파일을 읽는다.
// 못 읽으면 null을 돌려주고, 앱은 기존 실제 시장 10개로 그대로 동작한다.

const REMOTE =
  'https://raw.githubusercontent.com/seowuk/adventure-design-20234287-invest-compass/main/public/data/market.json'

export const LIVE_SOURCE = {
  name: '금융위원회_지수시세정보 (공공데이터포털)',
  url: 'https://www.data.go.kr/data/15094807/openapi.do',
}

function valid(j) {
  const k = j?.kospi
  return (
    k &&
    k.latest &&
    Number.isFinite(k.latest.close) &&
    Array.isArray(k.monthly) &&
    k.monthly.every((m) => typeof m.month === 'string' && Number.isFinite(m.close))
  )
}

export async function loadLiveMarket() {
  for (const url of [REMOTE, '/data/market.json']) {
    try {
      const res = await fetch(url, { cache: 'no-cache', signal: AbortSignal.timeout(5000) })
      if (!res.ok) continue
      const json = await res.json()
      if (valid(json)) return json
    } catch {
      // 다음 주소로
    }
  }
  return null
}
```

## src/lib/marketHours.js
<a id="src-lib-markethours-js"></a>

```js
// 미국 정규장(현지 09:30~16:00, 뉴욕 시간)을 한국 시간으로
// 미국 서머타임: 3월 둘째 일요일 ~ 11월 첫째 일요일
//   서머타임 중  → 한국 시간 22:30 ~ 다음날 05:00
//   서머타임 아님 → 한국 시간 23:30 ~ 다음날 06:00

function nthSunday(year, month, n) {
  // month: 0=1월
  const first = new Date(Date.UTC(year, month, 1))
  const offset = (7 - first.getUTCDay()) % 7
  return new Date(Date.UTC(year, month, 1 + offset + (n - 1) * 7))
}

export function isUsDst(now = new Date()) {
  const y = now.getUTCFullYear()
  // 뉴욕 새벽 2시 기준으로 바뀌지만, 화면 안내용이라 날짜 단위로 판단한다
  const start = nthSunday(y, 2, 2) // 3월 둘째 일요일
  const end = nthSunday(y, 10, 1) // 11월 첫째 일요일
  return now >= start && now < end
}

export function usHoursKst(now = new Date()) {
  const dst = isUsDst(now)
  return {
    dst,
    text: dst ? '22:30 ~ 다음날 05:00' : '23:30 ~ 다음날 06:00',
    label: dst ? '서머타임 기간' : '서머타임 아닌 기간',
  }
}
```

## src/lib/money.js
<a id="src-lib-money-js"></a>

```js
// 돈 관리 (v6 방식): 거래는 한 번만 적고, 잔액·계획 실행률·이번 달 요약은 거기서 계산한다.
//
// 돈이 있는 곳: cash(생활비 통장) + 목적 6개(비상금·적금·예금·투자·연금저축·경조사비)
// 거래 종류
//   income   수입      : 밖 → cash
//   transfer 모으기·이동: 한 곳 → 다른 곳 (전체 돈은 그대로)
//   expense  쓰기      : 어디서든 → 밖 (분류 필수)
//   refund   환불      : 밖 → 어디로든 (그 분류의 지출을 줄임)
// 잔액 = 처음 잔액 + 들어온 것 − 나간 것
// 금액은 모두 원 단위 정수. 저장 키는 money.html(v6)와 같아서, 거기서 쓴 기록도 그대로 이어진다.

import { loadPlanInput, makePlan } from './plan'

export const KEY = 'invest-compass:v6'
const MIGRATED_FROM = ['invest-compass:budget', 'invest-compass:ledger', 'invest-compass:checkins']

export const CATS = {
  housing: '주거·관리비',
  telecom: '통신·구독',
  insurance: '보험',
  transport: '교통',
  loan: '대출 상환',
  food: '식비',
  living: '생활용품',
  event: '경조사',
  health: '의료·건강',
  fun: '여가·쇼핑',
  etc: '기타',
}
export const FIXED_CATS = ['housing', 'telecom', 'insurance', 'transport', 'loan']
export const VARY_CATS = ['food', 'living', 'event', 'health', 'fun', 'etc']

export const TYPES = { income: '수입', transfer: '모으기·이동', expense: '쓰기', refund: '환불' }
export const KIND = { reserve: '비상금', long: '장기 저축·투자', sinking: '예정 지출 적립' }
const SEEDS = [
  ['emergency', '비상금', 'reserve'],
  ['deposit', '적금', 'long'],
  ['savings', '예금', 'long'],
  ['invest', '투자', 'long'],
  ['pension', '연금저축', 'long'],
  ['event', '경조사비', 'sinking'],
]

// ---------- 날짜·금액 도우미 ----------
const pad = (n) => String(n).padStart(2, '0')
export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
export const ymOf = (date) => date.slice(0, 7)
export const thisYm = () => ymOf(today())
export const endOf = (m) => {
  const [y, n] = m.split('-').map(Number)
  return `${m}-${pad(new Date(y, n, 0).getDate())}`
}
export const shiftMonth = (m, d) => {
  const [y, n] = m.split('-').map(Number)
  const t = new Date(y, n - 1 + d, 1)
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}`
}
export const monthLabel = (m) => `${Number(m.slice(5, 7))}월`
export const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`
const monthOK = (m) => typeof m === 'string' && /^20\d{2}-(0[1-9]|1[0-2])$/.test(m)
const dateOK = (d) => typeof d === 'string' && /^20\d{2}-(0[1-9]|1[0-2])-\d{2}$/.test(d) && d.slice(8) >= '01' && d <= endOf(d.slice(0, 7))
const amtOK = (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e12
export const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2)

// ---------- 데이터 ----------
export function fresh() {
  return {
    version: 6,
    revision: 0,
    updatedAt: new Date().toISOString(),
    startDate: thisYm() + '-01',
    openingCash: 0,
    funds: SEEDS.map(([id, name, kind]) => ({ id, name, kind, opening: 0, target: 0, deadline: '', place: '' })),
    transactions: [],
    plans: {},
    reviews: {},
    archive: {},
    migration: null,
  }
}

const check = (ok, msg) => {
  if (!ok) throw new Error(msg)
}

// 저장·복원 전에 구조를 확인한다 (v6와 같은 규칙: 잘못된 값이 섞이면 저장하지 않는다)
export function validate(d) {
  check(d && d.version === 6 && Number.isSafeInteger(d.revision) && d.revision >= 0, '지원하지 않는 데이터 버전이에요.')
  check(dateOK(d.startDate) && amtOK(d.openingCash), '기준일 또는 시작 잔액이 올바르지 않아요.')
  check(Array.isArray(d.funds) && d.funds.length <= 50, '목적은 50개까지예요.')
  const ids = new Set(['cash'])
  for (const f of d.funds) {
    check(f && /^[a-zA-Z0-9_-]{1,80}$/.test(f.id) && !ids.has(f.id), '목적 이름표가 겹치거나 올바르지 않아요.')
    ids.add(f.id)
    check(typeof f.name === 'string' && f.name.trim() && Object.hasOwn(KIND, f.kind), '목적 이름 또는 유형을 확인하세요.')
    check(amtOK(f.opening) && amtOK(f.target), '목적 잔액 또는 목표를 확인하세요.')
  }
  check(Array.isArray(d.transactions) && d.transactions.length <= 20000, '거래는 20,000개까지예요.')
  const txids = new Set()
  for (const t of d.transactions) {
    check(t && typeof t.id === 'string' && !txids.has(t.id), '거래 번호를 확인하세요.')
    txids.add(t.id)
    check(dateOK(t.date) && t.date >= d.startDate && amtOK(t.amount) && t.amount > 0 && Object.hasOwn(TYPES, t.type), '거래 날짜·종류·금액을 확인하세요.')
    check(typeof t.memo === 'string' && t.memo.length <= 500 && typeof t.category === 'string', '거래 메모·분류를 확인하세요.')
    if (t.type === 'transfer') check(ids.has(t.from) && ids.has(t.to) && t.from !== t.to, '옮기는 곳을 확인하세요.')
    else if (t.type === 'expense') check(ids.has(t.from) && t.to === null && Object.hasOwn(CATS, t.category), '쓴 곳·분류를 확인하세요.')
    else check(t.from === null && ids.has(t.to) && (t.type === 'income' || Object.hasOwn(CATS, t.category)), '받는 곳을 확인하세요.')
  }
  for (const k of ['plans', 'reviews', 'archive']) check(d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]), `${k} 구조를 확인하세요.`)
  for (const [m, p] of Object.entries(d.plans)) {
    check(monthOK(m) && p && amtOK(p.income) && p.funds && p.limits, '월별 계획을 확인하세요.')
    for (const [id, v] of Object.entries(p.funds)) check(id !== 'cash' && ids.has(id) && amtOK(v), '모으기 계획을 확인하세요.')
    for (const [id, v] of Object.entries(p.limits)) check(Object.hasOwn(CATS, id) && amtOK(v), '지출 한도를 확인하세요.')
  }
  return d
}

// 그날까지의 곳별 잔액
export function balances(d, until) {
  const b = { cash: d.openingCash }
  for (const f of d.funds) b[f.id] = f.opening
  if (until < d.startDate) return Object.fromEntries(Object.keys(b).map((k) => [k, 0]))
  for (const t of d.transactions) {
    if (t.date > until) continue
    if (t.from) b[t.from] -= t.amount
    if (t.to) b[t.to] += t.amount
  }
  return b
}

// 한 달 요약 (v6 summary와 같은 계산)
//   net[목적]: 그 달에 목적으로 들어온 돈 − 나간 돈
//   planned / achieved / pending: 모으기 계획 합계 / 계획 안에서 실제로 모은 돈 / 아직 안 모은 돈
//   unassigned: 생활비 잔액에서 아직 안 모은 계획을 뺀 돈 (실제로 써도 되는 돈)
// fallbackFunds: 그 달에 따로 정한 모으기 계획이 없을 때 쓸 금액 (보통 이번 달의 내 계획 금액)
export function summary(d, m, fallbackFunds = null) {
  const ts = d.transactions.filter((t) => ymOf(t.date) === m)
  const net = {}
  const byCat = {}
  let income = 0
  let spent = 0
  let refund = 0
  for (const t of ts) {
    if (t.type === 'income') income += t.amount
    if (t.type === 'expense') {
      spent += t.amount
      byCat[t.category] = (byCat[t.category] || 0) + t.amount
    }
    if (t.type === 'refund') {
      refund += t.amount
      byCat[t.category] = (byCat[t.category] || 0) - t.amount
    }
    if (t.type === 'transfer') {
      if (t.to !== 'cash') net[t.to] = (net[t.to] || 0) + t.amount
      if (t.from !== 'cash') net[t.from] = (net[t.from] || 0) - t.amount
    }
  }
  const own = d.plans[m]
  const hasOwnFunds = own && Object.keys(own.funds || {}).length > 0
  const plan = {
    income: own?.income || 0,
    funds: hasOwnFunds ? own.funds : fallbackFunds || {},
    limits: own?.limits || {},
    fromMyPlan: !hasOwnFunds && Boolean(fallbackFunds && Object.keys(fallbackFunds).length),
  }
  const b = balances(d, endOf(m))
  let planned = 0
  let achieved = 0
  let pending = 0
  for (const f of d.funds) {
    const p = plan.funds[f.id] || 0
    const n = net[f.id] || 0
    planned += p
    achieved += Math.min(p, Math.max(0, n))
    pending += Math.max(0, p - n)
  }
  const saved = Object.values(net).reduce((a, x) => a + Math.max(0, x), 0)
  return {
    ts,
    net,
    income,
    spent: spent - refund,
    byCat,
    plan,
    b,
    planned,
    achieved,
    pending,
    saved,
    unassigned: b.cash - pending,
    total: Object.values(b).reduce((a, x) => a + x, 0),
  }
}

// 목적으로 돈을 모은 달 목록 (홈 계획 카드의 "계획대로 넣은 달")
export function savedMonths(d) {
  const set = new Set()
  for (const t of d.transactions) if (t.type === 'transfer' && t.from === 'cash' && t.to !== 'cash') set.add(ymOf(t.date))
  return [...set].sort()
}

// ---------- 저장 ----------
let lastRaw = null

export function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      lastRaw = raw
      return { data: validate(JSON.parse(raw)), error: '' }
    }
  } catch (e) {
    // 읽지 못한 값은 덮어쓰지 않는다
    return { data: fresh(), error: `저장된 기록을 읽지 못했어요. 덮어쓰지 않았어요. (${e.message})`, blocked: true }
  }
  // 처음이면 예전 가계부·기록을 옮겨 온다
  const migrated = migrateOld()
  if (migrated) {
    const text = JSON.stringify(migrated)
    try {
      localStorage.setItem(KEY, text)
      lastRaw = text
    } catch {
      // 저장이 막혀도 화면에는 보여준다
    }
    return { data: migrated, error: '' }
  }
  return { data: fresh(), error: '' }
}

// 홈·목록 표시용으로 읽기만 한다 (저장하지 않고, 아직 안 옮긴 예전 기록은 옮긴 모습으로 보여준다)
export function peek() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return validate(JSON.parse(raw))
    return migrateOld() || fresh()
  } catch {
    return fresh()
  }
}

// 다른 탭에서 바뀌었으면 저장하지 않는다 (덮어쓰기 방지)
export function save(next) {
  validate(next)
  const now = localStorage.getItem(KEY)
  if (now !== null && lastRaw !== null && now !== lastRaw) {
    throw new Error('다른 탭에서 기록이 바뀌었어요. 새로고침한 뒤 다시 적어 주세요.')
  }
  const out = { ...next, revision: (next.revision || 0) + 1, updatedAt: new Date().toISOString() }
  const text = JSON.stringify(out)
  localStorage.setItem(KEY, text)
  lastRaw = text
  return out
}

// ---------- 내 계획과 연결 ----------
// 계획의 그릇 → 돈 관리의 목적
const BUCKET_TO_FUND = { emergency: 'emergency', savings: 'deposit', isa: 'invest', pension: 'pension' }

// 이번 달 목적별 모으기 금액(원). 비상금이 아직 다 안 찼으면 첫 단계, 다 찼으면 다음 단계 금액
export function planTargets(d = null) {
  const input = loadPlanInput()
  if (!input) return null
  const plan = makePlan({ ...input, monthly: input.monthly * 10_000 })
  const first = plan.phases[0]
  const last = plan.phases[plan.phases.length - 1]
  const emergencyNow = d ? balances(d, today()).emergency || 0 : 0
  const filling = Boolean(first.split.emergency) && emergencyNow < (plan.emergencyNeed || 0)
  const split = (filling ? first : last).split
  const out = {}
  for (const [bucket, amount] of Object.entries(split)) {
    const id = BUCKET_TO_FUND[bucket]
    if (id && amount > 0) out[id] = (out[id] || 0) + Math.round(amount)
  }
  return { funds: out, emergencyNeed: plan.emergencyNeed || 0, monthly: input.monthly * 10_000 }
}

// ---------- 예전 기록 옮기기 ----------
// 예전 가계부(만원 단위)·넣은 금액 기록(원)·이번 달 체크를 거래로 바꾼다. 예전 기록은 지우지 않는다.
//   가계부 수입     → 수입 (그 달 1일)
//   먼저 떼어 둔 돈 → 모으기 (생활비 → 그 목적) + 그 달 계획
//   쓴 돈          → 쓰기 (경조사비는 경조사비 목적에서)
//   넣은 금액 기록  → 가계부에 떼어 둔 돈이 없는 달만, 내 계획의 비율대로 모으기
//   이번 달 체크    → 금액을 알 수 없어 옮기지 않음
export function migrateOld(planSplit = planTargets()?.funds ?? null) {
  const read = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k))
    } catch {
      return null
    }
  }
  const budget = read('invest-compass:budget') || {}
  const ledger = read('invest-compass:ledger') || {}
  const months = [...new Set([...Object.keys(budget), ...Object.keys(ledger)])].filter(monthOK).sort()
  if (!months.length) return null

  const d = fresh()
  d.startDate = months[0] + '-01'
  const toWon = (man) => Math.max(0, Math.round((Number(man) || 0) * 10_000))
  const tx = (date, type, amount, from, to, category, memo) =>
    amount > 0 && d.transactions.push({ id: uid(), date, type, amount, from, to, category, memo })
  const fundIds = new Set(d.funds.map((f) => f.id))
  let count = 0
  let eventBal = 0 // 경조사비 목적에 모인 돈 (모인 만큼만 거기서 빼고, 모자라면 생활비에서)

  for (const m of months) {
    const day = m + '-01'
    const b = budget[m]
    let movedFromBudget = 0
    if (b) {
      let incomeSum = 0
      for (const i of b.income || []) {
        const a = toWon(i.amount)
        incomeSum += a
        if (tx(day, 'income', a, null, 'cash', 'etc', i.type === 'side' ? '부수입' : i.type === 'other' ? '용돈·기타' : '월급')) count++
      }
      const planFunds = {}
      for (const [id, v] of Object.entries(b.alloc || {})) {
        const a = toWon(v)
        if (!fundIds.has(id) || !a) continue
        planFunds[id] = a
        movedFromBudget += a
        if (id === 'event') eventBal += a
        if (tx(day, 'transfer', a, 'cash', id, 'etc', '예전 가계부에서 옮김')) count++
      }
      if (Object.keys(planFunds).length) d.plans[m] = { income: incomeSum, funds: planFunds, limits: {} }
      for (const s of b.spend || []) {
        const cat = s.cat === 'event-spent' ? 'event' : Object.hasOwn(CATS, s.cat) ? s.cat : 'etc'
        const a = toWon(s.amount)
        const from = cat === 'event' && eventBal >= a ? 'event' : 'cash'
        if (from === 'event') eventBal -= a
        if (tx(day, 'expense', a, from, null, cat, s.memo || '')) count++
      }
    }
    // 넣은 금액 기록은 가계부에 떼어 둔 돈이 없는 달만 (같은 돈을 두 번 세지 않게)
    const l = ledger[m]
    const amount = Math.round(Number(l?.amount) || 0)
    if (!movedFromBudget && amount > 0) {
      const split = planSplit && Object.keys(planSplit).length ? planSplit : { deposit: 1 }
      const total = Object.values(split).reduce((a, x) => a + x, 0) || 1
      let left = amount
      const ids = Object.keys(split)
      ids.forEach((id, i) => {
        const part = i === ids.length - 1 ? left : Math.round((amount * split[id]) / total)
        left -= part
        if (tx(day, 'transfer', part, 'cash', id, 'etc', '예전 실행 기록에서 옮김')) count++
      })
    }
  }
  d.migration = {
    at: new Date().toISOString(),
    from: MIGRATED_FROM,
    count,
    note: '예전 가계부와 넣은 금액 기록을 거래로 옮겼어요. 날짜가 없던 기록은 그 달 1일로 넣었어요. 시작 잔액과 금액을 한 번 확인해 주세요.',
  }
  return validate(d)
}
```

## src/lib/month.js
<a id="src-lib-month-js"></a>

```js
// 달 도우미 (회고 등에서 사용)
const pad = (n) => String(n).padStart(2, '0')

export const currentYm = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
export const ymLabel = (ym) => `${Number(ym.slice(5, 7))}월`

// 이번 달 포함 최근 n개월 (오래된 달부터)
export function recentMonths(n = 6) {
  const d = new Date()
  const out = []
  for (let i = n - 1; i >= 0; i--) out.push(currentYm(new Date(d.getFullYear(), d.getMonth() - i, 1)))
  return out
}
```

## src/lib/plan.js
<a id="src-lib-plan-js"></a>

```js
// 예시 계획 (03 기능명세서 FR-18, 신규)
//
// 원칙
//   - "추천"이 아니라 공개된 규칙으로 만든 "예시 계획". 상품 이름 없이 그릇(계좌·상품 종류)까지만
//   - 뼈대는 순서: 비상금 먼저 → 돈을 쓸 시기에 맞는 그릇
//   - "쓸 돈"은 연금저축에 넣지 않는다 (55세 전에 꺼내면 불이익)
//   - 수익률은 약속이 아니라 가정. 화면에 그대로 밝힌다

import { diagnose } from './diagnosis'
import { classifyFunds } from './accounts'
import { QUESTIONS } from '../data/questions'

export const PLAN_KEY = 'invest-compass:plan'

// 이 기기에 저장된 계획 조건 (없거나 깨졌으면 null)
export function loadPlanInput() {
  try {
    const v = JSON.parse(localStorage.getItem(PLAN_KEY))
    return v && typeof v.monthly === 'number' ? v : null
  } catch {
    return null
  }
}

export const MONTHLY_PRESETS = [30, 50, 70, 100, 150, 200] // 만원

export const PURPOSES = [
  { key: 'short', label: '3년 안에 쓸 돈', sub: '여행, 차, 이사' },
  { key: 'mid', label: '3~10년 뒤 쓸 돈', sub: '결혼, 전세' },
  { key: 'retire', label: '노후 자금', sub: '55세 이후' },
]

export const CUSHIONS = [
  { key: 'none', label: '없어요' },
  { key: 'some', label: '조금 있어요' },
  { key: 'enough', label: '3개월치 이상' },
]

export const TAXES = [
  { key: 'yes', label: '해요' },
  { key: 'no', label: '안 해요' },
]

export const STYLES = [
  { key: 'stable', label: '안정형' },
  { key: 'balanced', label: '중립형' },
  { key: 'active', label: '적극형' },
]

// 비상금 목표: 생활비 3개월치. 생활비를 묻지 않으므로 예시로 월 100만원 기준
export const EMERGENCY = { none: 3_000_000, some: 1_500_000, enough: 0 }
export const EMERGENCY_SHARE = 0.5 // 비상금을 채우는 동안 매달 저축액의 절반

// 투자 그릇 안에서 지수 ETF(주식형) 비중
export const STOCK_RATIO = { stable: 0.3, balanced: 0.6, active: 0.8 }

// 수익률 가정 (연 %)
export const RATE = { parking: 2, savings: 3 * (1 - 0.154), stock: 6, bond: 3 }
// 금감원 공시가 들어오면 적금 금리를 이번 달 은행 평균으로 (lib/rates.js)
export function setPlanSavingsGross(gross) {
  RATE.savings = gross * (1 - 0.154)
}
export const investRate = (style) => STOCK_RATIO[style] * RATE.stock + (1 - STOCK_RATIO[style]) * RATE.bond

export const PENSION_MONTHLY_CAP = 500_000 // 연 600만원 세액공제 한도
export const DEDUCTION = { low: 0.132, high: 0.165 } // 총급여 5,500만원 초과 / 이하

export const BUCKETS = {
  emergency: { name: '비상금', where: '파킹통장·CMA', color: '#9AA0BF' },
  savings: { name: '적금·예금', where: '은행 적금·예금', color: '#9FB4FF' },
  isa: { name: 'ISA', where: 'ISA 중개형 계좌', color: '#3346F5' },
  pension: { name: '연금저축', where: '연금저축 계좌', color: '#8B5CF6' },
}

// 진단·자금 성격 답으로 기본값 채우기
export function defaultsFrom(answers, funds) {
  const out = { cushion: 'none', purpose: 'mid', tax: 'yes', style: 'balanced', from: [] }
  if (answers) {
    const idx = (id) => QUESTIONS.findIndex((q) => q.id === id)
    const cushion = answers[idx('cushion')]
    if (cushion != null) {
      out.cushion = cushion <= 1 ? 'none' : cushion === 2 ? 'some' : 'enough'
      out.from.push('cushion')
    }
    const horizon = answers[idx('horizon')]
    if (horizon != null) {
      out.purpose = horizon <= 2 ? 'short' : horizon === 3 ? 'mid' : 'retire'
      out.from.push('purpose')
    }
    out.style = diagnose(answers).type
    out.from.push('style')
  }
  if (funds) {
    const f = classifyFunds(funds)
    out.purpose = f.type === 'free' ? 'short' : f.type === 'mid' ? 'mid' : 'retire'
    out.tax = f.deduction ? 'yes' : 'no'
    if (!out.from.includes('purpose')) out.from.push('purpose')
    out.from.push('tax')
  }
  return out
}

// 매달 저축액을 그릇별로 나누는 비율 (비상금을 다 채운 뒤)
function mainSplit(monthly, { purpose, tax, style }) {
  if (purpose === 'short') return { savings: monthly }
  if (purpose === 'mid') {
    const savingsShare = { stable: 0.5, balanced: 0.3, active: 0.1 }[style]
    return { savings: monthly * savingsShare, isa: monthly * (1 - savingsShare) }
  }
  // 노후: 연말정산을 하면 연금저축 먼저(세액공제 한도까지), 나머지는 ISA
  if (tax === 'yes') {
    const pension = Math.min(monthly, PENSION_MONTHLY_CAP)
    return monthly > pension ? { pension, isa: monthly - pension } : { pension }
  }
  return { isa: monthly }
}

function scale(split, factor) {
  return Object.fromEntries(Object.entries(split).map(([k, v]) => [k, v * factor]))
}

/**
 * @param {{ monthly: number, cushion: string, purpose: string, tax: string, style: string }} input
 */
export function makePlan(input) {
  const { monthly, cushion, style } = input
  const need = EMERGENCY[cushion]
  const main = mainSplit(monthly, input)

  const phases = []
  if (need > 0) {
    const toEmergency = monthly * EMERGENCY_SHARE
    const months = Math.ceil(need / toEmergency)
    phases.push({ label: `처음 ${months}개월`, months, split: { emergency: toEmergency, ...scale(main, 1 - EMERGENCY_SHARE) } })
  }
  phases.push({ label: phases.length ? '그다음부터' : '매달', months: Infinity, split: main })

  // 1억까지: 비상금을 뺀 목표 그릇만 센다
  const rates = { savings: RATE.savings, isa: investRate(style), pension: investRate(style) }
  const monthsTo1eok = simulate(phases, rates, 100_000_000)
  const shifted = (d) => ({ ...rates, isa: rates.isa + d, pension: rates.pension + d })
  const fast = simulate(phases, shifted(RANGE), 100_000_000)
  const slow = simulate(phases, shifted(-RANGE), 100_000_000)

  const pensionMonthly = main.pension ?? 0
  const refund = pensionMonthly
    ? { low: pensionMonthly * 12 * DEDUCTION.low, high: pensionMonthly * 12 * DEDUCTION.high }
    : null

  // 목표 시기 안에 1억이 안 되면, 그 시기에 모이는 돈을 대신 보여준다
  const horizon = HORIZON[input.purpose]
  const atHorizon = horizon && monthsTo1eok > horizon ? balanceAt(phases, rates, horizon) : null

  return { phases, months: monthsTo1eok, fast, slow, refund, stockRatio: STOCK_RATIO[style], emergencyNeed: need, horizon, atHorizon }
}

export const HORIZON = { short: 36, mid: 120, retire: null }
export const RANGE = 2 // 빠르면·늦으면: 투자 그릇 수익률 ±2%p
export const APP_URL = 'seowuk.github.io/invest-compass'

function balanceAt(phases, rates, months) {
  const bal = { savings: 0, isa: 0, pension: 0 }
  const mr = Object.fromEntries(Object.entries(rates).map(([k, r]) => [k, Math.pow(1 + r / 100, 1 / 12) - 1]))
  let pi = 0
  let left = phases[0].months
  for (let m = 1; m <= months; m++) {
    const split = phases[pi].split
    for (const k of Object.keys(bal)) bal[k] = bal[k] * (1 + mr[k]) + (split[k] ?? 0)
    left -= 1
    if (left <= 0 && pi < phases.length - 1) {
      pi += 1
      left = phases[pi].months
    }
  }
  return bal.savings + bal.isa + bal.pension
}

function simulate(phases, rates, target) {
  const bal = { savings: 0, isa: 0, pension: 0 }
  const mr = Object.fromEntries(Object.entries(rates).map(([k, r]) => [k, Math.pow(1 + r / 100, 1 / 12) - 1]))
  let pi = 0
  let left = phases[0].months
  for (let m = 1; m <= 1200; m++) {
    const split = phases[pi].split
    for (const k of Object.keys(bal)) bal[k] = bal[k] * (1 + mr[k]) + (split[k] ?? 0)
    if (bal.savings + bal.isa + bal.pension >= target) return m
    left -= 1
    if (left <= 0 && pi < phases.length - 1) {
      pi += 1
      left = phases[pi].months
    }
  }
  return Infinity
}

// 3년 안에 1억을 모으려면 매달 얼마가 필요한지 (적금 기준)
export function monthlyNeeded(target, months, annualPct) {
  const r = Math.pow(1 + annualPct / 100, 1 / 12) - 1
  return (target * r) / (Math.pow(1 + r, months) - 1)
}

export const RULES = [
  '비상금이 생활비 3개월치(예시 300만원)가 될 때까지, 매달 저축액의 절반을 비상금에 넣어요',
  '3년 안에 쓸 돈은 떨어져도 기다릴 시간이 없어서, 원금이 지켜지는 적금·예금에 넣어요',
  '3~10년 뒤 쓸 돈은 세금 혜택이 있는 ISA를 중심으로, 성향이 조심스러울수록 적금 비중을 늘려요 (안정 5 : 5, 중립 3 : 7, 적극 1 : 9)',
  '노후 자금은 연말정산을 한다면 세액공제가 되는 연금저축에 월 50만원까지, 나머지는 ISA에 넣어요',
  '연금저축은 55세 전에 꺼내면 불이익이 커서, 그 전에 쓸 돈에는 넣지 않아요',
  'ISA·연금저축 안에서는 성향에 따라 넓은 지수 ETF와 채권형을 나눠요 (안정 3 : 7, 중립 6 : 4, 적극 8 : 2)',
]

// ---------- 한 장 요약 (화면 카드와 저장 이미지가 같은 내용을 쓴다) ----------

const won = (v) => `${Math.round(v / 1e4).toLocaleString('ko-KR')}만원`

function dur(months) {
  if (!Number.isFinite(months)) return '100년 넘게'
  const y = Math.floor(months / 12)
  const m = months % 12
  return y === 0 ? `${m}개월` : m === 0 ? `${y}년` : `${y}년 ${m}개월`
}

const ORDER = ['emergency', 'savings', 'isa', 'pension']

export function summarize(plan, input) {
  const first = plan.phases[0]
  const last = plan.phases[plan.phases.length - 1]
  const hasEmergency = Boolean(first.split.emergency)
  const ratio = Math.round(plan.stockRatio * 100)

  const line = {
    emergency: `처음 ${first.months}개월, ${won(plan.emergencyNeed)} 채우면 끝`,
    savings: '원금이 지켜지는 곳',
    isa: `세금 혜택 · 지수 ETF ${ratio} : 채권형 ${100 - ratio}`,
    pension: '연말정산 때 최대 16.5% 돌려받기',
  }

  const steps = ORDER.filter((k) => (k === 'emergency' ? hasEmergency : last.split[k] > 0)).map((k) => ({
    key: k,
    name: k === 'emergency' ? '비상금 먼저' : BUCKETS[k].name,
    where: BUCKETS[k].where,
    amount: k === 'emergency' ? first.split.emergency : last.split[k],
    line: line[k],
    color: BUCKETS[k].color,
  }))

  let outcome
  if (plan.atHorizon) {
    outcome = {
      label: `${plan.horizon / 12}년 뒤 모이는 돈`,
      big: `약 ${won(Math.round(plan.atHorizon / 1e5) * 1e5)}`,
      sub: `1억까지는 약 ${dur(plan.months)}`,
    }
  } else {
    outcome = {
      label: '이대로면 1억까지',
      big: `약 ${dur(plan.months)}`,
      sub: plan.fast === plan.slow ? '원금이 지켜지는 적금 기준' : `빠르면 ${dur(plan.fast)} · 늦으면 ${dur(plan.slow)}`,
    }
  }

  return {
    title: `매달 ${input.monthly}만원`,
    steps,
    note: hasEmergency ? '2단계부터는 비상금을 다 채운 뒤 금액이에요' : null,
    outcome,
    monthsValue: plan.atHorizon ? null : plan.months,
  }
}
```

## src/lib/planImage.js
<a id="src-lib-planimage-js"></a>

```js
// 한 장 요약을 인스타 스토리 크기(1080×1920) 이미지로 그린다
// 외부 라이브러리 없이 캔버스로 직접 그려서 어떤 환경에서도 같은 모양이 나온다
import { APP_URL } from './plan'

const W = 1080
const H = 1920
const FONT = `'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif`
const f = (size, weight = 700) => `${weight} ${size}px ${FONT}`

function round(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function compass(ctx, cx, cy, r) {
  ctx.fillStyle = '#3346F5'
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()
  const a = (35 * Math.PI) / 180
  const pt = (dx, dy) => [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]
  const L = r * 0.66
  const w = r * 0.16
  ctx.fillStyle = '#FFD84D'
  ctx.beginPath()
  ctx.moveTo(...pt(0, -L)); ctx.lineTo(...pt(w, 0)); ctx.lineTo(...pt(-w, 0)); ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.moveTo(...pt(0, L)); ctx.lineTo(...pt(w, 0)); ctx.lineTo(...pt(-w, 0)); ctx.fill()
  ctx.fillStyle = '#14172B'
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2)
  ctx.fill()
}

export async function drawPlanImage(summary) {
  if (document.fonts?.ready) await document.fonts.ready
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')

  // 배경: 남색 + 은은한 빛
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#14172B')
  bg.addColorStop(1, '#22264A')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  const glow = (x, y, r, color) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  }
  glow(180, 160, 520, 'rgba(51,70,245,0.35)')
  glow(940, 1700, 560, 'rgba(139,92,246,0.25)')

  const X = 90
  // 머리
  compass(ctx, X + 26, 150, 26)
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = f(34)
  ctx.textBaseline = 'middle'
  ctx.fillText('투자 나침반', X + 70, 152)

  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#9FB4FF'
  ctx.font = f(64, 800)
  ctx.fillText(summary.title, X, 300)
  ctx.fillStyle = '#FFFFFF'
  ctx.font = f(92, 800)
  ctx.fillText('나만의 자금 계획', X, 410)

  // 단계 카드 + 결과를 머리와 바닥 사이 가운데에 모은다
  const n = summary.steps.length
  const gap = 26
  const ch = 232
  const noteH = summary.note ? 48 : 0
  const outGap = 60
  const outH = 250
  const block = n * ch + (n - 1) * gap + noteH + outGap + outH
  const areaTop = 480
  const areaBottom = H - 150
  const top = areaTop + Math.max(0, (areaBottom - areaTop - block) / 2)
  summary.steps.forEach((s, i) => {
    const y = top + i * (ch + gap)
    ctx.fillStyle = 'rgba(255,255,255,0.07)'
    round(ctx, X, y, W - X * 2, ch, 36)
    ctx.fill()
    ctx.fillStyle = s.color
    round(ctx, X, y, 12, ch, 6)
    ctx.fill()
    // 번호
    ctx.fillStyle = s.color
    ctx.beginPath()
    ctx.arc(X + 92, y + ch / 2, 44, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = s.key === 'savings' ? '#14172B' : '#FFFFFF'
    ctx.font = f(48, 800)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(i + 1), X + 92, y + ch / 2 + 2)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    // 글
    const tx = X + 168
    ctx.fillStyle = '#FFFFFF'
    ctx.font = f(50, 800)
    ctx.fillText(s.name, tx, y + ch / 2 - 30)
    ctx.fillStyle = '#FFD84D'
    ctx.font = f(50, 800)
    ctx.textAlign = 'right'
    ctx.fillText(`${Math.round(s.amount / 1e4).toLocaleString('ko-KR')}만원`, W - X - 40, y + ch / 2 - 30)
    ctx.textAlign = 'left'
    ctx.fillStyle = 'rgba(255,255,255,0.62)'
    ctx.font = f(32, 600)
    ctx.fillText(s.where, tx, y + ch / 2 + 20)
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.font = f(34, 600)
    ctx.fillText(s.line, tx, y + ch / 2 + 68)
  })

  let y = top + n * ch + (n - 1) * gap
  if (summary.note) {
    ctx.fillStyle = 'rgba(255,255,255,0.55)'
    ctx.font = f(28, 500)
    ctx.fillText(summary.note, X + 8, y + 40)
    y += noteH
  }

  // 결과
  const oy = y + outGap
  ctx.fillStyle = 'rgba(255,216,77,0.12)'
  round(ctx, X, oy, W - X * 2, 250, 40)
  ctx.fill()
  ctx.fillStyle = '#9FB4FF'
  ctx.font = f(38, 700)
  ctx.fillText(summary.outcome.label, X + 50, oy + 70)
  ctx.fillStyle = '#FFFFFF'
  ctx.font = f(96, 800)
  ctx.fillText(summary.outcome.big, X + 46, oy + 170)
  ctx.fillStyle = 'rgba(255,255,255,0.72)'
  ctx.font = f(32, 600)
  ctx.fillText(summary.outcome.sub, X + 50, oy + 222)

  // 바닥
  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  ctx.font = f(28, 500)
  ctx.textAlign = 'center'
  ctx.fillText(`예시 계획 · 투자 자문 아님 · ${APP_URL}`, W / 2, H - 70)
  ctx.textAlign = 'left'

  return new Promise((res) => c.toBlob(res, 'image/png'))
}

// 폰에서는 공유 창(인스타 등), 안 되면 파일로 저장
export async function savePlanImage(summary) {
  const blob = await drawPlanImage(summary)
  if (!blob) throw new Error('image')
  const file = new File([blob], '투자나침반_내계획.png', { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: '나만의 자금 계획' })
      return 'shared'
    } catch (e) {
      if (e?.name === 'AbortError') return 'cancelled'
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
  return 'downloaded'
}
```

## src/lib/portfolio.js
<a id="src-lib-portfolio-js"></a>

```js
// 내 투자 구성 점검: 지수·자산군 비중을 저장하고, 겹침·쏠림·환율을 점검하고, 과거로 적립해 본다
import { CLASSES, GROUPS, SERIES, YEARS, classOf } from '../data/portfolio'

const KEY = 'invest-compass:portfolio'
export const emptyPortfolio = () => ({ version: 1, holdings: [], fee: 0.2, monthly: 50, start: 2010 })

const valid = (d) =>
  d &&
  d.version === 1 &&
  Array.isArray(d.holdings) &&
  d.holdings.length <= 20 &&
  d.holdings.every((h) => classOf(h.cls) && Number.isFinite(h.weight) && h.weight >= 0 && h.weight <= 100)

export function loadPortfolio() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null')
    return valid(d) ? { ...emptyPortfolio(), ...d } : emptyPortfolio()
  } catch {
    return emptyPortfolio()
  }
}

export function savePortfolio(d) {
  try {
    localStorage.setItem(KEY, JSON.stringify(d))
  } catch {
    // 저장이 막혀도 화면에는 반영
  }
}

export function search(q) {
  const t = q.trim().toLowerCase()
  if (!t) return CLASSES
  return CLASSES.filter((c) => [c.name, c.alias, c.desc, GROUPS[c.group]].join(' ').toLowerCase().includes(t))
}

const pct = (x) => Math.round(x)

// 점검: 사라·팔라가 아니라, 결정 전에 알아야 할 것만 짚는다
export function checks(holdings) {
  const hs = holdings.filter((h) => h.weight > 0)
  if (!hs.length) return []
  const total = hs.reduce((a, h) => a + h.weight, 0)
  const w = (h) => (h.weight / total) * 100
  const byCls = {}
  const byGroup = {}
  let fxShare = 0
  for (const h of hs) {
    const c = classOf(h.cls)
    byCls[h.cls] = (byCls[h.cls] || 0) + w(h)
    byGroup[c.group] = (byGroup[c.group] || 0) + w(h)
    if (c.fx) fxShare += w(h)
  }
  const out = []
  if (Math.round(total) !== 100) out.push({ lv: 'note', t: `비중 합계가 ${pct(total)}%예요`, b: '100%가 되게 맞추면 계산이 정확해져요. 지금은 비율대로 환산해서 계산해요.' })
  if (byCls.sp500 && byCls.ndx)
    out.push({ lv: 'note', t: 'S&P 500과 나스닥 100이 함께 있어요', b: '나스닥 100의 큰 기업은 대부분 S&P 500에도 들어 있어요. 미국 대형 기술주 비중이 생각보다 높아질 수 있어요.' })
  if (byCls.world && (byCls.sp500 || byCls.ndx))
    out.push({ lv: 'note', t: 'MSCI World와 미국 지수가 함께 있어요', b: 'MSCI World도 미국 주식이 70% 안팎이라, 합치면 미국 비중이 생각보다 커져요.' })
  const top = Object.entries(byCls).sort((a, b) => b[1] - a[1])[0]
  if (top && top[1] > 70 && classOf(top[0]).group !== 'cash')
    out.push({
      lv: 'note',
      t: `${classOf(top[0]).name} 한 곳에 ${pct(top[1])}%`,
      b: '틀린 건 아니지만, 한 시장이 몇 년씩 제자리였던 때도 있었어요. 미국은 2000년 고점을 2013년 무렵에야 넘었고, 한국은 2011~2016년 "박스피"가 있었어요.',
    })
  if (byGroup.theme > 20)
    out.push({ lv: 'warn', t: `테마·업종 비중 ${pct(byGroup.theme)}%`, b: '업종 하나에 모으면 좋을 때와 나쁠 때 차이가 매우 커요. 전체 중 작은 몫으로 두면 흔들림이 줄어요.' })
  if (byGroup.lev)
    out.push({ lv: 'warn', t: `레버리지·인버스 ${pct(byGroup.lev)}%`, b: '매일의 수익률을 배로 따라가서, 오르내림을 반복하면 지수가 제자리여도 손실이 날 수 있어요. 오래 모으는 방식과는 맞지 않아요.' })
  const stock = (byGroup.equity || 0) + (byGroup.theme || 0) + (byGroup.lev || 0)
  if (stock >= 99)
    out.push({ lv: 'note', t: '전부 주식이에요', b: '떨어질 때 받쳐줄 채권·현금성 몫이 없어요. 모의투자에서 하락장을 버텼는지 떠올려 보고 정하세요.' })
  if (fxShare >= 50)
    out.push({
      lv: 'note',
      t: `환율 영향을 받는 몫 ${pct(fxShare)}%`,
      b: '해외 자산을 원화로 사면 지수와 환율이 함께 움직여요. 원화가 강해지면(환율 하락) 지수가 올라도 원화 수익이 줄 수 있어요. 환헤지 상품은 이 영향을 줄이는 대신 비용이 들어요.',
    })
  if (!out.length) out.push({ lv: 'ok', t: '크게 걸리는 곳이 없어요', b: '비중을 정했다면, 같은 지수를 따르는 상품끼리는 총보수와 거래량을 비교해서 고르면 돼요.' })
  return out
}

// 과거로 적립 체험: 매달 같은 금액, 연간 수익률을 달마다 나눠 적용, 보수는 매달 차감
// 실제 데이터가 있는 자산만 계산하고, 나머지는 skipped로 알려준다
export function simulate(holdings, monthlyWon, startYear, feePct) {
  const hs = holdings.filter((h) => h.weight > 0 && classOf(h.cls).series)
  const skipped = holdings.filter((h) => h.weight > 0 && !classOf(h.cls).series)
  const total = hs.reduce((a, h) => a + h.weight, 0)
  if (!hs.length || !total || !monthlyWon) return { result: null, skipped }
  // 데이터가 없는 자산의 몫을 다른 자산에 몰아 넣지 않는다: 데이터가 있는 몫의 돈만 계산
  const all = holdings.filter((h) => h.weight > 0).reduce((a, h) => a + h.weight, 0)
  const coverage = total / all
  const monthlyIn = monthlyWon * coverage
  const years = YEARS.filter((y) => y >= startYear)
  const vals = hs.map(() => 0)
  const noFee = hs.map(() => 0)
  let paid = 0
  let idx = 1
  let peak = 1
  let mdd = 0
  let worst = null
  const rows = []
  for (const y of years) {
    const yi = YEARS.indexOf(y)
    let yr = 0
    hs.forEach((h, i) => {
      const r = SERIES[classOf(h.cls).series][yi] / 100
      const share = h.weight / total
      const mr = Math.pow(1 + r, 1 / 12) - 1
      const fee = feePct / 100 / 12
      yr += share * r
      for (let m = 0; m < 12; m++) {
        vals[i] = vals[i] * (1 + mr - fee) + monthlyIn * share
        noFee[i] = noFee[i] * (1 + mr) + monthlyIn * share
      }
    })
    paid += monthlyIn * 12
    idx *= 1 + yr
    peak = Math.max(peak, idx)
    mdd = Math.min(mdd, idx / peak - 1)
    if (!worst || yr < worst.r) worst = { y, r: yr }
    rows.push({ y, r: yr, value: vals.reduce((a, b) => a + b, 0) })
  }
  const value = vals.reduce((a, b) => a + b, 0)
  return {
    result: { years: years.length, paid, value, noFee: noFee.reduce((a, b) => a + b, 0), worst, mdd, rows, coverage, monthlyIn },
    skipped,
  }
}

// 이번 달 투자 금액을 비중대로 (자산군 이름만, 상품 이름 없음)
export function split(amountWon, holdings) {
  const hs = holdings.filter((h) => h.weight > 0)
  const total = hs.reduce((a, h) => a + h.weight, 0)
  if (!total || !amountWon) return []
  return hs.map((h) => ({ name: classOf(h.cls).name, amount: Math.round((amountWon * h.weight) / total / 1000) * 1000 }))
}
```

## src/lib/rates.js
<a id="src-lib-rates-js"></a>

```js
// 이번 달 예적금 금리 (scripts/update-rates.mjs가 만든 파일, 상품 이름 없이 시장 통계만)
//
// 불러오면 앱 계산(1억 기간, 자금 계획)의 적금 금리를 "연 3% 가정" 대신
// 이번 달 은행 12개월 적금 평균 기본금리로 바꾼다. 못 불러오면 연 3% 가정 그대로.
import { setSavingsGross } from './goal'
import { setPlanSavingsGross } from './plan'

const REMOTE =
  'https://raw.githubusercontent.com/seowuk/adventure-design-20234287-invest-compass/main/public/data/rates.json'

export const RATES_SOURCE = { name: '금융감독원 금융상품 한눈에', url: 'https://finlife.fss.or.kr' }
export const DEFAULT_SAVINGS = 3

let info = { gross: DEFAULT_SAVINGS, live: null }

// 화면 문구용: { gross: 연 금리(세전), live: { month: '2026년 11월', n } | null }
export const savingsInfo = () => info

export const monthLabel = (yyyymm) =>
  yyyymm && /^\d{6}$/.test(String(yyyymm)) ? `${String(yyyymm).slice(0, 4)}년 ${Number(String(yyyymm).slice(4))}월` : ''

function valid(j) {
  const b = j?.saving12?.bank
  return b && Number.isFinite(b.base?.avg) && b.base.avg > 0 && b.base.avg < 20
}

export async function loadRates() {
  for (const url of [REMOTE, '/data/rates.json']) {
    try {
      const res = await fetch(url, { cache: 'no-cache', signal: AbortSignal.timeout(5000) })
      if (!res.ok) continue
      const json = await res.json()
      if (valid(json)) return json
    } catch {
      // 다음 주소로
    }
  }
  return null
}

export function applyRates(r) {
  if (!valid(r)) return
  const gross = r.saving12.bank.base.avg
  info = { gross, live: { month: monthLabel(r.dclsMonth), n: r.saving12.bank.n } }
  setSavingsGross(gross)
  setPlanSavingsGross(gross)
}

// 정액적립식 적금 이자 (단리): 매달 같은 금액, 첫 달 돈은 n개월, 마지막 달 돈은 1개월 이자
export function savingMaturity(monthlyWon, months, annualPct) {
  const principal = monthlyWon * months
  const interest = monthlyWon * (annualPct / 100) * ((months * (months + 1)) / 2) / 12
  const tax = Math.floor(interest * 0.154)
  return { principal, interest: Math.floor(interest), tax, receive: principal + Math.floor(interest) - tax }
}
```

## src/lib/retro.js
<a id="src-lib-retro-js"></a>

```js
// 월말 한 줄 회고: { '2026-11': { good, change, at } }
const KEY = 'invest-compass:retro'

export function loadRetro() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  } catch {
    return {}
  }
}

// 두 칸 모두 비면 그 달 기록을 지운다
export function saveRetro(ym, good, change) {
  const all = loadRetro()
  if (!good.trim() && !change.trim()) delete all[ym]
  else all[ym] = { good: good.trim(), change: change.trim(), at: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    // 저장이 막혀도 화면에는 반영
  }
  return all
}
```

## src/lib/review.js
<a id="src-lib-review-js"></a>

```js
// "유튜브에서 본 그 종목, 사도 될까?"에 종목 대신 '기준'으로 답한다.
// 사라/팔아라 는 절대 쓰지 않는다. 쏠림·비용·설명 가능 여부·구조만 짚는다.
const KEY = 'invest-compass:review'

export const TYPES = [
  { id: 'etf-broad', name: '넓은 지수 ETF', hint: '코스피200·S&P500·전세계 같은 시장 전체' , feeTypical: 0.3 },
  { id: 'etf-sector', name: '테마·섹터 ETF', hint: '반도체·2차전지·AI처럼 한 분야', feeTypical: 0.6 },
  { id: 'etf-bond', name: '채권형 ETF·예금', hint: '국채·회사채·단기채, 예적금', feeTypical: 0.2 },
  { id: 'stock', name: '개별 주식', hint: '한 회사', feeTypical: 0 },
  { id: 'fund', name: '펀드', hint: '운용사가 굴리는 상품', feeTypical: 1.2 },
  { id: 'crypto', name: '가상자산', hint: '', feeTypical: 0 },
  { id: 'other', name: '잘 모르겠음', hint: '', feeTypical: 0 },
]

export const SOURCES = [
  { id: 'self', name: '직접 찾아봄' },
  { id: 'video', name: '유튜브·SNS' },
  { id: 'friend', name: '지인 추천' },
  { id: 'news', name: '뉴스·기사' },
]

export const emptyHolding = () => ({
  id: Math.random().toString(36).slice(2, 8),
  name: '',
  type: 'etf-broad',
  weight: '',   // %
  fee: '',      // 연 %, 모르면 빈칸
  source: 'self',
  canExplain: null, // true/false/null
})

export function loadHoldings() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export function saveHoldings(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // 무시
  }
}

const LEVERAGE = /레버리지|인버스|곱버스|2x|3x|ultra|bull|bear/i
const num = (v) => (v === '' || v == null ? null : Number(String(v).replace(/[^\d.]/g, '')))

// 반환: { score: 'calm'|'look'|'stop', notes: [{ level, title, body, rule }] }
export function review(holdings) {
  const items = holdings.filter((h) => h.name.trim())
  const notes = []
  if (!items.length) return { score: null, notes }

  const weights = items.map((h) => num(h.weight) ?? 0)
  const totalW = weights.reduce((a, b) => a + b, 0)
  const share = (i) => (totalW > 0 ? (weights[i] / totalW) * 100 : 100 / items.length)

  // 1. 쏠림
  items.forEach((h, i) => {
    const s = share(i)
    if (h.type === 'stock' && s >= 30) {
      notes.push({ level: 'warn', title: `${h.name} 한 회사에 ${Math.round(s)}%`,
        body: '한 회사의 사정(실적·사고·규제)이 전체 결과를 흔들어요. 처음이라면 한 종목은 10% 안쪽처럼 작은 몫으로 두면 흔들림이 줄어요.',
        rule: '단일 종목 ≥30%' })
    } else if (h.type !== 'etf-bond' && s >= 60) {
      notes.push({ level: 'note', title: `${h.name}이(가) ${Math.round(s)}%`,
        body: '넓은 지수 ETF라면 큰 문제는 아니지만, 그 지수가 어떤 나라·어떤 통화인지 한 번 더 확인하세요.',
        rule: '단일 항목 ≥60%' })
    }
  })

  // 2. 개별 주식 합계
  const stockShare = items.reduce((s, h, i) => s + (h.type === 'stock' ? share(i) : 0), 0)
  if (stockShare > 30) {
    notes.push({ level: 'warn', title: `개별 주식이 전체의 ${Math.round(stockShare)}%`,
      body: '이 앱의 예시 계획은 "넓은 지수 ETF + 채권형"이 바탕이에요. 개별 주식은 그 위에 얹는 작은 몫으로 두면 흔들림이 줄어요.',
      rule: '개별 주식 합 >30%' })
  }

  // 3. 쿠션 없음
  const hasCushion = items.some((h) => h.type === 'etf-bond')
  if (!hasCushion && items.length >= 2) {
    notes.push({ level: 'note', title: '떨어질 때 받쳐줄 몫이 없어요',
      body: '채권형이나 예적금 몫이 0이면 하락장에서 전부 같이 내려가요. 모의투자에서 -18% 때 어떻게 했는지 떠올려 보세요.',
      rule: '채권·예금 0%' })
  }

  // 4. 비용
  items.forEach((h) => {
    const fee = num(h.fee)
    const t = TYPES.find((x) => x.id === h.type)
    if (fee == null || !t) return
    if (h.type === 'etf-broad' && fee > 0.5) {
      notes.push({ level: 'warn', title: `${h.name} 총보수 ${fee}%`,
        body: '같은 지수를 따르는 ETF는 내용이 거의 같아요. 보수만 다른 경우가 많으니 증권사 앱에서 같은 지수 ETF를 보수 순으로 나란히 비교해 보세요.',
        rule: '넓은 지수 ETF 보수 >0.5%' })
    } else if (h.type === 'etf-sector' && fee > 1) {
      notes.push({ level: 'note', title: `${h.name} 총보수 ${fee}%`,
        body: '테마 ETF는 보수가 높은 편이에요. 연 7%로 10년을 굴린다고 하면 보수 1%는 최종 금액의 9% 가까이, 불어난 돈의 18% 가까이를 가져가요.',
        rule: '테마 ETF 보수 >1%' })
    } else if (h.type === 'fund' && fee > 1.5) {
      notes.push({ level: 'note', title: `${h.name} 보수 ${fee}%`,
        body: '같은 자산을 담는 ETF가 있는지 확인해 보세요. 보통 보수가 더 낮아요.',
        rule: '펀드 보수 >1.5%' })
    }
  })

  // 5. 구조 (레버리지·인버스)
  items.forEach((h) => {
    if (LEVERAGE.test(h.name)) {
      notes.push({ level: 'warn', title: `${h.name}: 레버리지·인버스 구조`,
        body: '매일 수익률을 배로 따라가기 때문에 오래 들고 있으면 지수와 다르게 움직여요(변동성 끌림). 길게 모으는 계획과는 맞지 않는 도구예요.',
        rule: '이름에 레버리지/인버스' })
    }
  })

  // 6. 설명 가능 여부 · 출처
  items.forEach((h) => {
    if (h.canExplain === false) {
      const fromVideo = h.source === 'video' || h.source === 'friend'
      notes.push({ level: fromVideo ? 'warn' : 'note',
        title: `${h.name}: 한 줄로 설명이 안 돼요`,
        body: fromVideo
          ? '남이 골라준 것을 내가 설명 못 하면, 떨어졌을 때 왜 들고 있어야 하는지도 몰라요. 이게 뭘 담는지 한 줄로 적을 수 있을 때까지는 금액을 늘리지 않는 게 안전해요.'
          : '"이건 ___를 담는 ___이다"를 적어 보세요. 공부 탭의 용어 46개로 대부분 채울 수 있어요.',
        rule: '설명 불가' })
    }
  })

  // 7. 개수
  if (items.length > 8) {
    notes.push({ level: 'note', title: `${items.length}개는 따라가기 벅차요`,
      body: '처음에는 3~5개 안쪽이 관리돼요. 넓은 지수 ETF 하나가 이미 수백 개 회사를 담고 있어요.',
      rule: '항목 >8' })
  }

  // 8. 가상자산
  const cryptoShare = items.reduce((s, h, i) => s + (h.type === 'crypto' ? share(i) : 0), 0)
  if (cryptoShare > 10) {
    notes.push({ level: 'warn', title: `가상자산 ${Math.round(cryptoShare)}%`,
      body: '하루 10% 넘게 움직이는 날이 흔해요. 잃어도 계획이 안 흔들리는 금액인지 확인하세요.',
      rule: '가상자산 >10%' })
  }

  const warns = notes.filter((n) => n.level === 'warn').length
  const score = warns >= 2 ? 'stop' : warns === 1 || notes.length >= 2 ? 'look' : 'calm'
  return { score, notes }
}

export const SCORE_TEXT = {
  calm: { title: '구조는 차분해요', body: '아래 항목은 참고만 하세요. 나머지는 시간이 할 일이에요.' },
  look: { title: '한두 군데 다시 볼 곳이 있어요', body: '사고팔라는 뜻이 아니에요. 왜 이렇게 골랐는지 스스로 답해 보세요.' },
  stop: { title: '금액을 늘리기 전에 멈춰요', body: '빨간 항목부터 하나씩. 답이 서면 그때 이어가도 늦지 않아요.' },
}
```

## src/lib/router.js
<a id="src-lib-router-js"></a>

```js
// 해시 라우팅. 서버 없이(GitHub Pages·Netlify 단일 파일) 뒤로 가기·새로고침·링크 공유가 되게 한다.
// 주소 모양: #/  (홈) , #/tab-money , #/plan , #/review ...
// 옛 탭 키 → 새 키 (북마크·공유 링크용)
export const TAB_ALIAS = { 'tab-plan': 'tab-money', 'tab-try': 'tab-learn', 'tab-explore': 'tab-more', budget: 'money' }

const TABS = new Set(['start', 'tab-money', 'tab-learn', 'tab-more'])

export const isTab = (screen) => TABS.has(screen)

export function readScreen() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  // 예전 탭 주소(북마크·공유 링크)는 새 탭으로
  return TAB_ALIAS[raw] || raw || 'start'
}

export const hashFor = (screen) => (screen === 'start' ? '#/' : `#/${screen}`)
```

## src/lib/scenario.js
<a id="src-lib-scenario-js"></a>

```js
// 하락 시나리오 (03 기능명세서 FR-10 확장)
// 같은 돈을 같은 방식으로 넣되, 중간에 큰 하락이 한 번 왔을 때 세 가지 경우를 비교한다.
//   base : 하락이 없었을 때
//   hold : 하락이 와도 팔지 않고 계속 넣었을 때
//   sold : 하락한 바닥에서 팔고, 이후엔 예금으로만 모았을 때
//
// 단순화한 가정
//   - 하락은 지정한 해의 마지막 달에 한 번 온다
//   - 하락 뒤 반등은 따로 가정하지 않는다 (이후에도 같은 평균 수익률)
//   - 판 뒤의 돈과 이후 적립금은 예금 금리(연 DEPOSIT_RATE%)로만 불어난다
//   - 세금·수수료는 반영하지 않는다

export const DEPOSIT_RATE = 2

function monthlyRate(annualRate) {
  return Math.pow(1 + annualRate / 100, 1 / 12) - 1
}

export function simulateCrash({ initial, monthly, annualRate, years, crashYear, dropPct }) {
  const r = monthlyRate(annualRate)
  const rc = monthlyRate(DEPOSIT_RATE)
  const crashMonth = crashYear * 12
  const drop = dropPct / 100

  let base = initial
  let hold = initial
  let sold = initial
  let soldOut = false
  const rows = []

  for (let m = 1; m <= years * 12; m++) {
    base = base * (1 + r) + monthly
    hold = hold * (1 + r) + monthly

    if (soldOut) {
      sold = sold * (1 + rc) + monthly
    } else {
      sold = hold
    }

    if (m === crashMonth) {
      hold *= 1 - drop
      sold = hold // 바닥에서 판다
      soldOut = true
    }

    if (m % 12 === 0) {
      rows.push({
        year: `${m / 12}년`,
        base: Math.round(base),
        hold: Math.round(hold),
        sold: Math.round(sold),
      })
    }
  }

  const last = rows[rows.length - 1]
  return { rows, base: last.base, hold: last.hold, sold: last.sold }
}
```

## src/lib/sim.js
<a id="src-lib-sim-js"></a>

```js
// 모의투자 (03 기능명세서 FR-16, v3: 실제 시장 데이터)
//
// 목적: "떨어지면 어떻게 하시겠어요?"라고 묻는 대신, 시장을 직접 겪게 하고
//       실제로 고른 행동으로 성향을 확인한다. (말로 답한 선호 ↔ 행동으로 드러난 선호)
//
// v3부터 시장은 실제로 있었던 3년이다. 한국(코스피 기반 OECD 주가지수)과 미국(S&P 500)에서
// 금융위기, 코로나19, 금리 인상기, 박스피, 상승장 등 10개 구간을 골라 시작=100으로 맞췄다.
// 어떤 시기였는지는 끝난 뒤에 공개한다. 데이터와 출처는 data/realMarkets.js
// 선택 순간의 제목("고점보다 18% 떨어졌어요")은 실제 숫자로 계산한다.

import { REAL_SCENARIOS } from '../data/realMarkets'

export const LAST_MONTH = 36
export const START_TOTAL = 10_000_000
export const START_PCTS = [30, 50, 70, 100] // 처음에 투자할 비중 선택지
export const DEFAULT_PCT = 70
// 예전 코드와의 호환용 (기본 70%)
export const START_INVESTED = 7_000_000
export const START_CASH = 3_000_000

// 매 순간 팔거나 살 때 고르는 비율
export const FRACTIONS = [
  { value: 0.25, label: '4분의 1' },
  { value: 0.5, label: '절반' },
  { value: 1, label: '전부' },
]

// 처음 비중이 보여주는 성향
export function pctLevel(pct) {
  if (pct <= 30) return 'stable'
  if (pct <= 50) return 'balanced'
  return 'active'
}

// kind: rise(올랐다) | drop(떨어졌다) | flat(제자리) | rebound(바닥에서 올라옴) | newHigh(최고점 돌파)
export const SCENARIOS = REAL_SCENARIOS

const UP = ['rise', 'rebound', 'newHigh']
export const moodOf = (kind) => (kind === 'drop' ? 'down' : kind === 'flat' ? 'flat' : 'up')

// 한 판 만들기: 시장 하나를 고르고(직전과 다른 것) 매달 작은 흔들림을 준다
// country: 'kr' | 'us' | 'all'. 직전과 같은 시기는 피한다
export const COUNTRIES = [
  { key: 'all', label: '아무 데나' },
  { key: 'kr', label: '한국' },
  { key: 'us', label: '미국' },
]

export function makeRun(lastKey, rand = Math.random, country = 'all', extra = []) {
  const inCountry = [...SCENARIOS, ...extra].filter((s) => country === 'all' || s.country === country)
  const pool = inCountry.filter((s) => s.key !== lastKey)
  const list = pool.length ? pool : inCountry
  const scenario = list[Math.floor(rand() * list.length)]
  // 실제 데이터라 흔들림을 더하지 않는다
  return { scenario, market: scenario.base.slice() }
}

// 선택 순간의 제목을 그 판의 실제 숫자로 만든다
export function headlineFor(market, month, kind) {
  const seen = market.slice(0, month + 1)
  const now = market[month]
  const peak = Math.max(...seen)
  const trough = Math.min(...seen)
  const r = (x) => Math.round(x)
  if (kind === 'drop') return `고점보다 ${r(((peak - now) / peak) * 100)}% 떨어졌어요`
  if (kind === 'rebound') return `바닥에서 ${r(((now - trough) / trough) * 100)}% 올라왔어요`
  if (kind === 'newHigh') return '예전 최고점을 넘어섰어요'
  if (kind === 'flat') return '몇 달째 제자리예요'
  return `시작보다 ${r(now - 100)}% 올랐어요`
}

export function advance(state, toMonth, market) {
  let invested = state.invested
  for (let m = state.month + 1; m <= toMonth; m++) {
    invested *= market[m] / market[m - 1]
  }
  return { ...state, month: toMonth, invested }
}

// action: 'hold' | { type: 'buy' | 'sell', frac: 0.25 | 0.5 | 1 }  (문자열 'buy'/'sell'은 전부)
export function normalize(action) {
  if (typeof action === 'string') return action === 'hold' ? { type: 'hold', frac: 0 } : { type: action, frac: 1 }
  return action
}

export function applyAction(state, action) {
  const a = normalize(action)
  if (a.type === 'buy') {
    const amount = state.cash * a.frac
    return { ...state, invested: state.invested + amount, cash: state.cash - amount }
  }
  if (a.type === 'sell') {
    const amount = state.invested * a.frac
    return { ...state, invested: state.invested - amount, cash: state.cash + amount }
  }
  return state
}

export function startState(run, pct = DEFAULT_PCT) {
  const invested = (START_TOTAL * pct) / 100
  return advance(
    { month: 0, invested, cash: START_TOTAL - invested },
    run.scenario.moments[0].month,
    run.market,
  )
}

export function benchmarks(market, pct = DEFAULT_PCT) {
  const growth = market[LAST_MONTH] / market[0]
  const invested = (START_TOTAL * pct) / 100
  return {
    nothing: invested * growth + (START_TOTAL - invested), // 처음 고른 비중 그대로 두었다면
    allIn: START_TOTAL * growth, // 처음부터 전부 넣었다면
  }
}

export const BEHAVIORS = {
  chased: {
    level: 'stable',
    title: '오를 때 사고, 떨어질 때 팔았어요',
    lesson:
      '가장 흔한 실수예요. 오를 때는 놓칠까 봐, 떨어질 때는 더 잃을까 봐 움직이다 보면 비쌀 때 사고 쌀 때 팔게 돼요. 미리 정한 금액을 매달 꾸준히 넣는 방식이 이런 감정을 막아줘요.',
  },
  panic: {
    level: 'stable',
    title: '떨어질 때 팔았어요',
    lesson:
      '자연스러운 반응이에요. 다만 판 순간 손실이 확정되고, 시장이 다시 오르면 그 구간을 놓치게 돼요. 이런 성향이라면 처음부터 채권이나 예금 비중을 넉넉히 두어, 떨어져도 버틸 수 있는 만큼만 투자하는 게 좋아요.',
  },
  takeProfit: {
    level: 'stable',
    title: '오를 때 일찍 팔고 나왔어요',
    lesson:
      '수익을 확정하고 싶은 마음은 자연스러워요. 하지만 지수 투자에서는 판 뒤에 더 오르는 구간을 놓치기 쉬워요. 전부 팔기보다, 정해둔 비율을 넘은 만큼만 덜어내는 리밸런싱이 수익도 지키고 기회도 남기는 방법이에요.',
  },
  trimmed: {
    level: 'balanced',
    title: '떨어질 때 조금만 덜어냈어요',
    lesson:
      '불안했지만 전부 팔지 않고 일부만 줄였어요. 흔들리면서도 중심을 지킨 거예요. 다만 떨어질 때 덜어내면 이후 오르는 구간에서 그만큼 덜 오르니, 처음부터 버틸 수 있는 비중으로 시작하는 게 더 편해요.',
  },
  splitBuy: {
    level: 'active',
    title: '떨어질 때 나눠서 더 샀어요',
    lesson:
      '한 번에 다 넣지 않고 나눠서 산 건 노련한 방법이에요. 바닥이 어디인지 모르니 조금씩 사면 평균 가격을 낮추면서 위험도 나눌 수 있어요. 매달 꾸준히 넣는 적립식이 바로 이 원리예요.',
  },
  steady: {
    level: 'balanced',
    title: '흔들려도 그대로 버텼어요',
    lesson:
      '지수 투자에서 가장 중요한 힘이에요. 시장이 흔들릴 때 아무것도 하지 않는 게 생각보다 어렵거든요. 다만 시장이 회복하는 데 몇 년이 걸릴 수도 있다는 점은 기억해두세요.',
  },
  contrarian: {
    level: 'active',
    title: '떨어질 때 오히려 더 샀어요',
    lesson:
      '하락을 기회로 본 거예요. 남겨둔 현금이 있었기에 가능했어요. 다만 가상 돈이라 대담해지기 쉬우니, 실제로는 생활비와 비상금을 건드리지 않는 범위에서만 이렇게 하세요.',
  },
}

// actions: { [month]: action }
// 하락 순간에 절반 이상 팔면 "크게 판 것", 그보다 적으면 "조금 덜어낸 것"으로 본다
export function classify(actions, moments) {
  const kindAt = Object.fromEntries(moments.map((m) => [m.month, m.kind]))
  const ordered = Object.keys(actions)
    .map(Number)
    .sort((a, b) => a - b)
  let boughtUp = false
  let chased = false
  let bigSellDown = false
  let smallSellDown = false
  let allInDown = false
  let partBuyDown = false
  let soldUp = false
  for (const m of ordered) {
    const a = normalize(actions[m])
    const up = UP.includes(kindAt[m])
    const down = kindAt[m] === 'drop'
    if (a.type === 'buy' && up) boughtUp = true
    if (a.type === 'sell' && down) {
      if (a.frac >= 0.5) {
        bigSellDown = true
        if (boughtUp) chased = true
      } else smallSellDown = true
    }
    if (a.type === 'buy' && down) {
      if (a.frac === 1) allInDown = true
      else partBuyDown = true
    }
    if (a.type === 'sell' && up) soldUp = true
  }
  if (chased) return 'chased'
  if (bigSellDown) return 'panic'
  if (smallSellDown) return 'trimmed'
  if (allInDown) return 'contrarian'
  if (partBuyDown) return 'splitBuy'
  if (soldUp) return 'takeProfit'
  return 'steady'
}

export function reentered(actions) {
  const months = Object.keys(actions)
    .map(Number)
    .sort((a, b) => a - b)
  let sold = false
  for (const m of months) {
    const a = normalize(actions[m])
    if (a.type === 'sell') sold = true
    else if (sold && a.type === 'buy') return true
  }
  return false
}

// 결과가 행동 유형의 일반적인 교훈과 반대로 나온 경우 덧붙이는 말
export function outcomeNote(kind, total, market, pct = DEFAULT_PCT) {
  const b = benchmarks(market, pct)
  const start = START_TOTAL
  const sold = ['panic', 'takeProfit', 'chased', 'trimmed'].includes(kind)
  if (sold && total > b.nothing) {
    return '이번에는 판 쪽이 그대로 둔 것보다 결과가 좋았어요. 이런 시장도 실제로 있어요. 다만 언제 팔아야 할지 미리 맞히기는 매우 어려워서, 다음에도 이렇게 될 거라고 기대하긴 어려워요.'
  }
  if (!sold && total < start) {
    return '팔지 않고 버텼는데도 3년 뒤에 손실이 남았어요. 시장이 회복하는 데는 3년보다 훨씬 오래 걸릴 수도 있어요. 그래서 오래 쓰지 않을 돈으로만 투자해야 해요.'
  }
  return null
}

// ---------- 최근 3년 (매일 갱신되는 코스피로 만드는 시장) ----------

const DETAIL = {
  rise: ['순조롭게 오르고 있어요. 지금이라도 더 넣어야 할까요?', '주변에서 "벌었다"는 이야기가 들려요.'],
  newHigh: [
    '주변에서 다시 투자 이야기가 많아져요. 지금 더 넣어도 될까요?',
    '기분 좋게 오르고 있어요. 조금 팔아서 수익을 챙길까요?',
    '계속 오르니 더 넣고 싶은 마음이 커져요.',
    '"지금 안 사면 늦는다"는 말이 들려요.',
  ],
  rebound: [
    '바닥에서 올라오고 있어요. 그래도 예전 최고점보다는 낮아요.',
    '조금씩 회복하고 있어요. 이번엔 진짜 오르는 걸까요?',
    '회복이 이어지고 있어요. 떨어질 때 판 사람들은 다시 사야 할지 고민이에요.',
  ],
  flat: ['몇 달째 오르지도 내리지도 않아요. 지루하고 답답해요.'],
}

function dropDetail(dd) {
  if (dd >= 0.35) return '주변에서 "다 팔았다"는 사람이 늘었어요. 넣은 돈이 눈에 띄게 줄었어요.'
  if (dd >= 0.2) return '"더 떨어질 수 있다"는 뉴스가 쏟아져요.'
  if (dd >= 0.1) return '뉴스에서 "조정"이라는 말이 자주 나와요. 잠깐 쉬어가는 걸까요?'
  return '조금씩 내려가고 있어요. 신경이 쓰이기 시작해요.'
}

// 실제 숫자로 그 달의 상황을 판정한다 (realMarkets.js를 만들 때와 같은 규칙)
function kindAt(b, m) {
  const now = b[m]
  const seen = b.slice(0, m + 1)
  const peak = Math.max(...seen)
  const trough = Math.min(...seen)
  const prevMax = Math.max(...b.slice(0, m))
  const dd = (peak - now) / peak
  const rb = (now - trough) / trough
  const recovering = seen.lastIndexOf(trough) > seen.indexOf(peak)
  if (dd >= 0.05) return { kind: rb >= 0.08 && recovering ? 'rebound' : 'drop', dd }
  if (rb >= 0.08 && recovering && now <= prevMax) return { kind: 'rebound', dd }
  if (now > prevMax && now - 100 >= 2) return { kind: 'newHigh', dd }
  if (now - 100 >= 2) return { kind: 'rise', dd }
  return { kind: 'flat', dd }
}

export function autoMoments(b) {
  const out = []
  const used = {}
  let last = -9
  for (const t of [4, 9, 14, 19, 25, 31]) {
    let best = null
    let bestScore = -1
    for (let m = Math.max(3, t - 2, last + 3); m <= Math.min(34, t + 2); m++) {
      const { dd } = kindAt(b, m)
      const trough = Math.min(...b.slice(0, m + 1))
      const score = Math.max(dd * 1.2, ((b[m] - trough) / trough) * 0.8, Math.abs(b[m] - b[m - 3]) / b[m - 3])
      if (score > bestScore) [best, bestScore] = [m, score]
    }
    const { kind, dd } = kindAt(b, best)
    let detail
    if (kind === 'drop') detail = dropDetail(dd)
    else {
      const i = used[kind] ?? 0
      detail = DETAIL[kind][i % DETAIL[kind].length]
      used[kind] = i + 1
    }
    out.push({ month: best, kind, detail })
    last = best
  }
  return out
}

const korDate = (d) => `${d.slice(0, 4)}년 ${Number(d.slice(5, 7))}월 ${Number(d.slice(8, 10))}일`
const korMonth = (ym) => `${ym.slice(0, 4)}년 ${Number(ym.slice(5, 7))}월`

export function recentScenario(live) {
  const m = live?.kospi?.monthly
  if (!m || m.length < LAST_MONTH + 1) return null
  const pts = m.slice(-(LAST_MONTH + 1))
  const base = pts.map((p) => Math.round((p.close / pts[0].close) * 1000) / 10)
  const period = `${korMonth(pts[0].month)} ~ ${korMonth(pts[pts.length - 1].month)}`
  const end = base[base.length - 1]
  return {
    key: 'krRecent',
    country: 'kr',
    live: true,
    name: end >= 120 ? '최근의 상승장' : end <= 90 ? '최근의 하락장' : '최근 3년의 시장',
    label: '바로 지금까지의 3년',
    period,
    note: `가장 최근 3년(${period})의 실제 코스피예요. 공공데이터포털 자료로 평일마다 자동 갱신되고, 마지막 값은 ${korDate(live.kospi.latest.date)} 종가예요. 지금 시장이 앞으로도 같은 방향으로 간다는 뜻은 아니에요.`,
    base,
    moments: autoMoments(base),
  }
}
```

## src/lib/status.js
<a id="src-lib-status-js"></a>

```js
// 목록·홈에 "했는지 안 했는지"를 표시하기 위해 저장소를 읽는다. 화면 로직은 없음.
// 돈 기록은 돈 관리(lib/money.js) 하나에서 읽는다.
import { peek, summary, savedMonths, thisYm, planTargets } from './money'

const read = (k, fb) => {
  try {
    const v = JSON.parse(localStorage.getItem(k))
    return v ?? fb
  } catch {
    return fb
  }
}

export function readStatus() {
  const ym = thisYm()
  const diag = read('invest-compass:answers', null)
  const funds = read('invest-compass:funds', null)
  const plan = read('invest-compass:plan', null)
  const reviews = read('invest-compass:retro', null) // 월말 한 줄 회고 (lib/retro.js)
  const money = peek()
  const s = summary(money, ym, planTargets(money)?.funds)

  return {
    ym,
    month: Number(ym.slice(5, 7)),
    diag: !!diag,
    funds: !!funds,
    plan: !!plan,
    planMonthly: Number(plan?.monthly) || null, // 만원 단위 (lib/plan.js)
    moneyDone: s.ts.length > 0, // 이번 달 거래가 하나라도 있음
    incomeDone: s.income > 0, // 이번 달 수입을 적었음
    savedDone: s.saved > 0, // 이번 달 목적으로 모았음
    saved: s.saved, // 이번 달 모은 돈 (원)
    pending: s.pending, // 이번 달 아직 안 모은 계획 (원)
    left: s.unassigned, // 써도 되는 돈 (원)
    savedMonthCount: savedMonths(money).length,
    emergency: s.b.emergency || 0, // 비상금 잔액 (원)
    reviewDone: !!reviews?.[ym],
  }
}
```

## src/lib/storage.js
<a id="src-lib-storage-js"></a>

```js
// 진단 답변을 이 브라우저에만 저장 (서버로 보내지 않음)
// 저장 형식: { answers: [...], at: "진단한 시각(ISO)" }
import { QUESTIONS } from '../data/questions'
import { FUND_QUESTIONS } from '../data/fundQuestions'

const ANSWERS = 'invest-compass:answers'
const FUNDS = 'invest-compass:funds'

function load(key, length) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const value = JSON.parse(raw)
    // 예전 형식(답변 배열만 저장)도 읽어준다
    const answers = Array.isArray(value) ? value : value?.answers
    // 문항 수가 바뀌면 예전 답변은 자동으로 무시된다
    if (!Array.isArray(answers) || answers.length !== length) return null
    return { answers, at: Array.isArray(value) ? null : (value.at ?? null) }
  } catch {
    return null
  }
}

function save(key, answers) {
  const record = { answers, at: new Date().toISOString() }
  try {
    localStorage.setItem(key, JSON.stringify(record))
  } catch {
    // 저장이 막힌 브라우저에서는 이번 방문 동안만 유지된다
  }
  return record
}

export const loadAnswers = () => load(ANSWERS, QUESTIONS.length)
export const saveAnswers = (answers) => save(ANSWERS, answers)
export const loadFunds = () => load(FUNDS, FUND_QUESTIONS.length)
export const saveFunds = (answers) => save(FUNDS, answers)

// 공용 컴퓨터 등에서 내 결과를 지울 때
export function clearSaved() {
  try {
    localStorage.removeItem(ANSWERS)
    localStorage.removeItem(FUNDS)
    // 이 앱이 기기에 남긴 나머지 기록도 함께 지운다
    localStorage.removeItem('invest-compass:plan')
    localStorage.removeItem('invest-compass:sim-last')
    localStorage.removeItem('invest-compass:feedback-at')
    localStorage.removeItem('invest-compass:checkins')
    localStorage.removeItem('invest-compass:onboarded')
    localStorage.removeItem('invest-compass:ledger')
    localStorage.removeItem('invest-compass:checklist')
    localStorage.removeItem('invest-compass:review')
    localStorage.removeItem('invest-compass:budget')
    localStorage.removeItem('invest-compass:retro')
    localStorage.removeItem('invest-compass:v6')
    localStorage.removeItem('invest-compass:portfolio')
    localStorage.removeItem('invest-compass:v6-before-restore')
    localStorage.removeItem('invest-compass:v6-backup-status')
    localStorage.removeItem('invest-compass:design')
  } catch {
    // 무시
  }
}

// "9월 30일" 형식
export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getMonth() + 1}월 ${d.getDate()}일`
}
```

## src/main.jsx
<a id="src-main-jsx"></a>

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## src/screens/Account.jsx
<a id="src-screens-account-jsx"></a>

```jsx
import TopBar from '../components/TopBar'
import Summary from '../components/Summary'
import Why from '../components/Why'
import { classifyFunds } from '../lib/accounts'
import { diagnose } from '../lib/diagnosis'
import { TYPES } from '../data/results'
import {
  ACCOUNTS,
  ACCOUNT_ORDER,
  AFTER_LEAD,
  AFTER_STEPS,
  PENSION_LAYERS,
  PENSION_LAYERS_NOTE,
  TDF_TIP,
  COMPARE,
  FUND_ORDER,
  FUND_TYPES,
  GUIDES,
  RULES,
} from '../data/accounts'

function FundScale({ current }) {
  const reach = FUND_ORDER.indexOf(current)
  return (
    <ol className="scale" aria-label="이 돈을 둘 수 있는 기간">
      {FUND_ORDER.map((key, i) => (
        <li key={key} className={i <= reach ? 'is-current' : undefined}>
          <span className="scale-seg" />
          <span className="scale-label">{FUND_TYPES[key].zone}</span>
        </li>
      ))}
    </ol>
  )
}

function Checklist({ title, items, tone }) {
  return (
    <div className={`checklist checklist-${tone}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function AccountCard({ id, focus }) {
  const a = ACCOUNTS[id]
  return (
    <article className={`account${focus ? ' is-focus' : ''}`}>
      <h3>
        {a.name}
        {a.fullName && <span className="account-full">{a.fullName}</span>}
      </h3>
      <p className="account-tagline">{a.tagline}</p>

      <Why title={`${a.name} 자세히 보기`}>
        <h4>좋은 점</h4>
        <ul className="bullets">
          {a.pros.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h4>꼭 알아둘 점</h4>
        <ul className="bullets bullets-caution">
          {a.cautions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        {a.tiers && (
          <>
            <h4>일반형과 서민형</h4>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">구분</th>
                    <th scope="col">세금 없는 수익</th>
                    <th scope="col">자격</th>
                  </tr>
                </thead>
                <tbody>
                  {a.tiers.map((t) => (
                    <tr key={t.name}>
                      <th scope="row">{t.name}</th>
                      <td className="nowrap">{t.limit}</td>
                      <td>{t.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {a.tierNotes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </>
        )}

        {a.kinds && (
          <>
            <h4>세 가지 유형</h4>
            <dl className="facts">
              {a.kinds.map((k) => (
                <div key={k.name}>
                  <dt>{k.name}</dt>
                  <dd>{k.desc}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {a.facts && (
          <>
            <h4>기본 조건</h4>
            <dl className="facts">
              {a.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </Why>
    </article>
  )
}

function AfterSteps() {
  return (
    <section className="after" aria-labelledby="after-title">
      <h2 id="after-title">계좌를 만든 다음엔</h2>
      <p className="after-lead">{AFTER_LEAD}</p>
      <ol className="after-steps">
        {AFTER_STEPS.map((a, i) => (
          <li key={a.key} className="after-step">
            <div className="after-head">
              <span className="after-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{a.step}</h3>
                <p className="after-effort">{a.effort}</p>
              </div>
            </div>
            <p className="after-name">{a.name}</p>
            <p className="after-desc">{a.desc}</p>
            <p className="after-caution">{a.caution}</p>
            {a.tip && <Why title="TDF 이름의 숫자는 뭔가요?">{TDF_TIP}</Why>}
            {a.example && (
              <Why title="예를 들면 어떻게 나누나요?">
                {a.example.map((e) => (
                  <p key={e}>{e}</p>
                ))}
              </Why>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

function PensionLayers() {
  return (
    <Why title="연금저축·IRP는 노후 준비의 어디쯤일까요?">
      <ol className="layers" aria-label="노후 준비 3층 구조">
        {PENSION_LAYERS.map((l) => (
          <li key={l.floor} className={l.mine ? 'is-mine' : undefined}>
            <span className="layer-floor">{l.floor}</span>
            <span className="layer-text">
              <strong>{l.name}</strong>
              {l.desc}
            </span>
          </li>
        ))}
      </ol>
      <p>{PENSION_LAYERS_NOTE}</p>
    </Why>
  )
}

export default function Account({
  answers,
  funds,
  onBack,
  onRetry,
  onCalculate,
  onShowResult,
  onLearn,
  onPlan,
}) {
  const { type, guideKey } = classifyFunds(funds)
  const fund = FUND_TYPES[type]
  const guide = GUIDES[guideKey]
  const others = ACCOUNT_ORDER.filter((id) => !guide.focus.includes(id))
  const investType = answers ? TYPES[diagnose(answers).type] : null

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <section className="combo" aria-labelledby="combo-title">
        <h1 id="combo-title" className="combo-title">
          내 진단 결과
        </h1>
        <Summary answers={answers} funds={funds} onShowResult={onShowResult} />

        {investType && (
          <div className="combo-what">
            <h2>
              무엇을 담을까
              <span>{investType.name} 기준</span>
            </h2>
            <ul className="bullets">
              {investType.steps.slice(0, 2).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <button type="button" className="inline-link" onClick={onShowResult}>
              성향 결과 자세히 보기
            </button>
          </div>
        )}
      </section>

      <h2 className="where-title">어디에 담을까</h2>

      <section className="type-stage">
        <p className="type-caption">내 돈의 성격</p>
        <p className="type-name">{fund.name}</p>
        <p className="type-headline">{fund.label}</p>
        <FundScale current={type} />
      </section>

      <p className="type-body">{fund.body}</p>

      {!RULES.verified && (
        <p className="draft-badge">세금 관련 숫자는 아직 검증 전 초안이에요</p>
      )}

      <section className="guide">
        <h2>{guide.title}</h2>
        {guide.body.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {guide.fit && (
          <div className="checklists">
            <Checklist title="이런 경우 맞아요" items={guide.fit} tone="fit" />
            <Checklist title="이런 경우 안 맞아요" items={guide.unfit} tone="unfit" />
          </div>
        )}

        {guide.views && <p className="note">{guide.views}</p>}
        {guide.note && <p className="note">{guide.note}</p>}
      </section>

      <AfterSteps />

      <section className="accounts">
        <h2>검토해볼 계좌</h2>
        <PensionLayers />
        {guide.focus.map((id) => (
          <AccountCard key={id} id={id} focus />
        ))}

        <h2>다른 선택지</h2>
        {others.map((id) => (
          <AccountCard key={id} id={id} />
        ))}
      </section>

      <section className="compare">
        <h2>한눈에 비교</h2>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">항목</span>
                </th>
                {ACCOUNT_ORDER.map((id) => (
                  <th key={id} scope="col" className={guide.focus[0] === id ? 'is-focus' : undefined}>
                    {ACCOUNTS[id].name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {ACCOUNT_ORDER.map((id) => (
                    <td key={id} className={guide.focus[0] === id ? 'is-focus' : undefined}>
                      {row[id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="basis">
          {RULES.asOf} 기준{RULES.verified ? '' : ' (검증 전 초안)'}. 확인처:{' '}
          {RULES.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ', '}
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            </span>
          ))}
        </p>
      </section>

      <div className="result-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onCalculate(investType ? investType.rate : 5)}
        >
          얼마가 될지 계산해보기
          {investType && (
            <span className="btn-sub">
              {investType.name} 예시 수익률 연 {investType.rate}%로 시작해요
            </span>
          )}
        </button>
        <button type="button" className="btn-primary" onClick={onPlan}>
          내 돈 나눠 담기 예시 계획 보기
          <span className="btn-sub">비상금부터 어떤 순서로 어디에</span>
        </button>
        <button type="button" className="btn-secondary" onClick={onLearn}>
          공부할 책과 사이트 보기
        </button>
        <button type="button" className="btn-link" onClick={onRetry}>
          3문항 다시 답하기
        </button>
      </div>

      <p className="disclaimer">
        제도 안내는 교육 목적이며 세무 상담이나 투자 자문이 아닙니다. 특정 금융회사나 상품을
        추천하지 않습니다. 세법은 해마다 바뀔 수 있으니, 실제 가입 전에 금융회사나 전문가에게
        꼭 확인하세요.
      </p>
    </div>
  )
}
```

## src/screens/Brokers.jsx
<a id="src-screens-brokers-jsx"></a>

```jsx
import TopBar from '../components/TopBar'
import {
  BRAND_TIP,
  BROKERS,
  BROKERS_AS_OF,
  BROKERS_DISCLAIMER,
  CRITERIA,
  ETF_BRANDS,
  FEE_POINTS,
  OFFICIAL_COMPARE,
  ROLES,
  ROLES_KEY,
} from '../data/brokers'

// 순위처럼 보이지 않도록 이름순
const SORTED = [...BROKERS].sort((a, b) => a.name.localeCompare(b.name, 'ko'))

export default function Brokers({ onBack }) {
  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">증권사 앱</span>
        <span className="t-serif">고르기</span>
      </h1>
      <p className="learn-lead">
        어디가 제일 좋다는 정답은 없어요. 무엇을 비교해야 하는지와, 주요 증권사 앱의 특징을
        모았어요.
      </p>

      <section className="learn-section" aria-labelledby="roles-title">
        <h2 id="roles-title">증권사와 운용사는 달라요</h2>
        <div className="countries">
          {ROLES.map((r) => (
            <article key={r.who} className="country">
              <h3>{r.who}</h3>
              <p className="country-weight">{r.example}</p>
              <p className="age-desc">{r.what}</p>
            </article>
          ))}
        </div>
        <p className="note">{ROLES_KEY}</p>

        <h3 className="sub-title">ETF 이름 앞의 브랜드와 운용사</h3>
        <div className="table-wrap">
          <table className="table brand-table">
            <thead>
              <tr>
                <th scope="col">ETF 브랜드</th>
                <th scope="col">만드는 곳 (운용사)</th>
              </tr>
            </thead>
            <tbody>
              {ETF_BRANDS.map((b) => (
                <tr key={b.brand}>
                  <th scope="row">{b.brand}</th>
                  <td>
                    {b.company}
                    {b.note && <span className="brand-note">{b.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="learn-lead">{BRAND_TIP}</p>
      </section>

      <section className="learn-section" aria-labelledby="fee-title">
        <h2 id="fee-title">수수료, 어디서 차이가 나나요</h2>
        <ol className="reasons">
          {FEE_POINTS.map((f, i) => (
            <li key={f.title}>
              <span className="reason-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="official-link" href={OFFICIAL_COMPARE.url} target="_blank" rel="noreferrer">
          <span className="official-title">{OFFICIAL_COMPARE.name}에서 최신 수수료 비교</span>
          <span className="official-desc">{OFFICIAL_COMPARE.desc}</span>
        </a>
      </section>

      <section className="learn-section" aria-labelledby="criteria-title">
        <h2 id="criteria-title">고를 때 보는 기준</h2>
        <dl className="criteria">
          {CRITERIA.map((c) => (
            <div key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.why}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="learn-section" aria-labelledby="brokers-title">
        <h2 id="brokers-title">주요 증권사 앱</h2>
        <p className="learn-lead">
          이름순으로 정렬했어요. 순위가 아니에요. {BROKERS_AS_OF}
        </p>
        <div className="cards">
          {SORTED.map((b) => (
            <article key={b.name} className="card broker">
              <h3>
                {b.name}
                <span className="broker-app">{b.app}</span>
              </h3>
              <ul className="bullets broker-good">
                {b.good.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <ul className="bullets bullets-caution broker-note">
                {b.note.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <p className="disclaimer">{BROKERS_DISCLAIMER}</p>
    </div>
  )
}
```

## src/screens/Budget.jsx
<a id="src-screens-budget-jsx"></a>

```jsx
import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar'
import {
  INCOME_TYPES, GROUP_LABEL, SAVE_CATS, SPEND_CATS, catOf,
  currentYm, recentMonths, ymLabel, loadBudget, saveBudget, emptyMonth,
  summarize, copyPrevious, yearRows, uid, fmtMan,
} from '../lib/budget'
import './Tools.css'

// 금액 표시: 쓴 돈은 원 단위까지 들어오므로 1만 2,345원처럼
const won = fmtMan
const num = (v) => (v === '' ? '' : Math.max(0, Number(v) || 0))

// planSaving: 내 계획의 그릇별 이번 달 금액 { emergency, deposit, invest, pension } (만원). 계획이 없으면 버튼이 숨는다.
// onTrack(만원, 달): 실행 기록에 그 달 금액을 저장하고 실행 화면으로
// onGoal(만원): 1억 화면에서 그 금액으로 보기 (저장된 계획은 바꾸지 않는다)
export default function Budget({ planSaving = null, onBack, onTrack, onGoal }) {
  const [ym, setYm] = useState(currentYm())
  const [all, setAll] = useState(loadBudget)
  const [draft, setDraft] = useState({ cat: 'food', amount: '', memo: '' })
  const [year, setYear] = useState(() => Number(currentYm().slice(0, 4)))

  const month = all[ym] || emptyMonth()
  const s = useMemo(() => summarize(month), [month])
  const isEmpty = !month.income.length && !month.spend.length && !Object.keys(month.alloc).length

  const patch = (next) => {
    const nextAll = { ...all, [ym]: { ...month, ...next } }
    setAll(nextAll)
    saveBudget(nextAll)
  }

  // ----- 수입 -----
  const addIncome = () => patch({ income: [...month.income, { id: uid(), type: 'salary', amount: '', memo: '' }] })
  const editIncome = (id, k, v) =>
    patch({ income: month.income.map((x) => (x.id === id ? { ...x, [k]: k === 'amount' ? num(v) : v } : x)) })
  const delIncome = (id) => patch({ income: month.income.filter((x) => x.id !== id) })

  // ----- 분배 -----
  const setAlloc = (id, v) => patch({ alloc: { ...month.alloc, [id]: num(v) } })
  const fillFromPlan = () => planSaving && patch({ alloc: { ...month.alloc, ...planSaving } })

  // ----- 지출 -----
  const addSpend = () => {
    const wonAmount = Number(draft.amount)
    if (!wonAmount) return
    // 화면에서는 원으로 받고, 저장은 다른 칸과 같은 만원 단위로 (기존 기록과 호환)
    patch({ spend: [{ id: uid(), ...draft, amount: wonAmount / 10_000 }, ...month.spend] })
    setDraft({ cat: draft.cat, amount: '', memo: '' })
  }
  const delSpend = (id) => patch({ spend: month.spend.filter((x) => x.id !== id) })

  const pullPrev = () => {
    const prev = copyPrevious(all, ym)
    if (prev) patch(prev)
  }

  const pct = (v) => (s.income > 0 ? Math.max(0, Math.min(100, (v / s.income) * 100)) : 0)
  const rows = useMemo(() => yearRows(all, year), [all, year])

  return (
    <div className="screen bg">
      <TopBar onBack={onBack} />

      <h1 className="tk-title">
        <span className="t-strong">이번 달 가계부</span>
        <span className="t-serif">번 돈을 먼저 나누고, 남은 돈을 쓴다</span>
      </h1>

      <div className="tk-months" role="tablist">
        {recentMonths(6).map((m) => (
          <button
            key={m} type="button" role="tab"
            aria-selected={m === ym} className={all[m] ? 'has' : ''}
            onClick={() => setYm(m)}
          >
            {ymLabel(m)}
          </button>
        ))}
      </div>

      {isEmpty && copyPrevious(all, ym) && (
        <div className="tk-actions">
          <button type="button" onClick={pullPrev}>지난달 수입·분배·고정지출 가져오기</button>
        </div>
      )}

      {/* 1. 수입 */}
      <section className="tk-card">
        <div className="tk-head">
          <h2>1. 들어온 돈</h2>
          <span className="tk-count">{won(s.income)}</span>
        </div>
        {month.income.map((x) => (
          <div key={x.id} className="rv-row">
            <select value={x.type} onChange={(e) => editIncome(x.id, 'type', e.target.value)}>
              {INCOME_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
            <div className="rv-num">
              <input type="number" inputMode="numeric" min="0" placeholder="0" value={x.amount}
                onChange={(e) => editIncome(x.id, 'amount', e.target.value)} />
              <span>만원</span>
            </div>
            <button type="button" className="rv-del" aria-label="삭제" onClick={() => delIncome(x.id)}>×</button>
          </div>
        ))}
        <div className="tk-actions">
          <button type="button" onClick={addIncome}>+ 수입 줄 추가</button>
        </div>
        {!month.income.length && <p className="tk-note">월급·부수입을 따로 적으면 연말에 "월급 말고 얼마 벌었나"가 보여요.</p>}
      </section>

      {/* 2. 분배 */}
      <section className="tk-card">
        <div className="tk-head">
          <h2>2. 먼저 떼어 두는 돈</h2>
          <span className="tk-count">{won(s.saved)} · 수입의 {s.saveRate}%</span>
        </div>
        <ul className="bg-alloc">
          {SAVE_CATS.map((c) => (
            <li key={c.id}>
              <div className="bg-alloc-text">
                <strong>{c.label}</strong>
                <small>{c.hint}</small>
              </div>
              <div className="rv-num">
                <input type="number" inputMode="numeric" min="0" placeholder="0"
                  value={month.alloc[c.id] ?? ''} onChange={(e) => setAlloc(c.id, e.target.value)} />
                <span>만원</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="tk-actions">
          {planSaving && <button type="button" onClick={fillFromPlan}>계획 화면 금액으로 채우기</button>}
          {s.saved > 0 && onTrack && (
            <button type="button" onClick={() => onTrack(s.saved, ym)}>
              {ymLabel(ym)} 실행 기록에 {won(s.saved)} 넣기 →
            </button>
          )}
        </div>
        <p className="tk-note">
          월급날 다음 날 자동이체로 빠져나가는 금액을 그대로 적으세요. 자동이체로 먼저 빼 두면 잊거나 미루지 않아요.
        </p>
      </section>

      {/* 3. 지출 */}
      <section className="tk-card">
        <div className="tk-head">
          <h2>3. 쓴 돈</h2>
          <span className="tk-count">{won(s.spent)}</span>
        </div>
        {/* 항목은 드롭다운 대신 버튼으로 다 보이게 */}
        <div className="bg-cats" aria-label="지출 항목">
          {['fixed', 'vary'].map((g) => (
            <div key={g} className="bg-cat-group">
              <span className="bg-cat-label">{GROUP_LABEL[g]}</span>
              <div className="bg-cat-chips">
                {SPEND_CATS.filter((c) => c.group === g).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={draft.cat === c.id}
                    onClick={() => setDraft({ ...draft, cat: c.id })}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="rv-row rv-wrap">
          <div className="rv-num bg-spend-num">
            <input
              type="text"
              inputMode="numeric"
              placeholder="0"
              aria-label="쓴 금액 (원)"
              value={draft.amount ? Number(draft.amount).toLocaleString('ko-KR') : ''}
              onChange={(e) => setDraft({ ...draft, amount: e.target.value.replace(/[^\d]/g, '').slice(0, 10) })}
              onKeyDown={(e) => e.key === 'Enter' && addSpend()}
            />
            <span>원</span>
          </div>
          <input type="text" placeholder="메모 (선택)" value={draft.memo} maxLength={30}
            onChange={(e) => setDraft({ ...draft, memo: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && addSpend()} />
          <button type="button" className="tk-primary" onClick={addSpend}>적기</button>
        </div>

        {['fixed', 'vary'].map((g) => {
          const items = month.spend.filter((x) => catOf(x.cat)?.group === g)
          if (!items.length) return null
          return (
            <div key={g} className="bg-group">
              <div className="bg-group-head">
                <span>{GROUP_LABEL[g]}</span>
                <span>{won(g === 'fixed' ? s.fixed : s.vary)}</span>
              </div>
              <ul className="bg-list">
                {items.map((x) => (
                  <li key={x.id}>
                    <span className="bg-cat">{catOf(x.cat)?.label}</span>
                    <span className="bg-memo">{x.memo}</span>
                    <span className="bg-amt">{won(x.amount)}</span>
                    <button type="button" className="rv-del" aria-label="삭제" onClick={() => delSpend(x.id)}>×</button>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>

      {/* 4. 요약 */}
      <section className={`tk-card bg-sum ${s.left < 0 ? 'over' : ''}`} aria-live="polite">
        <h2>이번 달 한눈에</h2>
        <div className="bg-bar" role="img" aria-label={`저축 ${s.saveRate}%, 고정지출 ${Math.round(pct(s.fixed))}%, 변동지출 ${Math.round(pct(s.vary))}%`}>
          <i className="save" style={{ width: `${pct(s.saved)}%` }} />
          <i className="fixed" style={{ width: `${pct(s.fixed)}%` }} />
          <i className="vary" style={{ width: `${pct(s.vary)}%` }} />
        </div>
        <dl className="tk-stats">
          <div><dt>들어온 돈</dt><dd>{won(s.income)}</dd></div>
          <div><dt>떼어 둔 돈</dt><dd>{won(s.saved)}</dd></div>
          <div><dt>쓴 돈</dt><dd>{won(s.spent)}</dd></div>
          <div><dt>남은 돈</dt><dd className={s.left < 0 ? 'bad' : ''}>{won(s.left)}</dd></div>
        </dl>
        <p className="tk-note">
          {s.income === 0
            ? '수입을 먼저 적으면 비율이 나와요.'
            : s.left < 0
              ? `수입보다 ${won(-s.left)} 더 나갔어요. 변동지출 중 줄일 수 있는 것부터 보세요.`
              : s.saveRate >= 30
                ? '수입의 30% 이상을 먼저 떼어 뒀어요. 남은 돈 안에서만 쓰면 돼요.'
                : s.saveRate >= 20
                  ? '저축률 20%대. 수입을 필요·원하는 것·저축으로 50·30·20 나누는 흔한 기준의 저축 몫을 넘었어요.'
                  : '저축률이 20% 아래예요. 다음 달엔 "떼어 두는 돈"을 먼저 정하고 나머지로 생활해 보세요.'}
        </p>
        {s.left > 0 && onGoal && (
          <div className="tk-actions">
            <button type="button" onClick={() => onGoal(Math.round(s.saved + s.left))}>
              남은 {won(s.left)}도 넣으면 1억까지 얼마나 당겨질까?
            </button>
          </div>
        )}
      </section>

      {/* 5. 연간 */}
      <section className="tk-card">
        <div className="tk-head">
          <h2>{year}년</h2>
          <span className="tk-count">
            <button type="button" className="tk-link" onClick={() => setYear(year - 1)}>◀</button>
            {' '}
            <button type="button" className="tk-link" onClick={() => setYear(year + 1)}>▶</button>
          </span>
        </div>
        <table className="bg-table">
          <thead><tr><th>월</th><th>수입</th><th>저축</th><th>지출</th><th>저축률</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ym} className={r.has ? '' : 'none'} onClick={() => r.has && setYm(r.ym)}>
                <td>{r.label}</td>
                <td>{r.has ? won(r.income) : '–'}</td>
                <td>{r.has ? won(r.saved) : '–'}</td>
                <td>{r.has ? won(r.spent) : '–'}</td>
                <td>{r.has ? `${r.saveRate}%` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="disclaimer">
          숫자는 이 기기에만 저장돼요. 저축률 기준(20·30%)은 교육용 참고치이며 정답이 아니에요.
        </p>
      </section>
    </div>
  )
}
```

## src/screens/Calculator.css
<a id="src-screens-calculator-css"></a>

```css
/* ---------- 페이지 골격 ---------- */

.page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 20px 20px 120px;
}

.layout {
  display: grid;
  gap: 32px;
}

@media (min-width: 880px) {
  .page {
    padding: 36px 32px 64px;
  }

  .layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 56px;
    align-items: start;
  }

  .results {
    position: sticky;
    top: 24px;
  }

  .dock {
    display: none;
  }
}

/* ---------- 입력 영역 ---------- */

.controls h1 {
  font-size: clamp(28px, 5vw, 40px);
  line-height: 1.22;
  letter-spacing: -0.035em;
  font-weight: 800;
  margin: 0 0 28px;
}

.field {
  padding: 22px 0;
  border-top: 1px solid var(--line);
}

.field:last-child {
  border-bottom: 1px solid var(--line);
}

.field-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 12px;
}

.field-label {
  font-size: 15px;
  font-weight: 600;
}

.field-hint {
  font-size: 14px;
  font-weight: 600;
  color: var(--accent-text);
}

.field-value {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.money {
  position: relative;
}

.money input {
  width: 100%;
  border: 0;
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 16px 48px 16px 18px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  outline: 2px solid transparent;
  transition: outline-color 0.15s;
}

.money input:focus-visible {
  outline-color: var(--cobalt);
}

.money-unit {
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
  font-weight: 600;
  pointer-events: none;
}

/* 슬라이더: 채워진 부분만 코발트 */
.slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 8px;
  margin: 8px 0;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--cobalt) var(--fill),
    var(--line) var(--fill)
  );
  cursor: pointer;
}

.slider:focus-visible {
  outline: none;
  box-shadow: 0 0 0 4px rgba(51, 70, 245, 0.25);
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #fff;
  border: 7px solid var(--cobalt);
  box-shadow: 0 2px 8px rgba(20, 23, 43, 0.25);
  cursor: grab;
  transition: transform 0.12s;
}

.slider:active::-webkit-slider-thumb {
  transform: scale(1.15);
  cursor: grabbing;
}

.slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  border: 7px solid var(--cobalt);
  box-shadow: 0 2px 8px rgba(20, 23, 43, 0.25);
  cursor: grab;
}

.slider-scale {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--muted);
}

.warn {
  margin: 12px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--warn);
}

/* ---------- 결과 무대 ---------- */

.stage {
  background: var(--cobalt);
  color: #fff;
  border-radius: var(--radius-lg);
  padding: 28px 24px 16px;
  overflow: hidden;
}

.stage-caption {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.72);
}

.stage-amount {
  margin: 6px 0 4px;
  font-size: clamp(40px, 9vw, 60px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
  word-break: keep-all;
}

.stage-exact {
  margin: 0;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  font-variant-numeric: tabular-nums;
}

.stage-badge {
  display: inline-block;
  margin: 16px 0 0;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--sun);
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
}

.split {
  margin-top: 28px;
}

.split-bar {
  display: flex;
  gap: 3px;
  height: 14px;
  border-radius: 999px;
  overflow: hidden;
}

.split-principal,
.split-profit {
  transition: width 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.split-principal {
  background: var(--sky);
}

.split-profit {
  background: var(--sun);
}

.split-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 14px 0 0;
}

.split-legend dt {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.72);
}

.split-legend dd {
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 2px;
}

.dot-principal {
  background: var(--sky);
}

.dot-profit {
  background: var(--sun);
}

.chart {
  margin: 24px -10px 0;
}

.tip {
  display: grid;
  gap: 2px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--night);
  color: #fff;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.tip-profit {
  color: var(--sun);
}

/* ---------- 하단 ---------- */

/* 모바일: 결과가 화면 밖일 때 떠오르는 금액 바 */
.dock {
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  border-radius: 18px;
  background: var(--night);
  color: #fff;
  box-shadow: 0 8px 24px rgba(20, 23, 43, 0.3);
  transform: translateY(160%);
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  z-index: 10;
}

.dock.is-visible {
  transform: none;
}

.dock-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.dock-amount {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--sun);
  font-variant-numeric: tabular-nums;
}

/* 투자 방식 선택: 매달 적립 / 한 번에 목돈 / 둘 다 */
.mode {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  margin: 0 0 8px;
  padding: 4px;
  border-radius: 16px;
  background: var(--line);
}

.mode-btn {
  padding: 12px 8px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  font-size: 15px;
  font-weight: 700;
  color: var(--muted);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.mode-btn:hover {
  color: var(--ink);
}

.mode-btn:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.mode-btn[aria-pressed='true'] {
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 1px 4px rgba(20, 23, 43, 0.12);
}

/* 계산 설명 */
.how {
  max-width: 640px;
  margin-top: 32px;
}

.how strong {
  color: var(--ink);
}

/* 결과 열: 기본 결과 + 하락 시나리오 */
.results {
  display: grid;
  gap: 16px;
  align-content: start;
}

/* 하락 시나리오 켜기 스위치 */
.crash-field {
  padding-top: 20px;
}

.switch {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px 16px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
}

.switch:disabled {
  cursor: default;
  opacity: 0.6;
}

.switch:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.switch-track {
  flex: none;
  position: relative;
  width: 46px;
  height: 28px;
  border-radius: 999px;
  background: var(--line);
  transition: background 0.2s;
}

.switch-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(20, 23, 43, 0.3);
  transition: transform 0.2s;
}

.switch[aria-checked='true'] .switch-track {
  background: var(--cobalt);
}

.switch[aria-checked='true'] .switch-thumb {
  transform: translateX(18px);
}

.switch-text {
  display: grid;
  gap: 2px;
  font-size: 16px;
  font-weight: 700;
}

.switch-sub {
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
}

.crash-settings {
  margin-top: 4px;
}

.crash-settings .field {
  border-bottom: 0;
}

/* 하락 시나리오 비교 카드 */
.crash {
  padding: 22px 20px 6px;
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.crash h2 {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.crash-rows {
  display: grid;
  gap: 6px;
  margin: 0 0 14px;
}

.crash-rows > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--paper);
}

.crash-rows > div.is-hold {
  background: var(--tint);
  outline: 2px solid var(--cobalt);
}

.crash-rows dt {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-2);
}

.crash-rows dd {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dot-base {
  background: #9aa0bf;
}

.dot-hold {
  background: #3346f5;
}

.dot-sold {
  background: #c2410c;
}

.crash-gap {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-2);
  word-break: keep-all;
}

.crash-gap strong {
  color: var(--accent-text);
}

.crash .why {
  margin: 8px -20px 0;
  background: transparent;
}

.crash .why summary {
  padding: 14px 20px;
}

.crash .why-body {
  padding: 0 20px 16px;
}

/* 폰에서는 아래 고정 막대만큼 바닥을 비워 마지막 내용이 가려지지 않게 */
@media (max-width: 879px) {
  .page {
    padding-bottom: calc(110px + env(safe-area-inset-bottom, 0px));
  }
}
```

## src/screens/Calculator.jsx
<a id="src-screens-calculator-jsx"></a>

```jsx
import { useEffect, useRef, useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import { DEPOSIT_RATE, simulateCrash } from '../lib/scenario'
import './Calculator.css'

// 입력 상한 (03 기능명세서 8장)
const LIMITS = {
  initial: 1_000_000_000,
  monthly: 10_000_000,
}

const INITIAL_PRESETS = [5_000_000, 10_000_000, 30_000_000, 50_000_000]
const MONTHLY_PRESETS = [100_000, 300_000, 500_000, 1_000_000]
// 투자 방식 (피드백 반영: 목돈과 적립을 구분)
const MODES = [
  { key: 'monthly', label: '매달 적립', title: ['매달 꾸준히 넣으면', '얼마가 될까요?'] },
  { key: 'lump', label: '한 번에 목돈', title: ['목돈을 넣어두면', '얼마가 될까요?'] },
  { key: 'both', label: '둘 다', title: ['목돈에 매달 더하면', '얼마가 될까요?'] },
]

const RATE_PRESETS = [
  { label: '안정형', value: 3 },
  { label: '중립형', value: 5 },
  { label: '적극형', value: 7 },
]

// 적립식·거치식 미래가치 (03 기능명세서 8장, v1.2)
// "연 5%"는 1년이 지나면 정확히 5% 불어난다는 뜻으로 계산한다.
// 매달 수익률 = (1 + 연수익률)^(1/12) - 1  → 12번 쌓이면 정확히 연수익률이 된다.
// (예전처럼 연수익률/12를 쓰면 1년에 5.12%가 불어나 결과가 부풀려진다)
function monthlyRate(annualRate) {
  return Math.pow(1 + annualRate / 100, 1 / 12) - 1
}

function calculate(initial, monthly, annualRate, years) {
  const n = years * 12
  const r = monthlyRate(annualRate)

  if (r === 0) {
    return initial + monthly * n
  }
  const growth = Math.pow(1 + r, n)
  // 목돈은 처음부터 n개월 동안, 매달 넣는 돈은 넣은 달부터 남은 기간 동안 불어난다
  return initial * growth + monthly * ((growth - 1) / r)
}

// 1년차부터 N년차까지 넣은 돈·불어난 돈
function yearlyData(initial, monthly, annualRate, years) {
  return Array.from({ length: years }, (_, i) => {
    const y = i + 1
    const total = calculate(initial, monthly, annualRate, y)
    const principal = initial + monthly * y * 12
    return {
      year: `${y}년`,
      principal: Math.round(principal),
      profit: Math.max(0, Math.round(total - principal)),
    }
  })
}

// 숫자 → "300,000"
function comma(value) {
  return Math.round(value).toLocaleString('ko-KR')
}

// 숫자 → "300,000원"
function won(value) {
  return comma(value) + '원'
}

// 숫자 → "1억 1,058만원"
function koreanUnit(value) {
  const n = Math.round(value)
  if (n < 10000) return won(n)
  const eok = Math.floor(n / 100_000_000)
  const man = Math.floor((n % 100_000_000) / 10000)
  const parts = []
  if (eok > 0) parts.push(`${eok}억`)
  if (man > 0) parts.push(`${comma(man)}만`)
  return parts.join(' ') + '원'
}

// 빠른 선택 버튼용: 5000000 → "500만"
function shortUnit(value) {
  if (value === 0) return '없음'
  return koreanUnit(value).replace(/원$/, '')
}

// "300,000" → 300000 (숫자만 남기고 상한 적용)
function parseNumber(text, max) {
  const digits = text.replace(/[^0-9]/g, '')
  if (digits === '') return 0
  return Math.min(Number(digits), max)
}

// 숫자가 목표값까지 부드럽게 굴러가도록
function useTween(target, duration = 500) {
  const [value, setValue] = useState(target)
  const fromRef = useRef(target)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = fromRef.current
    const start = performance.now()
    let frame

    const tick = (now) => {
      const t = reduce ? 1 : Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = from + (target - from) * eased
      fromRef.current = current
      setValue(current)
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

// 요소가 화면에 보이는지
function useInView(ref) {
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return inView
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const principal = payload.find((p) => p.dataKey === 'principal')?.value ?? 0
  const profit = payload.find((p) => p.dataKey === 'profit')?.value ?? 0
  return (
    <div className="tip">
      <strong>{label}</strong>
      <span>합계 {koreanUnit(principal + profit)}</span>
      <span className="tip-profit">불어난 돈 {koreanUnit(profit)}</span>
    </div>
  )
}

function MoneyField({ id, label, value, onChange, presets, max }) {
  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="field-hint">{value > 0 ? koreanUnit(value) : ''}</span>
      </div>
      <div className="money">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={comma(value)}
          onChange={(e) => onChange(parseNumber(e.target.value, max))}
        />
        <span className="money-unit">원</span>
      </div>
      <div className="chips" role="group" aria-label={`${label} 빠른 선택`}>
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            className="chip"
            aria-pressed={value === p}
            onClick={() => onChange(p)}
          >
            {shortUnit(p)}
          </button>
        ))}
      </div>
    </div>
  )
}

function SliderField({ id, label, display, value, min, max, step, onChange, scale, children }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="field-value">{display}</span>
      </div>
      <input
        id={id}
        className="slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="slider-scale">
        <span>{scale[0]}</span>
        <span>{scale[1]}</span>
      </div>
      {children}
    </div>
  )
}

// "어떻게 계산했나요?" — 입력한 숫자로 계산 과정을 보여준다
function HowCalculated({ lump, perMonth, rate, years }) {
  const factor = 1 + rate / 100
  const lumpGrowth = Math.pow(factor, years)
  return (
    <div className="how">
      <Why title="어떻게 계산했나요?">
        <p>
          연 {rate}%는 <strong>1년이 지나면 {rate}% 불어난다</strong>는 뜻으로 계산해요. 매달
          조금씩 불어나고, 12달을 채우면 정확히 {rate}%가 돼요.
        </p>
        {lump > 0 && (
          <p>
            <strong>목돈 {koreanUnit(lump)}</strong>은 1년마다 ×{factor.toFixed(2)}씩 불어나요.
            {years}년이면 ×{lumpGrowth.toFixed(2)}배, 약 {koreanUnit(lump * lumpGrowth)}이 돼요.
          </p>
        )}
        {perMonth > 0 && (
          <p>
            <strong>매달 넣는 {koreanUnit(perMonth)}</strong>은 넣은 달부터 남은 기간만큼
            불어나요. 첫 달 돈은 거의 {years}년 내내 굴러가고, 마지막 달 돈은 거의 굴러가지
            못해요.
          </p>
        )}
        <p>
          <strong>목돈도 복리가 붙어요.</strong> 복리는 불어난 돈에 다시 수익이 붙는 거라,
          한 번 넣고 그대로 두면 복리 효과를 처음부터 온전히 받아요. 같은 금액이라면 한 번에
          넣는 쪽이 더 많이 불어나고, 목돈이 없어도 바로 시작할 수 있다는 게 적립식의 장점이에요.
        </p>
        <p>세금과 수수료는 빼지 않았어요. 실제로 받는 돈은 이보다 조금 적어요.</p>
      </Why>
    </div>
  )
}

const DROP_PRESETS = [20, 30, 50]

// "중간에 크게 떨어지면?" 비교 카드
function CrashCard({ lump, perMonth, rate, years, crashYear, dropPct }) {
  const sc = simulateCrash({
    initial: lump,
    monthly: perMonth,
    annualRate: rate,
    years,
    crashYear,
    dropPct,
  })
  const gap = sc.hold - sc.sold

  return (
    <section className="crash" aria-labelledby="crash-title">
      <h2 id="crash-title">
        {crashYear}년째에 {dropPct}% 떨어지면
      </h2>

      <dl className="crash-rows">
        <div>
          <dt>
            <i className="dot dot-base" />
            하락이 없었다면
          </dt>
          <dd>{koreanUnit(sc.base)}</dd>
        </div>
        <div className="is-hold">
          <dt>
            <i className="dot dot-hold" />
            떨어져도 계속 넣었다면
          </dt>
          <dd>{koreanUnit(sc.hold)}</dd>
        </div>
        <div>
          <dt>
            <i className="dot dot-sold" />
            그때 팔고 예금에 모았다면
          </dt>
          <dd>{koreanUnit(sc.sold)}</dd>
        </div>
      </dl>

      <p className="crash-gap">
        {gap > 0 ? (
          <>
            버틴 쪽이 판 쪽보다 <strong>{koreanUnit(gap)}</strong> 더 많아요. 떨어진 날 팔면 그
            손실이 확정되고, 이후 회복에 올라탈 기회도 놓치거든요.
          </>
        ) : (
          <>
            기대 수익률을 예금 금리(연 {DEPOSIT_RATE}%) 근처로 낮게 잡으면 판 쪽이 비슷하거나 더
            많을 수 있어요. 투자는 예금보다 높은 수익을 기대할 때 의미가 있어요.
          </>
        )}
      </p>

      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={sc.rows} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="rgba(127,127,127,0.18)" />
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            interval={Math.max(0, Math.ceil(years / 6) - 1)}
            tick={{ fontSize: 11, fill: '#8a8fa8' }}
          />
          <Tooltip
            formatter={(value, name) => [
              koreanUnit(value),
              { base: '하락 없음', hold: '버팀', sold: '팔았음' }[name],
            ]}
          />
          <Line type="monotone" dataKey="base" stroke="#9aa0bf" strokeWidth={2} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="sold" stroke="#c2410c" strokeWidth={2} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="hold" stroke="#3346f5" strokeWidth={3} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>

      <Why title="이 비교는 어떻게 했나요?">
        <p>
          같은 돈을 같은 방식으로 넣는다고 보고, {crashYear}년째 마지막 달에 {dropPct}% 하락이 한
          번 온다고 가정했어요.
        </p>
        <p>
          하락 뒤에 크게 반등하는 건 따로 가정하지 않았어요. 실제 시장은 크게 떨어진 뒤 회복한
          경우가 많았지만, 언제 얼마나 회복할지는 아무도 보장할 수 없어요.
        </p>
        <p>
          판 경우는 바닥에서 판 돈과 이후 매달 넣는 돈을 예금(연 {DEPOSIT_RATE}% 가정)에 모은다고
          계산했어요.
        </p>
        <p>
          이 비교는 여러 곳에 나눠 담은 지수 투자를 전제로 해요. 개별 주식이나 코인은 다시
          회복한다는 보장이 없어요.
        </p>
      </Why>
    </section>
  )
}

export default function Calculator({ initialRate = 5, onBack }) {
  const [mode, setMode] = useState('monthly')
  const [crashOn, setCrashOn] = useState(false)
  const [crashYear, setCrashYear] = useState(5)
  const [dropPct, setDropPct] = useState(30)
  const [initial, setInitial] = useState(10_000_000)
  const [monthly, setMonthly] = useState(300_000)
  const [rate, setRate] = useState(initialRate)
  const [years, setYears] = useState(10)

  // 고른 방식에 해당하는 금액만 계산에 넣는다
  const lump = mode === 'monthly' ? 0 : initial
  const perMonth = mode === 'lump' ? 0 : monthly

  const total = calculate(lump, perMonth, rate, years)
  const principal = lump + perMonth * years * 12
  const profit = Math.max(0, total - principal)
  const data = yearlyData(lump, perMonth, rate, years)
  const modeInfo = MODES.find((m) => m.key === mode)
  // 하락은 마지막 해 전까지만 고를 수 있다 (그 뒤를 봐야 비교가 되니까)
  const canCrash = years >= 2
  const cy = Math.min(crashYear, years - 1)
  const principalShare = total > 0 ? (principal / total) * 100 : 100
  const multiple = principal > 0 ? total / principal : 0

  const shownTotal = useTween(total)
  const stageRef = useRef(null)
  const stageVisible = useInView(stageRef)

  return (
    <div className="page">
      <TopBar onBack={onBack} />

      <div className="layout">
        <section className="controls" aria-labelledby="calc-title">
          <h1 id="calc-title" className="page-title">
            <span className="t-strong">{modeInfo.title[0]}</span>
            <span className="t-serif">{modeInfo.title[1]}</span>
          </h1>

          <div className="mode" role="group" aria-label="투자 방식">
            {MODES.map((m) => (
              <button
                key={m.key}
                type="button"
                className="mode-btn"
                aria-pressed={mode === m.key}
                onClick={() => setMode(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode !== 'monthly' && (
            <MoneyField
              id="initial"
              label="한 번에 넣을 목돈"
              value={initial}
              onChange={setInitial}
              presets={INITIAL_PRESETS}
              max={LIMITS.initial}
            />
          )}

          {mode !== 'lump' && (
            <MoneyField
              id="monthly"
              label="매달 넣을 돈"
              value={monthly}
              onChange={setMonthly}
              presets={MONTHLY_PRESETS}
              max={LIMITS.monthly}
            />
          )}

          <SliderField
            id="rate"
            label="1년 기대 수익률"
            display={`${rate}%`}
            value={rate}
            min={0}
            max={20}
            step={0.5}
            onChange={setRate}
            scale={['0%', '20%']}
          >
            <div className="chips" role="group" aria-label="성향별 예시 수익률">
              {RATE_PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  className="chip"
                  aria-pressed={rate === p.value}
                  onClick={() => setRate(p.value)}
                >
                  {p.label} {p.value}%
                </button>
              ))}
            </div>
            {rate >= 20 && (
              <p className="warn">장기간 연 20% 수익은 현실적으로 매우 드뭅니다.</p>
            )}
          </SliderField>

          <SliderField
            id="years"
            label="투자 기간"
            display={`${years}년`}
            value={years}
            min={1}
            max={40}
            step={1}
            onChange={setYears}
            scale={['1년', '40년']}
          />

          <div className="field crash-field">
            <button
              type="button"
              className="switch"
              role="switch"
              aria-checked={crashOn}
              onClick={() => setCrashOn(!crashOn)}
              disabled={!canCrash}
            >
              <span className="switch-track" aria-hidden="true">
                <span className="switch-thumb" />
              </span>
              <span className="switch-text">
                중간에 크게 떨어지면?
                <span className="switch-sub">
                  {canCrash ? '버텼을 때와 팔았을 때를 비교해봐요' : '기간을 2년 이상으로 늘려주세요'}
                </span>
              </span>
            </button>

            {crashOn && canCrash && (
              <div className="crash-settings">
                <SliderField
                  id="crash-year"
                  label="떨어지는 시점"
                  display={`${cy}년째`}
                  value={cy}
                  min={1}
                  max={years - 1}
                  step={1}
                  onChange={setCrashYear}
                  scale={['1년째', `${years - 1}년째`]}
                />
                <div className="chips" role="group" aria-label="하락 폭">
                  {DROP_PRESETS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className="chip"
                      aria-pressed={dropPct === d}
                      onClick={() => setDropPct(d)}
                    >
                      {d}% 하락
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="results">
        <section className="stage" ref={stageRef} aria-label="계산 결과">
          <p className="stage-caption">{years}년 뒤 예상 금액</p>
          <p className="stage-amount">{koreanUnit(shownTotal)}</p>
          <p className="stage-exact">{won(total)}</p>

          {multiple >= 1.05 && (
            <p className="stage-badge">넣은 돈의 {multiple.toFixed(1)}배</p>
          )}

          <div className="split">
            <div className="split-bar" aria-hidden="true">
              <span className="split-principal" style={{ width: `${principalShare}%` }} />
              <span className="split-profit" style={{ width: `${100 - principalShare}%` }} />
            </div>
            <dl className="split-legend">
              <div>
                <dt>
                  <i className="dot dot-principal" />
                  넣은 돈
                </dt>
                <dd>{koreanUnit(principal)}</dd>
              </div>
              <div>
                <dt>
                  <i className="dot dot-profit" />
                  불어난 돈
                </dt>
                <dd>{koreanUnit(profit)}</dd>
              </div>
            </dl>
          </div>

          <div className="chart">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={data} barCategoryGap="18%">
                <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.12)" />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  interval={Math.max(0, Math.ceil(years / 6) - 1)}
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.08)' }} />
                <Bar dataKey="principal" stackId="a" fill="#9FB4FF" isAnimationActive={false} />
                <Bar
                  dataKey="profit"
                  stackId="a"
                  fill="#FFD84D"
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {crashOn && canCrash && (
          <CrashCard
            lump={lump}
            perMonth={perMonth}
            rate={rate}
            years={years}
            crashYear={cy}
            dropPct={dropPct}
          />
        )}
        </div>
      </div>

      <HowCalculated lump={lump} perMonth={perMonth} rate={rate} years={years} />

      <p className="disclaimer">
        이 숫자는 예시이며 보장된 수익률이 아닙니다. 세금과 수수료는 반영하지 않았습니다.
        본 서비스는 교육 목적의 참고 자료이며 투자 자문이 아닙니다.
      </p>

      <div className={`dock${stageVisible ? '' : ' is-visible'}`} aria-hidden="true">
        <span className="dock-label">{years}년 뒤</span>
        <span className="dock-amount">{koreanUnit(shownTotal)}</span>
      </div>
    </div>
  )
}
```

## src/screens/Dividend.jsx
<a id="src-screens-dividend-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import { koreanUnit } from '../lib/format'
import {
  BY_AGE,
  CHECKS,
  CLOSING,
  HIGH_YIELD,
  MIDDLE_PATH,
  TAX_LINE,
} from '../data/dividend'

const TARGETS = [1_000_000, 2_000_000, 3_000_000, 5_000_000]
const YEARS = [10, 20, 30]
const AFTER_TAX = 1 - 0.154

function Slider({ id, label, value, min, max, step, onChange, display }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="field-value">{display}</span>
      </div>
      <input
        id={id}
        className="slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="slider-scale">
        <span>
          {min}
          {'%'}
        </span>
        <span>
          {max}
          {'%'}
        </span>
      </div>
    </div>
  )
}

export default function Dividend({ onBack }) {
  const [target, setTarget] = useState(2_000_000)
  const [yieldPct, setYieldPct] = useState(4)
  const [inflation, setInflation] = useState(3)

  const annual = target * 12
  const gross = annual / (yieldPct / 100)
  const net = annual / AFTER_TAX / (yieldPct / 100)
  const overTax = annual > TAX_LINE
  const halfYears = Math.round(72 / inflation)
  const real = YEARS.map((y) => ({ y, value: target / Math.pow(1 + inflation / 100, y) }))

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">배당만으로</span>
        <span className="t-serif">살 수 있을까?</span>
      </h1>
      <p className="learn-lead">
        매달 배당이 들어오는 삶은 누구나 꿈꿔요. 얼마가 있어야 하는지, 그리고 시간이 지나면 그
        돈의 가치가 어떻게 되는지 숫자로 확인해봐요.
      </p>

      <div className="field">
        <div className="field-head">
          <span className="field-label">매달 받고 싶은 배당</span>
          <span className="field-value">{koreanUnit(target)}</span>
        </div>
        <div className="chips" role="group" aria-label="매달 받고 싶은 배당">
          {TARGETS.map((t) => (
            <button
              key={t}
              type="button"
              className="chip"
              aria-pressed={target === t}
              onClick={() => setTarget(t)}
            >
              {koreanUnit(t).replace(/원$/, '')}
            </button>
          ))}
        </div>
      </div>

      <Slider
        id="yield"
        label="배당수익률 (1년)"
        value={yieldPct}
        min={2}
        max={10}
        step={0.5}
        onChange={setYieldPct}
        display={`${yieldPct}%`}
      />
      {yieldPct > HIGH_YIELD && (
        <p className="warn">
          배당수익률이 이렇게 높다면 커버드콜처럼 오를 때 이익을 포기하는 구조이거나, 주가가
          떨어져서 수익률이 높아 보이는 경우일 수 있어요.
        </p>
      )}

      <Slider
        id="inflation"
        label="물가 상승률 (1년)"
        value={inflation}
        min={1}
        max={5}
        step={0.5}
        onChange={setInflation}
        display={`${inflation}%`}
      />

      <section className="type-stage div-stage" aria-label="필요한 원금">
        <p className="type-caption">매달 {koreanUnit(target)}을 받으려면</p>
        <p className="type-name div-amount">{koreanUnit(gross)}</p>
        <p className="type-headline">
          세금 떼기 전, 배당수익률 {yieldPct}% 기준이에요. 배당소득세 15.4%를 떼고도{' '}
          {koreanUnit(target)}을 받으려면 약 {koreanUnit(net)}이 필요해요.
        </p>
      </section>

      {overTax && (
        <div className="caution-box div-tax">
          <h3>이 금액이면 세금 계산이 달라져요</h3>
          <p>
            1년 배당 {koreanUnit(annual)}은 2,000만원을 넘어요. 넘는 부분은 다른 소득과 합쳐 최고
            49.5%(지방소득세 포함)까지 과세될 수 있고, 건강보험 피부양자 자격을 잃을 수도 있어요.
            실제로 손에 쥐는 돈은 위 계산보다 적을 수 있어요.
          </p>
        </div>
      )}

      <section className="div-real" aria-labelledby="real-title">
        <h2 id="real-title">배당이 늘지 않는다면, 지금의 {koreanUnit(target)}은</h2>
        <ul className="real-rows">
          {real.map((r) => (
            <li key={r.y}>
              <span className="real-year">{r.y}년 뒤</span>
              <span className="real-bar" aria-hidden="true">
                <span style={{ width: `${(r.value / target) * 100}%` }} />
              </span>
              <span className="real-value">{koreanUnit(r.value)}어치</span>
            </li>
          ))}
        </ul>
        <p className="real-note">
          물가가 연 {inflation}%씩 오르면 돈의 가치는 약 {halfYears}년 만에 절반이 돼요. 30대에
          배당 생활을 시작하면 50년 넘게 받아야 할 수도 있어서, 이 영향이 특히 커요.
        </p>
      </section>

      <section className="learn-section" aria-labelledby="checks-title">
        <h2 id="checks-title">따져봐야 할 네 가지</h2>
        <ol className="reasons">
          {CHECKS.map((c, i) => (
            <li key={c.title}>
              <span className="reason-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="learn-section" aria-labelledby="age-title">
        <h2 id="age-title">그래서 나이에 따라 달라요</h2>
        <div className="countries">
          {BY_AGE.map((a) => (
            <article key={a.who} className="country">
              <h3>{a.who}</h3>
              <p className="age-desc">{a.desc}</p>
            </article>
          ))}
        </div>
        <p className="note">{MIDDLE_PATH}</p>
        <p className="note">{CLOSING}</p>
      </section>

      <p className="disclaimer">
        이 계산은 배당수익률과 물가 상승률이 매년 같다고 가정한 단순 계산이며 투자 자문이
        아닙니다. 세금과 건강보험료 기준은 2026년 기준이고, 개인의 다른 소득과 재산에 따라
        달라질 수 있어요.
      </p>
    </div>
  )
}
```

## src/screens/Extras.jsx
<a id="src-screens-extras-jsx"></a>

```jsx
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import {
  EXTRAS_DISCLAIMER,
  EXTRAS_LEAD,
  GOLD,
  GOLD_COMPARE,
  GOLD_TIP,
  GOLD_WAYS,
} from '../data/extras'

function GoldBar({ size }) {
  // 크기가 커질수록 골드바도 커 보이게
  const w = { '1g': 18, '100g': 34, '1kg': 54 }[size]
  return (
    <svg viewBox="0 0 60 40" width={w * 1.4} height={w * 0.95} aria-hidden="true">
      <path d="M10 30 L16 12 H44 L50 30 Z" fill="#f5c542" />
      <path d="M16 12 H44 L41 18 H19 Z" fill="#ffe08a" />
      <path d="M10 30 H50" stroke="#c9971c" strokeWidth="2" />
    </svg>
  )
}

export default function Extras({ onBack }) {
  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">이런 것도</span>
        <span className="t-serif">있어요</span>
      </h1>
      <p className="learn-lead">{EXTRAS_LEAD}</p>

      <section className="learn-section" aria-labelledby="gold-title">
        <h2 id="gold-title">
          {GOLD.title}
          <span className="h2-sub">{GOLD.sub}</span>
        </h2>
        <p className="learn-lead">{GOLD.what}</p>

        <ol className="gold-steps" aria-label="금을 모아 실물로 받기까지">
          {GOLD.steps.map((s) => (
            <li key={s.amount}>
              <span className="gold-visual">
                <GoldBar size={s.amount} />
              </span>
              <strong className="gold-amount">{s.amount}</strong>
              <span className="gold-label">{s.label}</span>
              <span className="gold-desc">{s.desc}</span>
            </li>
          ))}
        </ol>

        <dl className="criteria">
          {GOLD.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="caution-box gold-withdraw">
          <h3>실물로 받기 전에</h3>
          <p>{GOLD.withdrawNote}</p>
        </div>

        <div className="checklists">
          <div className="checklist checklist-fit">
            <h3>좋은 점</h3>
            <ul>
              {GOLD.good.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="checklist checklist-unfit">
            <h3>감당해야 할 것</h3>
            <ul>
              {GOLD.bear.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="sub-title">금에 투자하는 네 가지 방법</h3>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">항목</span>
                </th>
                {GOLD_WAYS.map((w) => (
                  <th key={w.key} scope="col" className={w.key === 'krx' ? 'is-focus' : undefined}>
                    {w.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GOLD_COMPARE.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {GOLD_WAYS.map((w) => (
                    <td key={w.key} className={w.key === 'krx' ? 'is-focus' : undefined}>
                      {row[w.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">{GOLD_TIP}</p>
        <Why title="금에는 왜 배당이 없나요?">
          <p>
            주식은 회사가 번 돈을, 채권은 이자를, 부동산은 임대료를 나눠줘요. 금은 그 자체로는 돈을
            벌어오지 않는 물건이라 나눠줄 게 없어요. 그래서 금의 수익은 오로지 금값이 오르는 데서만
            나와요.
          </p>
          <p>
            대신 경제가 불안할 때 사람들이 금을 찾는 경우가 많아서, 주식이 흔들릴 때 버팀목 역할을
            하기도 해요. 그래서 수익을 내는 주력보다는 흔들림을 줄이는 보조로 많이 써요.
          </p>
        </Why>
      </section>

      <p className="disclaimer">{EXTRAS_DISCLAIMER}</p>
    </div>
  )
}
```

## src/screens/Feedback.jsx
<a id="src-screens-feedback-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'

// 앱 평가 (Netlify Forms로 익명 전송, 사이트 주인만 Netlify 관리 화면에서 볼 수 있음)
// index.html에 같은 이름(feedback)의 숨은 폼이 있어야 Netlify가 배포할 때 폼을 인식한다.

const LABELS = ['', '별로예요', '아쉬워요', '보통이에요', '좋아요', '최고예요']
const SENT_KEY = 'invest-compass:feedback-at'

// 글을 쓰지 않아도 누르기만 하면 남길 수 있는 선택지
const HELPFUL = ['성향 진단', '계좌 안내', '복리 계산기', '하락 시나리오', '모의투자', '해외 투자', '용어 사전', '금테크']
const CONFUSING = ['용어가 어려웠어요', '화면이 너무 많아요', '결과가 나와 안 맞았어요', '숫자가 많아 복잡해요', '딱히 없었어요']

const QUESTIONS = [
  { name: 'lacking', label: '부족했던 점', placeholder: '이해하기 어려웠거나 정보가 모자랐던 부분' },
  { name: 'regret', label: '아쉬웠던 점', placeholder: '불편했거나 기대와 달랐던 부분' },
  { name: 'wish', label: '있으면 좋겠는 기능', placeholder: '이런 게 있으면 더 쓸 것 같다' },
]

const isLocal = () => ['localhost', '127.0.0.1', ''].includes(window.location.hostname)

function Star({ filled }) {
  return (
    <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
      <path
        d="M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L12 16.5l-5.4 2.9 1.2-5.9L3.4 9.4l6-.7z"
        fill={filled ? 'var(--sun)' : 'none'}
        stroke={filled ? 'var(--sun)' : 'var(--muted)'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Feedback({ onBack }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [texts, setTexts] = useState({ lacking: '', regret: '', wish: '' })
  const [helpful, setHelpful] = useState([])
  const [confusing, setConfusing] = useState([])

  const toggle = (list, setList, item) =>
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item])
  const [status, setStatus] = useState('idle') // idle | sending | done | local | offline | rejected
  const [code, setCode] = useState(null)
  const [sentBefore] = useState(() => {
    try {
      return Boolean(localStorage.getItem(SENT_KEY))
    } catch {
      return false
    }
  })

  const shown = hover || rating

  const submit = async (e) => {
    e.preventDefault()
    if (!rating) return

    // 내 컴퓨터(로컬)에서는 Netlify가 없어서 저장되지 않는다
    if (isLocal()) {
      setStatus('local')
      return
    }

    setStatus('sending')
    try {
      const body = new URLSearchParams({
        'form-name': 'feedback',
        rating: String(rating),
        helpful: helpful.join(', '),
        confusing: confusing.join(', '),
        ...texts,
        'bot-field': '',
      })
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) {
        // 서버가 거절함: 대부분 Netlify가 아직 폼을 모르는 경우(404)
        setCode(res.status)
        setStatus('rejected')
        return
      }
      try {
        localStorage.setItem(SENT_KEY, new Date().toISOString())
      } catch {
        // 저장이 막혀도 전송은 끝났다
      }
      setStatus('done')
    } catch {
      // 요청 자체가 나가지 못함: 실제 인터넷 문제
      setStatus('offline')
    }
  }

  if (status === 'done') {
    return (
      <div className="screen">
        <TopBar onBack={onBack} />
        <section className="type-stage fb-done">
          <p className="type-caption">평가를 보냈어요</p>
          <p className="type-name">고마워요!</p>
          <p className="type-headline">남겨주신 의견은 이 앱을 만드는 데 큰 도움이 됩니다.</p>
        </section>
        <button type="button" className="btn-secondary" onClick={onBack}>
          돌아가기
        </button>
      </div>
    )
  }

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">이 앱,</span>
        <span className="t-serif">어땠나요?</span>
      </h1>
      <p className="learn-lead">
        {sentBefore
          ? '지난번에도 남겨주셨네요. 고마워요. 달라진 점이 있으면 또 알려주세요.'
          : '별점과 함께 아쉬웠던 점을 남겨주시면 이 앱을 만드는 데 큰 도움이 됩니다.'}
      </p>

      <form className="fb" onSubmit={submit}>
        <fieldset className="fb-stars">
          <legend className="field-label">별점</legend>
          <div className="stars" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className="star-btn"
                aria-label={`별 ${n}개, ${LABELS[n]}`}
                aria-pressed={rating === n}
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onFocus={() => setHover(n)}
                onBlur={() => setHover(0)}
              >
                <Star filled={n <= shown} />
              </button>
            ))}
          </div>
          <p className="stars-label" aria-live="polite">
            {shown ? `${shown}점, ${LABELS[shown]}` : '별을 눌러 점수를 골라주세요'}
          </p>
        </fieldset>

        <fieldset className="fb-pick">
          <legend className="field-label">
            가장 도움이 된 기능 <span className="fb-optional">(여러 개 선택 가능)</span>
          </legend>
          <div className="chips">
            {HELPFUL.map((h) => (
              <button
                key={h}
                type="button"
                className="chip"
                aria-pressed={helpful.includes(h)}
                onClick={() => toggle(helpful, setHelpful, h)}
              >
                {h}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="fb-pick">
          <legend className="field-label">
            헷갈렸던 부분 <span className="fb-optional">(여러 개 선택 가능)</span>
          </legend>
          <div className="chips">
            {CONFUSING.map((c) => (
              <button
                key={c}
                type="button"
                className="chip"
                aria-pressed={confusing.includes(c)}
                onClick={() => toggle(confusing, setConfusing, c)}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        {QUESTIONS.map((q) => (
          <label key={q.name} className="fb-field">
            <span className="field-label">
              {q.label} <span className="fb-optional">(선택)</span>
            </span>
            <textarea
              name={q.name}
              rows={3}
              maxLength={1000}
              placeholder={q.placeholder}
              value={texts[q.name]}
              onChange={(e) => setTexts({ ...texts, [q.name]: e.target.value })}
            />
          </label>
        ))}

        {/* 스팸 방지용. 사람에게는 보이지 않는다 */}
        <input type="text" name="bot-field" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <p className="fb-privacy">
          이름이나 연락처는 받지 않아요. 다만 스팸을 막기 위해 접속 정보(IP 주소)가 사이트 운영
          서비스(Netlify)에 함께 기록돼요. 남긴 내용은 이 앱을 만든 사람만 볼 수 있어요. 개인정보는
          적지 말아주세요.
        </p>

        {status === 'local' && (
          <p className="warn">
            지금은 내 컴퓨터에서 실행 중이라 저장되지 않아요. Netlify 주소에서 남겨주세요.
          </p>
        )}
        {status === 'offline' && (
          <p className="warn">보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러주세요.</p>
        )}
        {status === 'rejected' && (
          <p className="warn">
            지금은 평가를 받을 준비가 안 됐어요 (오류 {code}). 잠시 후 다시 시도해주세요.
          </p>
        )}

        <button type="submit" className="btn-primary" disabled={!rating || status === 'sending'}>
          {status === 'sending' ? '보내는 중' : '평가 보내기'}
          {!rating && <span className="btn-sub">별점을 먼저 골라주세요</span>}
        </button>
      </form>
    </div>
  )
}
```

## src/screens/Global.jsx
<a id="src-screens-global-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import { usHoursKst } from '../lib/marketHours'
import Why from '../components/Why'
import {
  COUNTRIES,
  GLOBAL_RULES,
  HOURS_KR,
  HOURS_US,
  LISTING_CHOICE,
  LISTING_NOTE,
  MIX_NOTE,
  TOP_US,
  WAYS,
  WAY_COMPARE,
  WAY_PROS_CONS,
  WHY_ABROAD,
  WHY_CAUTION,
} from '../data/global'

const LEVEL_TEXT = { 3: '매우 큼', 2: '큼', 1: '작음' }

function Meter({ level }) {
  return (
    <span className="meter" aria-label={`세계 영향력 ${LEVEL_TEXT[level]}`}>
      {[1, 2, 3].map((n) => (
        <i key={n} className={n <= level ? 'on' : undefined} />
      ))}
      <span className="meter-text">{LEVEL_TEXT[level]}</span>
    </span>
  )
}

function ProsCons({ data }) {
  return (
    <div className="proscons">
      <h3>{data.title}</h3>
      <div className="checklists">
        <div className="checklist checklist-fit">
          <h4>좋은 점</h4>
          <ul>
            {data.good.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div className="checklist checklist-unfit">
          <h4>감당해야 할 것</h4>
          <ul>
            {data.bear.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// 순위 목록 (실시간 시세 대신 시가총액과 업종만, 로고 대신 이름 두 글자)
// 앞 두 글자가 겹치는 기업은 따로 정한다
const MONO = { Microsoft: 'MS', 'Micron Technology': 'MU', 'Berkshire Hathaway': 'BH' }
function TopList() {
  const sectors = ['전체', ...new Set(TOP_US.list.map((c) => c.sector))]
  const [sector, setSector] = useState('전체')
  const rows = TOP_US.list.map((c, i) => ({ ...c, rank: i + 1 })).filter((c) => sector === '전체' || c.sector === sector)

  return (
    <div className="tl">
      <div className="tl-pills" role="group" aria-label="업종 고르기">
        <span className="tl-pill is-static">시가총액순</span>
        {sectors.map((x) => (
          <button key={x} type="button" className="tl-pill" aria-pressed={sector === x} onClick={() => setSector(x)}>
            {x}
          </button>
        ))}
      </div>

      <p className="tl-banner">
        이 10곳은 <strong>S&amp;P 500 ETF 하나</strong>에 이미 다 들어 있어요
      </p>

      <div className="tl-head" aria-hidden="true">
        <span>#</span>
        <span>기업</span>
        <span>시가총액</span>
      </div>
      <ol className="tl-rows">
        {rows.map((c) => (
          <li key={c.en} className="tl-row">
            <span className={`tl-rank${c.rank <= 3 ? ` is-medal m${c.rank}` : ''}`}>{c.rank}</span>
            <span className="tl-mono" aria-hidden="true">
              {MONO[c.en] ?? c.en.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
            </span>
            <span className="tl-name">
              <strong>{c.name}</strong>
              <span>
                {c.ticker} · {c.sector}
              </span>
            </span>
            <span className="tl-cap">
              {c.cap.toFixed(1)}
              <small>조 달러</small>
            </span>
          </li>
        ))}
      </ol>
      <p className="basis">
        {TOP_US.asOf}. {TOP_US.note}
      </p>
    </div>
  )
}

export default function Global({ onBack }) {
  const us = usHoursKst()
  const cell = (row, key) =>
    row.key === 'hours' && key !== 'domEtf' ? `${us.text} (${us.label})` : row[key]

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">해외 투자,</span>
        <span className="t-serif">어떻게 볼까</span>
      </h1>
      <p className="learn-lead">
        무엇을 사라는 게 아니라, 방식마다 무엇을 얻고 무엇을 감당해야 하는지 비교해드려요.
      </p>
      {!GLOBAL_RULES.verified && (
        <p className="draft-badge">세금 규정은 아직 검증 전 초안이에요</p>
      )}

      <section className="learn-section" aria-labelledby="why-title">
        <h2 id="why-title">왜 해외를 보나요</h2>
        <ol className="reasons">
          {WHY_ABROAD.map((w, i) => (
            <li key={w.title}>
              <span className="reason-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="caution-box">
          <h3>그래도 알아둘 것</h3>
          <ul className="bullets bullets-caution">
            {WHY_CAUTION.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="learn-section" aria-labelledby="countries-title">
        <h2 id="countries-title">나라별로 얼마나 영향을 주나요</h2>
        <p className="learn-lead">
          한국 경제와 주식시장은 다른 나라의 금리, 경기, 산업에 크게 영향을 받아요. 영향이 들어오는
          통로를 알면 뉴스를 볼 때 왜 한국 증시가 움직이는지 이해하기 쉬워져요.
        </p>
        <div className="countries">
          {COUNTRIES.map((c) => (
            <article key={c.key} className={`country${c.key === 'kr' ? ' is-home' : ''}`}>
              <div className="country-head">
                <h3>{c.name}</h3>
                <Meter level={c.level} />
              </div>
              <p className="country-weight">{c.weight}</p>
              <ul className="bullets">
                {c.channels.map((ch) => (
                  <li key={ch}>{ch}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-section" aria-labelledby="ways-title">
        <h2 id="ways-title">ETF와 개별 주식, 무엇이 다른가요</h2>
        <ProsCons data={WAY_PROS_CONS.etf} />
        <ProsCons data={WAY_PROS_CONS.stock} />

        <h3 className="sub-title">세 가지 방식 한눈에 비교</h3>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">항목</span>
                </th>
                {WAYS.map((w) => (
                  <th key={w.key} scope="col">
                    {w.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WAY_COMPARE.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {WAYS.map((w) => (
                    <td key={w.key}>{cell(row, w.key)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">국내 상장과 미국 상장, 무엇을 고를까</h3>
        <div className="listing">
          {LISTING_CHOICE.map((c) => (
            <article key={c.who} className="listing-card">
              <p className="listing-who">{c.who}</p>
              <p className="listing-pick">{c.pick}</p>
              <p className="listing-why">{c.why}</p>
            </article>
          ))}
        </div>
        <p className="learn-lead listing-note">{LISTING_NOTE}</p>

        <Why title="거래 시간 자세히">
          <p>
            <strong>한국</strong> {HOURS_KR}
          </p>
          <p>
            <strong>미국</strong> {HOURS_US} 오늘은 {us.label}이라 한국 시간 {us.text}에 열려요.
          </p>
        </Why>
        <p className="note">{MIX_NOTE}</p>
      </section>

      <section className="learn-section" aria-labelledby="top-title">
        <h2 id="top-title">미국 대표 기업 10곳</h2>
        <TopList />
        <Why title="상위 기업 목록에서 보이는 것">
          <p>{TOP_US.concentration}</p>
          <p>{TOP_US.outside}</p>
          <p>
            지수 ETF를 사면 오르는 기업의 비중은 자연히 커지고 줄어드는 기업은 작아져요. 누가
            1위가 될지 맞히지 않아도 시장이 알아서 순서를 바꿔준다는 게 지수 투자의 장점이에요.
          </p>
        </Why>
      </section>

      <p className="disclaimer">
        이 화면은 교육용 정보이며 특정 국가, 기업, 상품에 대한 투자 추천이 아닙니다. 세금 규정과
        기업 순위는 바뀔 수 있으니 실제 투자 전에 금융회사와 공식 자료로 확인하세요.
      </p>
    </div>
  )
}
```

## src/screens/Goal.jsx
<a id="src-screens-goal-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import { koreanUnit } from '../lib/format'
import {
  AMOUNTS,
  CRASH,
  GROW,
  INFLATION,
  MILESTONES,
  RATES,
  SAVINGS_RATE,
  TARGET,
  diffText,
  duration,
  earnings,
  monthsTo,
  presentValue,
} from '../lib/goal'
import { savingsInfo } from '../lib/rates'

const won = (man) => man * 10_000

function Switch({ checked, onChange, label, sub }) {
  return (
    <button type="button" className="switch goal-switch" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}>
      <span className="switch-track" aria-hidden="true">
        <span className="switch-thumb" />
      </span>
      <span className="switch-text">
        {label}
        <span className="switch-sub">{sub}</span>
      </span>
    </button>
  )
}

export default function Goal({ onBack, onPlan, initialMonthly = null }) {
  const [selected, setSelected] = useState(initialMonthly ?? 50) // 만원
  const [custom, setCustom] = useState('')
  const [grow, setGrow] = useState(false)
  const [crash, setCrash] = useState(false)

  const rows = AMOUNTS.includes(selected) ? AMOUNTS : [...AMOUNTS, selected].sort((a, b) => a - b)
  const monthly = won(selected)

  // 기본 (보통 5%, 조건 없음)
  const base = monthsTo(TARGET, monthly, RATES.mid)
  // 조건을 켰을 때
  const opts = { grow, crash }
  const withOpts = monthsTo(TARGET, monthly, RATES.mid, opts)
  const fast = monthsTo(TARGET, monthly, RATES.high, opts)
  const slow = monthsTo(TARGET, monthly, RATES.low, opts)
  const savings = monthsTo(TARGET, monthly, SAVINGS_RATE, opts)
  const crashApplies = crash && base > CRASH.month

  const milestones = MILESTONES.map((t) => ({ t, m: monthsTo(t, monthly, RATES.mid, opts) }))
  const lastM = milestones[milestones.length - 1].m
  const pv = presentValue(TARGET, withOpts)
  const earn = earnings(TARGET, RATES.mid)
  const earnRatio = Math.round((earn.month / monthly) * 100)
  const earnMan = Math.round(earn.month / 1e4)
  const barMax = Math.max(selected, earnMan)

  // 첫 1억은 수익률보다 저축액: 월 50→100만원 vs 적금→투자 (월 50만원 기준)
  const lessonSave = monthsTo(TARGET, won(50), RATES.mid) - monthsTo(TARGET, won(100), RATES.mid)
  const lessonRate = monthsTo(TARGET, won(50), SAVINGS_RATE) - monthsTo(TARGET, won(50), RATES.mid)

  const applyCustom = () => {
    const n = Math.round(Number(custom))
    if (n >= 10 && n <= 1000) setSelected(n)
  }

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <p className="sim-kicker">1억 목표</p>
      <h1 className="page-title">
        <span className="t-strong">1억, 한 달에 얼마씩</span>
        <span className="t-serif">몇 년이면 될까요?</span>
      </h1>
      <p className="learn-lead">
        매달 넣는 돈에 따라 1억까지 걸리는 시간을 투자와 적금으로 나란히 보여드려요. 금액을 눌러
        자세히 보세요.
      </p>

      {/* 기간표 */}
      <section aria-labelledby="table-title">
        <div className="goal-head" id="table-title">
          <span>매달</span>
          <span>투자 (연 5%)</span>
          <span>적금</span>
        </div>
        <ul className="goal-rows">
          {rows.map((a) => {
            const inv = monthsTo(TARGET, won(a), RATES.mid)
            const sav = monthsTo(TARGET, won(a), SAVINGS_RATE)
            const mine = a === selected
            return (
              <li key={a}>
                <button
                  type="button"
                  className={`goal-row${mine ? ' is-selected' : ''}`}
                  aria-pressed={mine}
                  onClick={() => setSelected(a)}
                >
                  <span className="goal-amount">
                    {a}만원{!AMOUNTS.includes(a) && <em>직접 입력</em>}
                  </span>
                  <span className="goal-inv">{duration(inv)}</span>
                  <span className="goal-sav">{duration(sav)}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="goal-custom">
          <label htmlFor="goal-custom">다른 금액</label>
          <div className="goal-custom-row">
            <input
              id="goal-custom"
              type="number"
              inputMode="numeric"
              min={10}
              max={1000}
              placeholder="예: 45"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && applyCustom()}
            />
            <span>만원</span>
            <button type="button" className="chip" onClick={applyCustom}>
              보기
            </button>
          </div>
        </div>
      </section>

      {/* 고른 금액 자세히 */}
      <section className="goal-detail" aria-labelledby="detail-title" aria-live="polite">
        <p className="goal-detail-kicker" id="detail-title">
          매달 {selected}만원이면
        </p>
        <p className="goal-big">약 {duration(withOpts)}</p>
        <p className="goal-range">
          투자 연 5% 기준 · 빠르면 {duration(fast)} (연 7%) · 늦으면 {duration(slow)} (연 3%)
        </p>

        {/* 중간 이정표 */}
        <div className="goal-track" aria-label="중간 이정표">
          <div className="goal-line" />
          {milestones.map(({ t, m }) => (
            <div key={t} className="goal-stop" style={{ left: `${Math.min(100, (m / lastM) * 100)}%` }}>
              <i />
              <strong>{koreanUnit(t).replace('원', '')}</strong>
              <span>{duration(m)}</span>
            </div>
          ))}
        </div>

        {/* 조건 바꿔보기 */}
        <div className="goal-switches">
          <Switch
            checked={grow}
            onChange={setGrow}
            label={`월급 오를 때 저축도 매년 ${GROW}%씩 늘리기`}
            sub={grow ? diffText(monthsTo(TARGET, monthly, RATES.mid, { crash }), withOpts) : '켜면 얼마나 빨라지는지 보여요'}
          />
          <Switch
            checked={crash}
            onChange={setCrash}
            label={`5년째에 시장이 ${CRASH.pct}% 떨어지면`}
            sub={
              !crash
                ? '켜면 얼마나 늦어지는지 보여요'
                : crashApplies
                  ? diffText(monthsTo(TARGET, monthly, RATES.mid, { grow }), withOpts) + '. 늦어질 뿐, 끝이 아니에요'
                  : '5년이 되기 전에 1억에 닿아서 영향이 없어요'
            }
          />
        </div>

        {/* 숫자 요약 */}
        <dl className="goal-facts">
          <div>
            <dt>같은 돈을 적금에 넣으면</dt>
            <dd>
              {duration(savings)}
              <span>{savings > withOpts ? `투자보다 ${duration(savings - withOpts)} 더` : ''}</span>
            </dd>
          </div>
          <div>
            <dt>그때의 1억, 지금 돈으로는</dt>
            <dd>
              약 {koreanUnit(Math.round(pv / 1e6) * 1e6)}
              <span>물가가 연 {INFLATION}%씩 오른다면</span>
            </dd>
          </div>
        </dl>
      </section>

      {/* 1억의 효과 */}
      <section className="goal-power" aria-labelledby="power-title">
        <p className="sim-kicker">1억이 되면 생기는 일</p>
        <h2 id="power-title">돈이 나만큼 일하기 시작해요</h2>
        <p>
          1억이 연 {RATES.mid}%로 불어나면 1년에 {koreanUnit(earn.year)}, 매달 약{' '}
          <strong>{koreanUnit(Math.round(earn.month / 1e4) * 1e4)}</strong>을 돈이 벌어와요.
          {earnRatio >= 100
            ? ` 지금 매달 넣는 ${selected}만원보다 많아요.`
            : ` 지금 매달 넣는 ${selected}만원의 ${earnRatio}%예요.`}
        </p>
        <div className="goal-bars" aria-hidden="true">
          <div>
            <span>내가 매달 넣는 돈</span>
            <i style={{ width: `${(selected / barMax) * 100}%` }} className="bar-me" />
            <em>{selected}만원</em>
          </div>
          <div>
            <span>1억이 매달 벌어오는 돈</span>
            <i style={{ width: `${(earnMan / barMax) * 100}%` }} className="bar-money" />
            <em>약 {earnMan}만원</em>
          </div>
        </div>
        <p className="goal-power-note">
          그래서 1억은 "부자가 되는 숫자"가 아니라, <strong>돈이 나를 도와주기 시작하는 숫자</strong>예요.
        </p>
      </section>

      {/* 핵심 교훈 */}
      <section className="goal-lesson" aria-labelledby="lesson-title">
        <h2 id="lesson-title">첫 1억은 수익률보다 저축액</h2>
        <ul>
          <li>
            매달 <strong>50만원 → 100만원</strong>으로 늘리면 <strong>{duration(lessonSave)}</strong> 빨라져요
          </li>
          <li>
            같은 50만원을 <strong>적금 → 투자</strong>로 바꾸면 <strong>{duration(lessonRate)}</strong> 빨라져요
          </li>
        </ul>
        <p>
          처음엔 높은 수익률을 찾는 것보다 <strong>꾸준히 넣는 금액을 늘리는 것</strong>이 훨씬 커요. 그리고 같은 30% 하락도 1천만원일 땐 300만원, 1억일 땐 3천만원이라,
          <strong> 금액이 작을 때 시작해서 흔들림에 익숙해지는 게</strong> 가장 싸게 배우는 방법이에요.
        </p>
      </section>

      <button type="button" className="sim-cta goal-to-plan" onClick={() => onPlan(selected)}>
        <span className="sim-cta-kicker">다음 단계</span>
        <strong>매달 {selected}만원, 어디에 어떻게 나눌까요?</strong>
        <span>비상금, 적금, ISA, 연금저축으로 나누는 예시 계획 보기</span>
      </button>

      <Why title="어떻게 계산했나요?">
        <p>
          투자는 연 수익률을 "1년 뒤 정확히 그만큼 불어난다"로 보고 매달 복리로 계산했어요. 보통 {RATES.mid}%, 빠르면 {RATES.high}%, 늦으면 {RATES.low}%로 범위를 보여드려요. 세금과 수수료는 빼지 않았어요.
        </p>
        <p>
          적금은 연 {savingsInfo().gross}%
          {savingsInfo().live ? `(${savingsInfo().live.month} 은행 12개월 적금 평균 기본금리, 금감원 공시)` : ' 가정'} 적금을 매년 다시 든다고
          단순화하고, 이자에 붙는 세금 15.4%를 뺐어요. 실제 적금은 상품마다 금리와 이자 계산 방식이 달라요.
        </p>
        <p>미래 수익률은 아무도 약속할 수 없어서, 위 기간은 "이 정도 걸릴 수 있다"는 참고용이에요.</p>
      </Why>

      <p className="disclaimer">교육용 계산이며 투자 자문이 아닙니다. 실제 결과는 시장 상황에 따라 달라질 수 있어요.</p>
    </div>
  )
}
```

## src/screens/Hub.jsx
<a id="src-screens-hub-jsx"></a>

```jsx
import TabBar from '../components/TabBar'

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
)

// 탭마다: featured(큰 카드 2~3개) + items(한 줄 목록). badge는 { text, done } 또는 null
function sections(tab, st) {
  const m = st.month
  const monthBadge = (done) => (done ? { text: `${m}월 기록함`, done: true } : { text: `${m}월 아직`, done: false })

  if (tab === 'tab-money')
    return {
      strong: '내 돈',
      serif: '어디로 가고 있나',
      lead: '이번 달 적고, 계획과 맞춰 보고, 몇 년 걸릴지 확인',
      featured: [
        { title: '이번 달 돈 관리', sub: '수입·모으기·쓴 돈을 한 번만 적으면 목적별 잔액이 자동으로', to: 'money', badge: monthBadge(st.moneyDone) },
        {
          title: '나만의 자금 계획',
          sub: st.plan ? '그릇별 금액 바꾸기 · 1억 도달 기간' : '1분이면 내 계획이 생겨요',
          to: 'plan',
          badge: st.plan ? { text: st.planMonthly ? `월 ${st.planMonthly}만원` : '계획 있음', done: true } : { text: '아직 없음', done: false },
        },
      ],
      items: [
        { title: '실행 체크리스트 · 백업', sub: '계좌 열기부터 자동이체까지, 기록 파일로 보관', to: 'track' },
        { title: '1억, 몇 년이면 될까', sub: '매달 넣는 돈별로 걸리는 시간', to: 'goal' },
        { title: '복리 계산기', sub: '매달·목돈 계산, 하락 시나리오', to: 'calc' },
        { title: '월말 한 줄 회고', sub: '이번 달 잘한 것 하나, 다음 달 바꿀 것 하나', to: 'retro', badge: st.reviewDone ? { text: '작성함', done: true } : null },
      ],
    }

  if (tab === 'tab-learn')
    return {
      strong: '배우기',
      serif: '겪어 보고, 알아 두기',
      lead: '순서대로 하면 계좌를 열 때쯤 뭘 사야 할지 스스로 보여요',
      featured: [
        {
          title: st.diag ? '투자 성향 다시 보기' : '나의 투자 성향은?',
          sub: '6문항 1분 · 떨어질 때 내가 어떻게 반응하는지',
          to: st.diag ? 'result' : 'quiz',
          badge: st.diag ? { text: '진단 완료', done: true } : { text: '시작 전', done: false },
        },
        { title: '떨어지면 어떻게 할지 연습', sub: '실제 코스피·S&P 500의 3년을 가상의 1,000만원으로', to: 'sim' },
      ],
      items: [
        {
          title: 'ISA·연금 계좌, 뭐가 다른지',
          sub: st.funds ? '내 돈에 맞는 계좌 다시 보기' : '3문항으로 내 돈의 성격부터',
          to: st.funds ? 'account' : 'funds',
          badge: st.funds ? { text: '확인함', done: true } : null,
        },
        { title: '적금·예금 금리, 지금 어느 정도?', sub: '금감원 공시 · 상품 이름 없이 시장 숫자만', to: 'rates' },
        { title: '막히는 단어 찾기', sub: '투자 용어 46개', to: 'words' },
        { title: '해외 투자, 어떻게 볼까', sub: 'ETF와 개별 주식, 미국 대표 기업 10곳', to: 'global' },
        { title: '배당만으로 살 수 있을까', sub: '필요한 원금과 물가의 영향', to: 'dividend' },
        { title: '책과 공식 사이트', sub: '투자 경험에 맞춘 수준별 추천', to: 'learn' },
        { title: '금테크는 어떤가', sub: '1g씩 모아 골드바로 받는 방법', to: 'extras' },
      ],
    }

  return {
    strong: '더보기',
    serif: '도구와 설정',
    lead: '가끔 필요한 것들',
    featured: [
      { title: '내 투자 구성 점검', sub: '지수·자산군 비중 점검 · 과거로 적립 체험 · 유튜브에서 본 것 확인', to: 'review' },
    ],
    items: [
      { title: '증권사 앱 고르기', sub: '증권사와 운용사의 차이, 비교 기준', to: 'brokers' },
      { title: '백업 · 다른 폰으로 옮기기', sub: 'JSON 내보내기 / 가져오기', to: 'backup' },
      { title: '이 앱 평가하기', sub: '별점과 아쉬운 점을 남겨주세요', to: 'feedback' },
    ],
  }
}

const Badge = ({ b }) => (b ? <span className={`hub-badge ${b.done ? 'done' : 'todo'}`}>{b.text}</span> : null)

export default function Hub({ tab, onTab, go, status, onClear }) {
  const s = sections(tab, status)

  return (
    <div className="screen hub">
      <h1 className="page-title">
        <span className="t-strong">{s.strong}</span>
        <span className="t-serif">{s.serif}</span>
      </h1>
      <p className="page-lead">{s.lead}</p>

      <div className="hub-cards">
        {s.featured.map((it) => (
          <button key={it.to} type="button" className="hub-card" onClick={() => go(it.to)}>
            <span className="hub-text">
              <strong>{it.title}</strong>
              <span className="sub">{it.sub}</span>
            </span>
            <span className="hub-card-side">
              <Badge b={it.badge} />
              <Arrow />
            </span>
          </button>
        ))}
      </div>

      <ul className="hub-list">
        {s.items.map((it) => (
          <li key={it.to + it.title}>
            <button type="button" className="hub-row" onClick={() => go(it.to)}>
              <span className="hub-text">
                <strong>{it.title}</strong>
                <span>{it.sub}</span>
              </span>
              <Badge b={it.badge} />
              <Arrow />
            </button>
          </li>
        ))}
      </ul>

      {tab === 'tab-more' && (
        <section className="hub-settings" aria-label="설정">
          <h2>설정</h2>
          <p className="hub-privacy">
            진단 결과·계획·돈 관리 기록은 이 브라우저의 <b>{window.location.host || '이 주소'}</b> 주소에만 저장돼요. 서버로 보내지 않아요.{' '}
            <button type="button" className="inline-link" onClick={onClear}>
              이 기기에서 모두 지우기
            </button>
          </p>
        </section>
      )}

      <p className="disclaimer">교육 목적의 서비스이며 투자 자문이 아니에요.</p>
      <TabBar current={tab} onTab={onTab} />
    </div>
  )
}
```

## src/screens/Learn.jsx
<a id="src-screens-learn-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import {
  BOOKS,
  CHANNEL_AVOID,
  CHANNEL_GOOD,
  CHANNEL_TIP,
  LEVELS,
  LEVEL_ORDER,
  SITES,
  bookSearchUrl,
  levelFor,
} from '../data/recommendations'

function Tags({ tags }) {
  return (
    <ul className="tags" aria-label="주제">
      {tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export default function Learn({ exp, onBack, onGlobal, onWords, onExtras }) {
  const mine = levelFor(exp)
  const [level, setLevel] = useState(mine)
  const books = BOOKS.filter((b) => b.level === level)

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="page-title">
        <span className="t-strong">더 알아보고</span>
        <span className="t-serif">싶다면</span>
      </h1>
      <p className="learn-lead">
        {exp
          ? `진단 때 답한 투자 경험에 맞춰 ${LEVELS[mine].name} 단계부터 보여드려요.`
          : '처음이라면 입문 단계부터 시작해보세요.'}
      </p>

      <button type="button" className="feature-link" onClick={onGlobal}>
        <span className="feature-link-title">해외 투자, 어떻게 볼까</span>
        <span className="feature-link-sub">
          ETF와 해외 개별 주식 비교, 미국·중국·대만의 영향력, 미국 상위 10개 기업
        </span>
      </button>

      <button type="button" className="feature-link feature-link-alt" onClick={onWords}>
        <span className="feature-link-title">투자 용어 사전</span>
        <span className="feature-link-sub">
          코스피·나스닥부터 커버드콜까지, 막히는 단어를 쉬운 말로. 배당만으로 살 수 있을지 계산도
          해봐요
        </span>
      </button>

      <button type="button" className="feature-link feature-link-gold" onClick={onExtras}>
        <span className="feature-link-title">이런 것도 있어요: 금테크</span>
        <span className="feature-link-sub">증권사에서 1g씩 금을 모으고, 100g이 되면 골드바로 받는 방법</span>
      </button>

      <section className="learn-section" aria-labelledby="books-title">
        <h2 id="books-title">책</h2>

        <div className="chips" role="group" aria-label="수준 고르기">
          {LEVEL_ORDER.map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={level === key}
              onClick={() => setLevel(key)}
            >
              {LEVELS[key].name}
              {key === mine && exp ? ' (내 수준)' : ''}
            </button>
          ))}
        </div>
        <p className="level-desc">{LEVELS[level].desc}</p>

        <div className="cards">
          {books.map((b) => (
            <article key={b.title} className="card">
              <h3>{b.title}</h3>
              {b.author && <p className="card-sub">{b.author}</p>}
              <p className="card-why">{b.why}</p>
              <Tags tags={b.tags} />
              <a className="card-link" href={bookSearchUrl(b)} target="_blank" rel="noreferrer">
                서점에서 찾아보기
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-section" aria-labelledby="sites-title">
        <h2 id="sites-title">믿을 만한 공식 사이트</h2>
        <div className="cards">
          {SITES.map((s) => (
            <article key={s.url} className="card">
              <h3>{s.name}</h3>
              <p className="card-why">{s.why}</p>
              <Tags tags={s.tags} />
              <a className="card-link" href={s.url} target="_blank" rel="noreferrer">
                사이트 열기
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-section" aria-labelledby="channels-title">
        <h2 id="channels-title">유튜브·뉴스레터 고르는 법</h2>
        <p className="learn-lead">
          특정 채널을 추천하는 대신, 좋은 채널과 피해야 할 채널을 가려내는 기준을 알려드려요.
        </p>
        <div className="checklists">
          <div className="checklist checklist-fit">
            <h3>이런 곳은 괜찮아요</h3>
            <ul>
              {CHANNEL_GOOD.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="checklist checklist-unfit">
            <h3>이런 곳은 피하세요</h3>
            <ul>
              {CHANNEL_AVOID.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
        <Why title="유사투자자문업이 뭔가요?">{CHANNEL_TIP}</Why>
      </section>

      <p className="disclaimer">
        추천 자료는 학습용이며 협찬이나 제휴가 없습니다. 책이나 사이트의 내용이 이 서비스의
        의견과 같다는 뜻은 아닙니다.
      </p>
    </div>
  )
}
```

## src/screens/Money.jsx
<a id="src-screens-money-jsx"></a>

```jsx
import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar'
import {
  CATS,
  FIXED_CATS,
  VARY_CATS,
  TYPES,
  load,
  save,
  summary,
  balances,
  planTargets,
  today,
  thisYm,
  endOf,
  ymOf,
  shiftMonth,
  monthLabel,
  won,
  uid,
} from '../lib/money'

const SECTIONS = [
  ['tx', '거래'],
  ['funds', '목적별 잔액'],
  ['plan', '계획 대비'],
  ['flow', '소비 흐름'],
]

const digits = (v) => String(v ?? '').replace(/[^\d]/g, '').slice(0, 12)
const commas = (v) => (v ? Number(v).toLocaleString('ko-KR') : '')

// 원 단위 금액 칸 (쉼표 자동)
function WonInput({ value, onChange, label, big = false, onEnter }) {
  return (
    <span className={`mn-won${big ? ' is-big' : ''}`}>
      <input
        type="text"
        inputMode="numeric"
        placeholder="0"
        aria-label={label}
        value={commas(value)}
        onChange={(e) => onChange(digits(e.target.value))}
        onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
      />
      <span>원</span>
    </span>
  )
}

function Chips({ options, value, onChange, label }) {
  return (
    <div className="mn-chips" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" className="chip" aria-pressed={value === id} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  )
}

const Bar = ({ value, max, tone = '' }) => (
  <i className={`mn-bar ${tone}`} aria-hidden="true">
    <b style={{ width: `${max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0}%` }} />
  </i>
)

// 새 거래 창의 기본값. 모으기는 이번 달 아직 안 모은 계획이 있으면 그 목적과 금액으로 채워 둔다
function defaultSheet(type, data, month) {
  let to = type === 'transfer' ? 'emergency' : 'cash'
  let amount = ''
  if (type === 'transfer') {
    const s = summary(data, month, month === thisYm() ? planTargets(data)?.funds : null)
    const plan = s.plan.funds
    const first = data.funds.find((f) => (plan[f.id] || 0) - (s.net[f.id] || 0) > 0)
    if (first) {
      to = first.id
      amount = String(plan[first.id] - (s.net[first.id] || 0))
    }
  }
  return {
    type,
    amount,
    date: month === thisYm() ? today() : endOf(month),
    from: type === 'income' || type === 'refund' ? null : 'cash',
    to,
    category: type === 'expense' || type === 'refund' ? 'food' : 'etc',
    memo: '',
  }
}

// startSheet: 'transfer'처럼 들어오자마자 열 기록 창 (홈의 "모으기 기록"에서)
export default function Money({ onBack, startSheet = null }) {
  const [{ data, error, blocked }, setStore] = useState(load)
  const [month, setMonth] = useState(thisYm())
  const [section, setSection] = useState('tx')
  const [sheet, setSheet] = useState(() => (startSheet ? defaultSheet(startSheet, data, thisYm()) : null))
  const [msg, setMsg] = useState('')
  const [undo, setUndo] = useState(null)

  const targets = useMemo(() => planTargets(data), [data])
  // 이번 달에 따로 정한 계획이 없으면 내 계획 금액을 기본으로
  const s = useMemo(() => summary(data, month, month === thisYm() ? targets?.funds : null), [data, month, targets])
  const fundName = (id) => (id === 'cash' ? '생활비' : data.funds.find((f) => f.id === id)?.name ?? id)

  const commit = (next, note = '', keepUndo = null) => {
    try {
      if (blocked) throw new Error('저장된 기록을 읽지 못해 저장을 멈췄어요. 백업에서 가져온 뒤 다시 해 주세요.')
      const saved = save(next)
      setStore({ data: saved, error: '', blocked: false })
      setMsg(note)
      setUndo(keepUndo)
      return true
    } catch (e) {
      setMsg(e.message)
      return false
    }
  }

  // ---------- 기록 창 ----------
  const openSheet = (type, tx = null) => {
    if (tx) setSheet({ type: tx.type, id: tx.id, amount: String(tx.amount), date: tx.date, from: tx.from, to: tx.to, category: tx.category, memo: tx.memo })
    else setSheet(defaultSheet(type, data, month))
  }

  const saveSheet = () => {
    const f = sheet
    const amount = Number(f.amount)
    if (!amount) return setMsg('금액을 적어 주세요')
    const t = {
      id: f.id || uid(),
      date: f.date,
      type: f.type,
      amount,
      from: f.type === 'income' || f.type === 'refund' ? null : f.from,
      to: f.type === 'expense' ? null : f.type === 'income' ? 'cash' : f.to,
      category: f.type === 'expense' || f.type === 'refund' ? f.category : 'etc',
      memo: f.memo.trim(),
    }
    if (t.type === 'transfer' && t.from === t.to) return setMsg('보내는 곳과 받는 곳이 같아요')
    const next = { ...data, transactions: f.id ? data.transactions.map((x) => (x.id === f.id ? t : x)) : [...data.transactions, t] }
    // 기록 시작일보다 앞선 날짜면 시작일을 그 달 1일로 당긴다
    if (t.date < next.startDate) next.startDate = ymOf(t.date) + '-01'
    if (commit(next, f.id ? '고쳤어요' : `${TYPES[t.type]} ${won(amount)}을 적었어요`)) {
      setSheet(null)
      if (ymOf(t.date) !== month) setMonth(ymOf(t.date))
    }
  }

  const removeTx = () => {
    const before = data
    const next = { ...data, transactions: data.transactions.filter((x) => x.id !== sheet.id) }
    if (commit(next, '지웠어요', before)) setSheet(null)
  }

  const doUndo = () => {
    if (!undo) return
    const restored = { ...undo, revision: data.revision }
    commit(restored, '되돌렸어요')
  }

  // ---------- 목적·계획 고치기 ----------
  const editFund = (id, patch) => {
    if (id === 'cash') return commit({ ...data, openingCash: patch.opening ?? data.openingCash }, '시작 잔액을 고쳤어요')
    commit({ ...data, funds: data.funds.map((f) => (f.id === id ? { ...f, ...patch } : f)) }, '고쳤어요')
  }
  const setPlanFund = (id, amount) => {
    const p = data.plans[month] || { income: 0, funds: {}, limits: {} }
    const funds = { ...(Object.keys(p.funds).length ? p.funds : s.plan.funds) }
    if (amount > 0) funds[id] = amount
    else delete funds[id]
    commit({ ...data, plans: { ...data.plans, [month]: { ...p, funds } } })
  }
  const setLimit = (cat, amount) => {
    const p = data.plans[month] || { income: 0, funds: {}, limits: {} }
    const limits = { ...p.limits }
    if (amount > 0) limits[cat] = amount
    else delete limits[cat]
    commit({ ...data, plans: { ...data.plans, [month]: { ...p, limits } } })
  }
  const fillFromPlan = () => {
    if (!targets) return
    const p = data.plans[month] || { income: 0, funds: {}, limits: {} }
    commit({ ...data, plans: { ...data.plans, [month]: { ...p, funds: { ...targets.funds } } } }, '내 계획 금액으로 채웠어요')
  }
  const dismissMigration = () => commit({ ...data, migration: { ...data.migration, seen: true } })

  // ---------- 그리기 ----------
  const txs = [...s.ts].sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1))
  const byDate = txs.reduce((acc, t) => ((acc[t.date] ||= []).push(t), acc), {})
  const fundsBal = balances(data, endOf(month))
  const spentCats = Object.entries(s.byCat).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
  const fixedSum = spentCats.filter(([c]) => FIXED_CATS.includes(c)).reduce((a, [, v]) => a + v, 0)
  const isNow = month === thisYm()

  const txTitle = (t) =>
    t.type === 'income'
      ? t.memo || '수입'
      : t.type === 'transfer'
        ? `${fundName(t.from)} → ${fundName(t.to)}`
        : `${CATS[t.category]}${t.type === 'refund' ? ' 환불' : ''}${t.type === 'expense' && t.from !== 'cash' ? ` · ${fundName(t.from)}에서` : ''}`

  return (
    <div className="screen tk mn">
      <TopBar onBack={onBack} />
      <h1 className="tk-title">
        <span className="t-strong">이번 달</span>
        <span className="t-serif">돈 관리</span>
      </h1>
      <p className="tk-lead">거래는 한 번만 적으면 목적별 잔액과 계획 실행률이 같이 바뀌어요.</p>

      {error && <p className="mn-alert">{error}</p>}
      {data.migration && !data.migration.seen && (
        <section className="tk-card mn-notice">
          <p>
            예전 가계부와 넣은 금액 기록에서 <strong>{data.migration.count}건</strong>을 옮겨 왔어요. 날짜가 없던 기록은 그 달 1일로
            넣었어요. 아래 <b>목적별 잔액</b>에서 시작 잔액을 한 번 확인해 주세요.
          </p>
          <button type="button" className="tk-link" onClick={dismissMigration}>
            확인했어요
          </button>
        </section>
      )}

      <div className="mn-month">
        <button type="button" aria-label="지난달" onClick={() => setMonth(shiftMonth(month, -1))}>
          ‹
        </button>
        <strong>
          {month.slice(0, 4) !== thisYm().slice(0, 4) && `${month.slice(0, 4)}년 `}
          {monthLabel(month)}
        </strong>
        <button type="button" aria-label="다음 달" onClick={() => setMonth(shiftMonth(month, 1))} disabled={month >= thisYm()}>
          ›
        </button>
      </div>

      <dl className="tk-stats mn-sum">
        <div>
          <dt>들어온 돈</dt>
          <dd className="is-in">{won(s.income)}</dd>
        </div>
        <div>
          <dt>쓴 돈</dt>
          <dd>{won(s.spent)}</dd>
        </div>
        <div>
          <dt>모은 돈</dt>
          <dd className="is-save">{won(s.saved)}</dd>
        </div>
        <div>
          <dt>써도 되는 돈</dt>
          <dd>{won(s.unassigned)}</dd>
        </div>
      </dl>
      <p className="tk-note mn-sum-note">
        써도 되는 돈 = 생활비 잔액 {won(s.b.cash)}에서 이번 달 아직 안 모은 계획 {won(s.pending)}을 뺀 돈
      </p>
      {s.b.cash < 0 && (
        <p className="mn-alert">
          생활비 잔액이 마이너스예요. 기록을 시작하기 전부터 있던 돈이 있다면 <b>목적별 잔액 → 생활비 처음 잔액</b>에 넣어 주세요.
        </p>
      )}

      <div className="mn-add">
        <button type="button" onClick={() => openSheet('income')}>
          + 수입
        </button>
        <button type="button" className="is-save" onClick={() => openSheet('transfer')}>
          + 모으기
        </button>
        <button type="button" onClick={() => openSheet('expense')}>
          + 쓰기
        </button>
      </div>

      {msg && (
        <p className="tk-msg" role="status">
          {msg}
          {undo && (
            <button type="button" className="tk-link" onClick={doUndo}>
              되돌리기
            </button>
          )}
        </p>
      )}

      <div className="mn-tabs" role="tablist">
        {SECTIONS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={section === id} onClick={() => setSection(id)}>
            {label}
          </button>
        ))}
      </div>

      {/* 거래 */}
      {section === 'tx' && (
        <section className="tk-card">
          {txs.length === 0 && <p className="tk-note">{isNow ? '아직 이번 달 기록이 없어요. 월급부터 적어 볼까요?' : '이 달 기록이 없어요.'}</p>}
          {Object.entries(byDate).map(([date, list]) => (
            <div key={date} className="mn-day">
              <p className="mn-date">{`${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일`}</p>
              <ul>
                {list.map((t) => (
                  <li key={t.id}>
                    <button type="button" className="mn-tx" onClick={() => openSheet(t.type, t)}>
                      <span className={`mn-dot t-${t.type}`} aria-hidden="true" />
                      <span className="mn-tx-text">
                        <strong>{txTitle(t)}</strong>
                        {t.memo && t.type !== 'income' && <span>{t.memo}</span>}
                      </span>
                      <span className={`mn-amt t-${t.type}`}>
                        {t.type === 'income' || t.type === 'refund' ? '+' : t.type === 'expense' ? '−' : ''}
                        {won(t.amount)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* 목적별 잔액 */}
      {section === 'funds' && (
        <section className="tk-card">
          <p className="tk-note">{monthLabel(month)} 말 기준. 모으기는 돈을 옮기는 것이라 전체 돈은 그대로예요.</p>
          <FundRow
            name="생활비 통장"
            bal={fundsBal.cash}
            opening={data.openingCash}
            onSave={(patch) => editFund('cash', patch)}
          />
          {data.funds.map((f) => (
            <FundRow
              key={f.id}
              name={f.name}
              bal={fundsBal[f.id]}
              net={s.net[f.id] || 0}
              opening={f.opening}
              target={f.target || (f.id === 'emergency' ? targets?.emergencyNeed : 0) || 0}
              hasTarget={Boolean(f.target)}
              onSave={(patch) => editFund(f.id, patch)}
            />
          ))}
          <p className="mn-total">
            전체 {won(s.total)}
          </p>
        </section>
      )}

      {/* 계획 대비 */}
      {section === 'plan' && (
        <section className="tk-card">
          {s.plan.fromMyPlan && <p className="tk-note">이번 달은 따로 정한 계획이 없어서 내 자금 계획 금액으로 보여줘요.</p>}
          <div className="mn-plan-head">
            <p>
              모으기 계획 {won(s.planned)} 중 <strong>{won(s.achieved)}</strong>
              {s.planned > 0 && ` (${Math.round((s.achieved / s.planned) * 100)}%)`}
            </p>
            {targets && (
              <button type="button" className="tk-link" onClick={fillFromPlan}>
                내 계획 금액으로 채우기
              </button>
            )}
          </div>
          <ul className="mn-plan">
            {data.funds.map((f) => {
              const p = s.plan.funds[f.id] || 0
              const n = Math.max(0, s.net[f.id] || 0)
              return (
                <li key={f.id}>
                  <span className="mn-plan-name">{f.name}</span>
                  <Bar value={n} max={p} tone={p && n >= p ? 'is-done' : ''} />
                  <span className="mn-plan-num">
                    {won(n)} / <PlanInput value={p} onSave={(v) => setPlanFund(f.id, v)} label={`${f.name} 계획`} />
                  </span>
                </li>
              )
            })}
          </ul>
          <h2 className="rt-h2">지출 한도</h2>
          <ul className="mn-plan">
            {[...FIXED_CATS, ...VARY_CATS].map((c) => {
              const lim = s.plan.limits[c] || 0
              const sp = Math.max(0, s.byCat[c] || 0)
              if (!lim && !sp) return null
              return (
                <li key={c}>
                  <span className="mn-plan-name">{CATS[c]}</span>
                  <Bar value={sp} max={lim || sp} tone={lim && sp > lim ? 'is-over' : ''} />
                  <span className="mn-plan-num">
                    {won(sp)} / <PlanInput value={lim} onSave={(v) => setLimit(c, v)} label={`${CATS[c]} 한도`} />
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="tk-note">한도는 쓴 항목에만 보여요. 숫자를 눌러 고칠 수 있어요.</p>
        </section>
      )}

      {/* 소비 흐름 */}
      {section === 'flow' && (
        <section className="tk-card">
          {spentCats.length === 0 ? (
            <p className="tk-note">이 달 쓴 돈 기록이 없어요.</p>
          ) : (
            <>
              <p className="tk-note">
                고정지출 {won(fixedSum)} · 변동지출 {won(s.spent - fixedSum)}
              </p>
              <ul className="mn-plan">
                {spentCats.map(([c, v]) => (
                  <li key={c}>
                    <span className="mn-plan-name">{CATS[c]}</span>
                    <Bar value={v} max={spentCats[0][1]} />
                    <span className="mn-plan-num">
                      {won(v)} · {Math.round((v / s.spent) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <p className="disclaimer">
        이 기록은 이 브라우저의 <b>{window.location.host || '이 주소'}</b> 주소에만 저장돼요. 주소(포트 번호)가 바뀌면 안
        보여요. 더보기 → 백업으로 파일에 보관해 두세요.
      </p>

      {sheet && (
        <TxSheet
          sheet={sheet}
          setSheet={setSheet}
          funds={data.funds}
          fundName={fundName}
          onSave={saveSheet}
          onDelete={sheet.id ? removeTx : null}
        />
      )}
    </div>
  )
}

// 목적 한 줄: 잔액, 이번 달 변화, 목표 진행, 처음 잔액·목표 고치기
function FundRow({ name, bal, net = 0, opening, target = 0, hasTarget = false, onSave }) {
  const [edit, setEdit] = useState(false)
  const [o, setO] = useState(String(opening || ''))
  const [t, setT] = useState(hasTarget ? String(target) : '')
  return (
    <div className="mn-fund">
      <div className="mn-fund-top">
        <strong>{name}</strong>
        <span className={bal < 0 ? 'is-minus' : ''}>{won(bal)}</span>
      </div>
      <div className="mn-fund-sub">
        {net !== 0 && <span>{`이번 달 ${net > 0 ? '+' : '−'}${won(Math.abs(net))}`}</span>}
        {target > 0 && <span>{`목표 ${won(target)}의 ${Math.max(0, Math.round((bal / target) * 100))}%`}</span>}
        <button type="button" className="tk-link" onClick={() => setEdit(!edit)}>
          {edit ? '닫기' : '고치기'}
        </button>
      </div>
      {target > 0 && <Bar value={bal} max={target} tone={bal >= target ? 'is-done' : ''} />}
      {edit && (
        <div className="mn-fund-edit">
          <label>
            <span>처음 잔액</span>
            <WonInput value={o} onChange={setO} label={`${name} 처음 잔액`} />
          </label>
          {onSave && name !== '생활비 통장' && (
            <label>
              <span>목표</span>
              <WonInput value={t} onChange={setT} label={`${name} 목표`} />
            </label>
          )}
          <button
            type="button"
            className="tk-primary"
            onClick={() => {
              onSave(name === '생활비 통장' ? { opening: Number(o) || 0 } : { opening: Number(o) || 0, target: Number(t) || 0 })
              setEdit(false)
            }}
          >
            저장
          </button>
        </div>
      )}
    </div>
  )
}

// 눌러서 고치는 금액
function PlanInput({ value, onSave, label }) {
  const [edit, setEdit] = useState(false)
  const [v, setV] = useState(String(value || ''))
  if (!edit)
    return (
      <button type="button" className="mn-plan-edit" aria-label={`${label} 고치기`} onClick={() => (setV(String(value || '')), setEdit(true))}>
        {value ? won(value) : '정하기'}
      </button>
    )
  const done = () => {
    onSave(Number(v) || 0)
    setEdit(false)
  }
  return (
    <span className="mn-plan-input">
      <WonInput value={v} onChange={setV} label={label} onEnter={done} />
      <button type="button" className="tk-link" onClick={done}>
        확인
      </button>
    </span>
  )
}

// 아래에서 올라오는 기록 창
function TxSheet({ sheet, setSheet, funds, fundName, onSave, onDelete }) {
  const set = (patch) => setSheet({ ...sheet, ...patch })
  const places = [['cash', '생활비'], ...funds.map((f) => [f.id, f.name])]
  const type = sheet.type
  return (
    <div className="mn-sheet-wrap" role="dialog" aria-modal="true" aria-label="거래 적기" onClick={(e) => e.target === e.currentTarget && setSheet(null)}>
      <div className="mn-sheet">
        <div className="mn-sheet-head">
          <strong>{sheet.id ? '거래 고치기' : '거래 적기'}</strong>
          <button type="button" className="tk-link" onClick={() => setSheet(null)}>
            닫기
          </button>
        </div>
        <Chips
          label="종류"
          options={Object.entries(TYPES)}
          value={type}
          onChange={(t) =>
            set({
              type: t,
              from: t === 'income' || t === 'refund' ? null : sheet.from || 'cash',
              to: t === 'transfer' ? (sheet.to && sheet.to !== 'cash' ? sheet.to : 'emergency') : 'cash',
              // 쓰기·환불 사이에서는 고른 분류를 유지하고, 다른 종류에서 넘어오면 가장 흔한 식비부터
              category: t === 'expense' || t === 'refund' ? (type === 'expense' || type === 'refund' ? sheet.category : 'food') : 'etc',
            })
          }
        />
        <WonInput big value={sheet.amount} onChange={(v) => set({ amount: v })} label="금액" onEnter={onSave} />

        {type === 'transfer' && (
          <>
            <p className="mn-label">어디서</p>
            <Chips label="보내는 곳" options={places} value={sheet.from} onChange={(v) => set({ from: v })} />
            <p className="mn-label">어디로</p>
            <Chips label="받는 곳" options={places.filter(([id]) => id !== sheet.from)} value={sheet.to} onChange={(v) => set({ to: v })} />
          </>
        )}
        {(type === 'expense' || type === 'refund') && (
          <>
            <p className="mn-label">고정지출</p>
            <Chips label="고정지출" options={FIXED_CATS.map((c) => [c, CATS[c]])} value={sheet.category} onChange={(v) => set({ category: v })} />
            <p className="mn-label">변동지출</p>
            <Chips
              label="변동지출"
              options={VARY_CATS.map((c) => [c, CATS[c]])}
              value={sheet.category}
              onChange={(v) => set({ category: v, ...(type === 'expense' && v === 'event' ? { from: 'event' } : {}) })}
            />
          </>
        )}
        {type === 'expense' && (
          <>
            <p className="mn-label">어디서 나갔나</p>
            <Chips label="나간 곳" options={places} value={sheet.from} onChange={(v) => set({ from: v })} />
          </>
        )}

        <div className="mn-sheet-row">
          <input type="date" aria-label="날짜" value={sheet.date} onChange={(e) => set({ date: e.target.value })} />
          <input
            type="text"
            maxLength={60}
            placeholder={type === 'income' ? '월급 · 부수입' : '메모 (선택)'}
            value={sheet.memo}
            onChange={(e) => set({ memo: e.target.value })}
          />
        </div>
        <p className="tk-note">
          {type === 'transfer'
            ? `${fundName(sheet.from)}에서 ${fundName(sheet.to)}(으)로 옮겨요. 전체 돈은 그대로예요.`
            : type === 'expense'
              ? `${fundName(sheet.from)}에서 나간 돈으로 적어요.`
              : type === 'refund'
                ? '돌려받은 돈은 그 항목의 쓴 돈에서 빼요.'
                : '생활비 통장으로 들어온 돈으로 적어요.'}
        </p>
        <div className="mn-sheet-actions">
          {onDelete && (
            <button type="button" className="mn-delete" onClick={onDelete}>
              지우기
            </button>
          )}
          <button type="button" className="tk-primary" onClick={onSave}>
            {sheet.id ? '고치기' : '적기'}
          </button>
        </div>
      </div>
    </div>
  )
}
```

## src/screens/Plan.jsx
<a id="src-screens-plan-jsx"></a>

```jsx
import { useEffect, useMemo, useState } from 'react'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import PlanCard from '../components/PlanCard'
import { savePlanImage } from '../lib/planImage'
import {
  BUCKETS,
  CUSHIONS,
  MONTHLY_PRESETS,
  PLAN_KEY,
  PURPOSES,
  RATE,
  RULES,
  STYLES,
  TAXES,
  defaultsFrom,
  investRate,
  loadPlanInput,
  makePlan,
  monthlyNeeded,
  summarize,
} from '../lib/plan'
import { savingsInfo } from '../lib/rates'

const man = (won) => `${Math.round(won / 1e4).toLocaleString('ko-KR')}만원`

function Choice({ legend, options, value, onChange, auto }) {
  return (
    <fieldset className="plan-q">
      <legend>
        {legend}
        {auto && <span className="plan-auto">진단 답으로 채움</span>}
      </legend>
      <div className="plan-opts">
        {options.map((o) => (
          <button key={o.key} type="button" className="plan-opt" aria-pressed={value === o.key} onClick={() => onChange(o.key)}>
            <strong>{o.label}</strong>
            {o.sub && <span>{o.sub}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function SplitBar({ split, total }) {
  const entries = Object.entries(split).filter(([, v]) => v > 0)
  return (
    <div className="plan-bar" aria-hidden="true">
      {entries.map(([k, v]) => (
        <i key={k} style={{ width: `${(v / total) * 100}%`, background: BUCKETS[k].color }} />
      ))}
    </div>
  )
}

const WHY = {
  emergency: '갑자기 돈이 필요할 때 투자한 돈을 손해 보고 팔지 않도록, 가장 먼저 채워요',
  savings: '원금이 지켜져서, 쓸 날짜가 정해진 돈을 안전하게 모아요',
  isa: '이익에 세금 혜택이 있어서, 몇 년 뒤 쓸 돈을 굴리기 좋아요. 3년이 지나면 꺼낼 수 있어요',
  pension: '넣은 돈의 13.2~16.5%를 연말정산 때 돌려받아요. 대신 55세 전에 꺼내면 불이익이 커요',
}

export default function Plan({ answers, funds, initialMonthly, onBack }) {
  const auto = useMemo(() => defaultsFrom(answers, funds), [answers, funds])
  const [input, setInput] = useState(() => {
    const saved = loadPlanInput()
    return {
      monthly: initialMonthly ?? saved?.monthly ?? 50,
      cushion: saved?.cushion ?? auto.cushion,
      purpose: saved?.purpose ?? auto.purpose,
      tax: saved?.tax ?? auto.tax,
      style: saved?.style ?? auto.style,
    }
  })
  const set = (k) => (v) => setInput((s) => ({ ...s, [k]: v }))

  // 고른 값은 이 기기에만 저장
  useEffect(() => {
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(input))
    } catch {
      // 저장이 막혀도 계획은 그대로 보인다
    }
  }, [input])

  const monthly = input.monthly * 10_000
  const plan = makePlan({ ...input, monthly })
  const ratio = Math.round(plan.stockRatio * 100)
  const isAuto = (k) => auto.from.includes(k) && input[k] === auto[k]
  const buckets = [...new Set(plan.phases.flatMap((ph) => Object.keys(ph.split)))]
  const summary = summarize(plan, input)
  const [saving, setSaving] = useState('idle') // idle | busy | done | error

  const onSave = async () => {
    setSaving('busy')
    try {
      const r = await savePlanImage(summary)
      setSaving(r === 'cancelled' ? 'idle' : 'done')
    } catch {
      setSaving('error')
    }
  }

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <p className="sim-kicker">예시 계획</p>
      <h1 className="page-title">
        <span className="t-strong">매달 모으는 돈,</span>
        <span className="t-serif">어디에 어떻게 나눌까요?</span>
      </h1>
      <p className="learn-lead">
        {auto.from.length
          ? '진단 답으로 만든 내 계획이에요. 아래에서 조건을 바꾸면 바로 바뀌어요.'
          : '아래에서 조건을 고르면 바로 바뀌어요. 투자 성향 진단을 하면 자동으로 채워져요.'}
      </p>

      <PlanCard summary={summary} version={JSON.stringify(input)} />

      <button type="button" className="btn-primary plan-save" onClick={onSave} disabled={saving === 'busy'}>
        {saving === 'busy' ? '이미지 만드는 중' : '이미지로 저장하기'}
        <span className="btn-sub">
          {saving === 'done'
            ? '저장했어요. 사진첩이나 다운로드 폴더를 확인하세요'
            : saving === 'error'
              ? '저장하지 못했어요. 다시 눌러주세요'
              : '인스타 스토리 크기 · 폰에서는 바로 공유할 수 있어요'}
        </span>
      </button>

      <h2 className="plan-section-title">조건 바꾸기</h2>
      <section className="plan-inputs" aria-label="계획 조건">
        <fieldset className="plan-q">
          <legend>매달 모을 수 있는 돈</legend>
          <div className="chips">
            {MONTHLY_PRESETS.map((m) => (
              <button key={m} type="button" className="chip" aria-pressed={input.monthly === m} onClick={() => set('monthly')(m)}>
                {m}만원
              </button>
            ))}
            {!MONTHLY_PRESETS.includes(input.monthly) && (
              <button type="button" className="chip" aria-pressed="true">
                {input.monthly}만원
              </button>
            )}
          </div>
        </fieldset>
        <Choice legend="이 돈은 언제 쓸 돈인가요?" options={PURPOSES} value={input.purpose} onChange={set('purpose')} auto={isAuto('purpose')} />
        <Choice legend="비상금이 있나요?" options={CUSHIONS} value={input.cushion} onChange={set('cushion')} auto={isAuto('cushion')} />
        <Choice legend="연말정산을 하나요?" options={TAXES} value={input.tax} onChange={set('tax')} auto={isAuto('tax')} />
        <Choice legend="투자 성향" options={STYLES} value={input.style} onChange={set('style')} auto={isAuto('style')} />
      </section>

      {/* 계획 결과 */}
      <section className="plan-result" aria-labelledby="plan-title" aria-live="polite">
        <p className="goal-detail-kicker" id="plan-title">
          매달 {input.monthly}만원을 단계별로 나누면
        </p>

        {plan.phases.map((ph) => (
          <div key={ph.label} className="plan-phase">
            <p className="plan-phase-label">{ph.label}</p>
            <SplitBar split={ph.split} total={monthly} />
            <ul className="plan-legend">
              {Object.entries(ph.split)
                .filter(([, v]) => v > 0)
                .map(([k, v]) => (
                  <li key={k}>
                    <i style={{ background: BUCKETS[k].color }} />
                    {BUCKETS[k].name} <strong>{man(v)}</strong>
                  </li>
                ))}
            </ul>
          </div>
        ))}

      </section>

      {/* 그릇별 설명 */}
      <section className="plan-buckets" aria-labelledby="buckets-title">
        <h2 id="buckets-title">그릇마다 왜 여기에</h2>
        {buckets.map((k) => (
          <article key={k} className="plan-bucket" style={{ '--b': BUCKETS[k].color }}>
            <div className="plan-bucket-head">
              <i />
              <h3>{BUCKETS[k].name}</h3>
              <span>{BUCKETS[k].where}</span>
            </div>
            <p>{WHY[k]}</p>
            {(k === 'isa' || k === 'pension') && (
              <p className="plan-inside">
                그 안에서는 넓은 지수 ETF {ratio} : 채권형 {100 - ratio} (예시, 기대 수익 연 {investRate(input.style).toFixed(1)}% 가정)
              </p>
            )}
            {k === 'emergency' && <p className="plan-inside">목표 {man(plan.emergencyNeed)} (생활비 3개월치 예시), 다 채우면 이 몫은 다른 그릇으로 넘어가요</p>}
          </article>
        ))}

        {plan.refund && (
          <p className="plan-note plan-note-good">
            연금저축에 매달 {man(plan.phases.at(-1).split.pension)}을 넣으면, 연말정산 때 1년에 약 {man(plan.refund.low)}~{man(plan.refund.high)}을 돌려받아요. 이 돈을 다시 넣으면 더 빨라져요.
          </p>
        )}
        {plan.atHorizon && input.purpose === 'short' && (
          <p className="plan-note">
            3년 안에 1억을 모으려면 적금으로 매달 약 {man(monthlyNeeded(1e8, 36, RATE.savings))}이 필요해요. 목표 금액을 줄이거나 쓸 시기를 늦추는 것도 방법이에요.
          </p>
        )}
        {plan.atHorizon && input.purpose === 'mid' && (
          <p className="plan-note">이대로면 1억까지 10년이 넘게 걸려요. 저축액을 조금씩 늘리면 더 빨라져요.</p>
        )}
        {input.purpose !== 'retire' && (
          <p className="plan-note">이 돈은 55세 전에 쓸 돈이라 연금저축에는 넣지 않았어요. 노후 자금은 따로 계획하는 게 좋아요.</p>
        )}
        {input.purpose === 'retire' && input.tax === 'no' && (
          <p className="plan-note">연말정산을 하지 않으면 연금저축의 세액공제를 받기 어려워서 ISA로 모았어요. 나중에 ISA 만기 자금을 연금계좌로 옮기는 방법도 있어요.</p>
        )}
      </section>

      <Why title="이 계획은 이런 규칙으로 만들었어요">
        <ol className="plan-rules">
          {RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
        <p>
          수익률은 적금 연 {savingsInfo().gross}%{savingsInfo().live ? `(${savingsInfo().live.month} 은행 12개월 적금 평균 기본금리, 금감원 공시)` : ''}(세후 약 {RATE.savings.toFixed(1)}%), 지수 ETF 연 {RATE.stock}%, 채권형 연 {RATE.bond}%, 파킹통장 연 {RATE.parking}%로 가정했어요. 약속이 아니라 계산을 위한 가정이에요.
        </p>
      </Why>

      <p className="disclaimer">
        규칙으로 만든 예시 계획이며 투자 자문이 아니에요. 특정 상품이나 금융회사를 추천하지 않아요. 고른 값은 이 기기에만 저장돼요.
      </p>
    </div>
  )
}
```

## src/screens/PortfolioCheck.jsx
<a id="src-screens-portfoliocheck-jsx"></a>

```jsx
import { useMemo, useState } from 'react'
import { GROUPS, SERIES_SOURCE, YEARS, classOf } from '../data/portfolio'
import { checks, loadPortfolio, savePortfolio, search, simulate, split } from '../lib/portfolio'
import { peek, summary, planTargets, thisYm, won } from '../lib/money'

const pct1 = (x) => `${x > 0 ? '+' : ''}${(x * 100).toFixed(1)}%`

// 지수·자산군을 골라 비중을 정하면, 겹침·쏠림·환율을 짚고 과거로 적립해 본다 (상품 이름은 다루지 않음)
export default function PortfolioCheck() {
  const [pf, setPf] = useState(loadPortfolio)
  const [query, setQuery] = useState('')

  const update = (next) => {
    setPf(next)
    savePortfolio(next)
  }
  const add = (cls) => {
    if (pf.holdings.some((h) => h.cls === cls)) return
    const left = Math.max(0, 100 - pf.holdings.reduce((a, h) => a + h.weight, 0))
    update({ ...pf, holdings: [...pf.holdings, { cls, weight: left || 10 }] })
  }
  const setWeight = (cls, w) => update({ ...pf, holdings: pf.holdings.map((h) => (h.cls === cls ? { ...h, weight: Math.max(0, Math.min(100, w)) } : h)) })
  const remove = (cls) => update({ ...pf, holdings: pf.holdings.filter((h) => h.cls !== cls) })

  const total = pf.holdings.reduce((a, h) => a + h.weight, 0)
  const found = search(query)
  const results = found.filter((c) => !pf.holdings.some((h) => h.cls === c.id))
  const notes = useMemo(() => checks(pf.holdings), [pf.holdings])
  const sim = useMemo(() => simulate(pf.holdings, (Number(pf.monthly) || 0) * 10_000, pf.start, Number(pf.fee) || 0), [pf])

  // 이번 달 돈 관리에서 투자 목적으로 옮긴 돈 (없으면 계획 금액)
  const invest = useMemo(() => {
    const d = peek()
    const s = summary(d, thisYm(), planTargets(d)?.funds)
    const moved = Math.max(0, s.net.invest || 0)
    return { moved, planned: s.plan.funds.invest || 0 }
  }, [])
  const investAmount = invest.moved || invest.planned
  const parts = split(investAmount, pf.holdings)

  return (
    <>
      <p className="rv-lead">
        지수·자산군을 골라 비중을 정하면 <b>겹침·쏠림·환율</b>을 짚고, 실제 과거 데이터로 매달 모았다면 어땠을지 보여드려요.
        상품 이름은 다루지 않아요.
      </p>

      {/* 1. 찾기 */}
      <section className="tk-card">
        <h2 className="rt-h2">1. 지수·자산군 찾기</h2>
        <input className="pf-search" type="search" placeholder="예: S&P, 코스피, 채권, 금" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="지수·자산군 찾기" />
        <ul className="pf-results">
          {results.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => add(c.id)}>
                <span className="pf-r-text">
                  <strong>{c.name}</strong>
                  <span>{c.desc}</span>
                </span>
                <span className={`pf-badge g-${c.group}`}>{GROUPS[c.group]}</span>
                <span className="pf-plus" aria-hidden="true">+</span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="tk-note">
              {found.length ? '찾은 것은 이미 아래에 담았어요.' : '맞는 지수가 없어요. 개별 종목은 "유튜브에서 본 것 점검" 탭에서 볼 수 있어요.'}
            </li>
          )}
        </ul>
      </section>

      {/* 2. 내 구성 */}
      <section className="tk-card">
        <div className="mn-plan-head">
          <h2 className="rt-h2">2. 내 구성</h2>
          <span className={`pf-total${Math.round(total) === 100 ? ' is-ok' : ''}`}>합계 {Math.round(total)}%</span>
        </div>
        {pf.holdings.length === 0 && <p className="tk-note">위에서 골라 담아 보세요. 예: S&P 500 60% · 코스피 200 20% · 국내 단기채 20%</p>}
        {pf.holdings.map((h) => {
          const c = classOf(h.cls)
          return (
            <div key={h.cls} className="pf-hold">
              <span className="pf-h-text">
                <strong>{c.name}</strong>
                <span>
                  {GROUPS[c.group]}
                  {c.fx ? ' · 환율 영향' : ''}
                </span>
              </span>
              <span className="pf-w">
                <input type="number" inputMode="numeric" min="0" max="100" value={h.weight} onChange={(e) => setWeight(h.cls, Number(e.target.value) || 0)} aria-label={`${c.name} 비중`} />
                <span>%</span>
              </span>
              <button type="button" className="rv-del" aria-label={`${c.name} 빼기`} onClick={() => remove(h.cls)}>
                ×
              </button>
            </div>
          )
        })}
      </section>

      {/* 3. 점검 */}
      {notes.length > 0 && (
        <section className="tk-card">
          <h2 className="rt-h2">3. 점검</h2>
          <ul className="rv-notes">
            {notes.map((n) => (
              <li key={n.t} className={n.lv}>
                <strong>{n.t}</strong>
                <p>{n.b}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 4. 과거로 적립 체험 */}
      {pf.holdings.length > 0 && (
        <section className="tk-card">
          <h2 className="rt-h2">4. 과거로 매달 모았다면</h2>
          <div className="pf-sim-form">
            <label>
              <span>매달</span>
              <input type="number" inputMode="numeric" min="1" value={pf.monthly} onChange={(e) => update({ ...pf, monthly: Number(e.target.value) || 0 })} />
              <span>만원</span>
            </label>
            <label>
              <span>시작</span>
              <select value={pf.start} onChange={(e) => update({ ...pf, start: Number(e.target.value) })}>
                {YEARS.slice(0, -2).map((y) => (
                  <option key={y} value={y}>
                    {y}년
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>보수 연</span>
              <input type="number" inputMode="decimal" min="0" max="3" step="0.05" value={pf.fee} onChange={(e) => update({ ...pf, fee: Number(e.target.value) || 0 })} />
              <span>%</span>
            </label>
          </div>

          {sim.result ? (
            <>
              {sim.result.coverage < 0.999 && (
                <p className="mn-alert">
                  과거 데이터가 있는 몫 {Math.round(sim.result.coverage * 100)}%만 계산했어요. 매달 {won(sim.result.monthlyIn)}씩 넣은 것으로 봐요.
                </p>
              )}
              <dl className="tk-stats pf-sim-stats">
                <div>
                  <dt>{`${pf.start}~2025년 낸 돈`}</dt>
                  <dd>{won(sim.result.paid)}</dd>
                </div>
                <div>
                  <dt>끝에 남은 돈</dt>
                  <dd className="rt-receive">{won(sim.result.value)}</dd>
                </div>
                <div>
                  <dt>가장 나빴던 해</dt>
                  <dd className="is-down">{`${sim.result.worst.y}년 ${pct1(sim.result.worst.r)}`}</dd>
                </div>
                <div>
                  <dt>고점 대비 최대 하락 (연 단위)</dt>
                  <dd className="is-down">{pct1(sim.result.mdd)}</dd>
                </div>
              </dl>
              <p className="tk-note">
                보수 {pf.fee}% 때문에 줄어든 돈: <b>{won(sim.result.noFee - sim.result.value)}</b>. 같은 지수를 따르는 상품은 보수만 다르고 거의 같이
                움직여서, 오래 모을수록 이 차이가 커져요.
              </p>
              <div className="pf-years" aria-label="연도별 수익률">
                {sim.result.rows.map((r) => (
                  <span key={r.y} className={r.r < 0 ? 'is-down' : ''} title={`${r.y}년 ${pct1(r.r)}`}>
                    <i style={{ height: `${Math.min(100, Math.abs(r.r) * 160)}%` }} />
                    <small>{String(r.y).slice(2)}</small>
                  </span>
                ))}
              </div>
            </>
          ) : (
            <p className="tk-note">과거 데이터로 계산할 수 있는 자산이 아직 없어요.</p>
          )}
          <p className="tk-note">
            {sim.skipped.length > 0 && (
              <>
                계산에서 뺀 것: {sim.skipped.map((h) => classOf(h.cls).name).join(', ')} (출처가 확인된 과거 데이터가 아직 없어요).{' '}
              </>
            )}
            실제 데이터로 계산하는 것은 S&P 500({SERIES_SOURCE.sp500})과 코스피 200(코스피 지수로 대신 · {SERIES_SOURCE.kospi})이에요. 12월 월평균끼리 비교해서 연말 종가 기준 수익률과
            조금 다르고, 미국 지수는 환율 변화를 넣지 않았어요. 과거가 앞으로를 보장하지 않아요.
          </p>
        </section>
      )}

      {/* 5. 이번 달 돈 관리와 연결 */}
      {pf.holdings.length > 0 && (
        <section className="tk-card">
          <h2 className="rt-h2">5. 이번 달 투자 금액 나누기</h2>
          {investAmount ? (
            <>
              <p className="tk-note">
                {invest.moved ? `이번 달 투자 목적으로 옮긴 ${won(invest.moved)}` : `이번 달 투자 계획 ${won(invest.planned)}`}을 비중대로 나누면
              </p>
              <ul className="pf-split">
                {parts.map((p) => (
                  <li key={p.name}>
                    <span>{p.name}</span>
                    <strong>{won(p.amount)}</strong>
                  </li>
                ))}
              </ul>
              <p className="tk-note">상품을 고를 때는 같은 지수를 따르는 것끼리 총보수·거래량·추적 오차를 비교해 보세요.</p>
            </>
          ) : (
            <p className="tk-note">이번 달 돈 관리에 투자 목적으로 옮긴 돈이나 계획이 없어요. 돈 관리에서 "모으기 → 투자"를 적으면 여기서 나눠 드려요.</p>
          )}
        </section>
      )}

      <section className="tk-card pf-fine">
        <h2 className="rt-h2">이 화면이 하지 않는 것</h2>
        <ul>
          <li>특정 상품·운용사 추천, 수익률 순위, 인기 상품</li>
          <li>실시간 시세와 평가손익 (증권사 앱이 정확해요)</li>
          <li>앞으로의 수익 예측. 과거 체험은 하락을 미리 겪어 보는 연습이에요</li>
        </ul>
      </section>
    </>
  )
}
```

## src/screens/Quiz.jsx
<a id="src-screens-quiz-jsx"></a>

```jsx
import { useEffect, useRef, useState } from 'react'
import TopBar from '../components/TopBar'
import Why from '../components/Why'

function labelOf(question, value) {
  return question.options.find((o) => o.value === value)?.label ?? ''
}

// questions 배열을 받아 1문항 1화면으로 묻고, 마지막에 답변 확인
export default function Quiz({ questions, onExit, onDone }) {
  const TOTAL = questions.length
  // step 0~(TOTAL-1) = 문항, TOTAL = 답변 확인
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(() => Array(TOTAL).fill(null))
  const [editing, setEditing] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    const t = timer
    return () => clearTimeout(t.current)
  }, [])

  const isReview = step === TOTAL
  const progress = isReview ? 100 : ((step + 1) / TOTAL) * 100

  const choose = (value) => {
    const next = [...answers]
    next[step] = value
    setAnswers(next)

    // 고른 게 눈에 보이도록 잠깐 멈췄다가 넘어감
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (editing) {
        setEditing(false)
        setStep(TOTAL)
      } else {
        setStep(step + 1)
      }
    }, 260)
  }

  const goBack = () => {
    clearTimeout(timer.current)
    if (step === 0) onExit()
    else setStep(step - 1)
  }

  const edit = (index) => {
    setEditing(true)
    setStep(index)
  }

  return (
    <div className="screen">
      <TopBar onBack={goBack} />

      <div
        className="progress"
        role="progressbar"
        aria-label="진단 진행률"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      {isReview ? (
        <section className="quiz-step" key="review">
          <h1 className="quiz-title">이렇게 답하셨어요</h1>
          <ol className="review">
            {questions.map((q, i) => (
              <li key={q.id}>
                <button type="button" className="review-item" onClick={() => edit(i)}>
                  <span className="review-q">{q.short}</span>
                  <span className="review-a">{labelOf(q, answers[i])}</span>
                  <span className="review-edit">수정</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="btn-primary" onClick={() => onDone(answers)}>
            결과 보기
          </button>
        </section>
      ) : (
        <section className="quiz-step" key={questions[step].id}>
          <p className="quiz-count">
            {step + 1} / {TOTAL}
          </p>
          <h1 className="quiz-title">{questions[step].title}</h1>

          <div className="options" role="group" aria-label="답변 선택">
            {questions[step].options.map((o) => (
              <button
                key={o.value}
                type="button"
                className="option"
                aria-pressed={answers[step] === o.value}
                onClick={() => choose(o.value)}
              >
                <span className="option-mark" aria-hidden="true" />
                {o.label}
              </button>
            ))}
          </div>

          <Why>{questions[step].why}</Why>
        </section>
      )}
    </div>
  )
}
```

## src/screens/Rates.jsx
<a id="src-screens-rates-jsx"></a>

```jsx
import { useEffect, useState } from 'react'
import TopBar from '../components/TopBar'
import { RATES_SOURCE, DEFAULT_SAVINGS, loadRates, monthLabel, savingMaturity } from '../lib/rates'

const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`
const pct = (x) => (Number.isFinite(x) ? `${x.toFixed(2)}%` : '-')

function StatCard({ title, s }) {
  if (!s?.n) return null
  return (
    <div className="rt-stat">
      <p className="rt-stat-title">{title}</p>
      <dl>
        <div>
          <dt>기본금리 평균</dt>
          <dd>{pct(s.base.avg)}</dd>
        </div>
        <div>
          <dt>우대 포함 상위 10%</dt>
          <dd>{pct(s.top.p90)} 이상</dd>
        </div>
      </dl>
      <p className="rt-stat-n">12개월 · {s.n}개 상품 기준</p>
    </div>
  )
}

// 적금·예금 금리 한눈에 (상품 이름 없이 시장 숫자만) + 적금 만기 계산
export default function Rates({ onBack }) {
  const [rates, setRates] = useState(undefined) // undefined: 불러오는 중, null: 없음
  const [monthly, setMonthly] = useState('50')
  const [months, setMonths] = useState(12)
  const [rate, setRate] = useState(String(DEFAULT_SAVINGS))

  useEffect(() => {
    let alive = true
    loadRates().then((r) => {
      if (!alive) return
      setRates(r)
      if (r) setRate(String(r.saving12.bank.base.avg))
    })
    return () => {
      alive = false
    }
  }, [])

  const m = savingMaturity((Number(monthly) || 0) * 10_000, months, Number(rate) || 0)

  return (
    <div className="screen tk">
      <TopBar onBack={onBack} />
      <h1 className="tk-title">
        <span className="t-strong">적금·예금 금리,</span>
        <span className="t-serif">지금 어느 정도?</span>
      </h1>
      <p className="tk-lead">
        상품 이름 없이 시장 전체의 숫자만 보여드려요. 실제 상품은 맨 아래 공식 비교 사이트에서 직접 고르세요.
      </p>

      {rates === undefined && <p className="tk-note">불러오는 중…</p>}
      {rates === null && (
        <section className="tk-card">
          <p className="tk-note">
            아직 이번 달 금리 자료가 없어요. 아래 계산은 연 {DEFAULT_SAVINGS}% 가정으로 해볼 수 있어요.
          </p>
        </section>
      )}

      {rates && (
        <>
          <section className="tk-card">
            <h2 className="rt-h2">적금 (매달 넣기)</h2>
            <div className="rt-stats">
              <StatCard title="은행" s={rates.saving12.bank} />
              <StatCard title="저축은행" s={rates.saving12.savingsBank} />
            </div>
            <h2 className="rt-h2">정기예금 (한 번에 넣기)</h2>
            <div className="rt-stats">
              <StatCard title="은행" s={rates.deposit12?.bank} />
              <StatCard title="저축은행" s={rates.deposit12?.savingsBank} />
            </div>
            <p className="tk-note">
              {monthLabel(rates.dclsMonth)} 공시 기준 · 세금 떼기 전 연 금리. 은행·저축은행 모두 금융회사마다 1인당 원금과 이자를 합쳐 1억원까지 예금자보호가 돼요 (2025년 9월 1일부터).
            </p>
          </section>

          {rates.conditions?.length > 0 && (
            <section className="tk-card">
              <h2 className="rt-h2">우대금리는 이런 조건에 붙어요</h2>
              <ul className="rt-conds">
                {rates.conditions.map((c) => (
                  <li key={c.label}>
                    <span>{c.label}</span>
                    <i aria-hidden="true">
                      <b style={{ width: `${c.share}%` }} />
                    </i>
                    <em>{c.share}%</em>
                  </li>
                ))}
              </ul>
              <p className="tk-note">
                은행 적금 중 그 조건이 붙은 상품의 비율이에요. 최고 금리는 조건을 다 채웠을 때라, 내 생활로 채울 수 있는
                조건인지 먼저 보세요.
              </p>
            </section>
          )}
        </>
      )}

      <section className="tk-card">
        <h2 className="rt-h2">적금 만기에 얼마 받을까</h2>
        <div className="rt-form">
          <label>
            <span>매달</span>
            <input type="number" inputMode="numeric" min="0" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
            <span>만원</span>
          </label>
          <label>
            <span>금리</span>
            <input type="number" inputMode="decimal" min="0" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
            <span>%</span>
          </label>
        </div>
        <div className="chips">
          {[6, 12, 24, 36].map((n) => (
            <button key={n} type="button" className="chip" aria-pressed={months === n} onClick={() => setMonths(n)}>
              {n}개월
            </button>
          ))}
        </div>
        <dl className="tk-stats rt-result">
          <div>
            <dt>낸 돈</dt>
            <dd>{won(m.principal)}</dd>
          </div>
          <div>
            <dt>이자 (세전)</dt>
            <dd>{won(m.interest)}</dd>
          </div>
          <div>
            <dt>세금 15.4%</dt>
            <dd>-{won(m.tax)}</dd>
          </div>
          <div>
            <dt>만기에 받는 돈</dt>
            <dd className="rt-receive">{won(m.receive)}</dd>
          </div>
        </dl>
        <p className="tk-note">
          매달 같은 금액을 넣는 정액적립식, 단리 기준이에요. 적금 이자는 첫 달 돈만 {months}개월 내내 붙고 마지막 달 돈은 한
          달만 붙어서, 연 금리만큼 받지는 않아요.
        </p>
      </section>

      <a className="tk-primary rt-ext" href={RATES_SOURCE.url} target="_blank" rel="noreferrer">
        실제 상품은 금융상품 한눈에서 비교하기 ↗
      </a>

      <p className="disclaimer">
        {RATES_SOURCE.name} 공시를 모아 계산한 통계예요. 특정 상품이나 금융회사를 추천하지 않아요.
      </p>
    </div>
  )
}
```

## src/screens/Result.jsx
<a id="src-screens-result-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import { diagnose } from '../lib/diagnosis'
import {
  CAP_TEXT,
  EXPERIENCED,
  FUTURE_INCOME,
  HOW_IT_WORKS,
  MISMATCH,
  TYPES,
  TYPE_ORDER,
  UNTESTED,
  WARNINGS,
  WILL_TEXT,
} from '../data/results'

function WarningBlock({ warning }) {
  return (
    <section className="warning">
      <h2>{warning.title}</h2>
      {warning.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <Why title={warning.detail.title}>{warning.detail.content}</Why>
    </section>
  )
}

function TypeScale({ current }) {
  return (
    <ol className="scale" aria-label="출발점 위치">
      {TYPE_ORDER.map((key) => (
        <li key={key} className={key === current ? 'is-current' : undefined}>
          <span className="scale-seg" />
          <span className="scale-label">{TYPES[key].name}</span>
        </li>
      ))}
    </ol>
  )
}

// 여건 설명: 더 발목을 잡는 쪽의 이유를 보여준다
function capacityReason(d) {
  if (d.hCap === 2 && d.cCap === 2) return '쓸 시점과 비상금 모두 여유가 있어요'
  return d.hCap <= d.cCap ? CAP_TEXT.horizon[d.hCap] : CAP_TEXT.cushion[d.cCap]
}

function Reasoning({ d }) {
  return (
    <section className="reasoning">
      <h2>왜 이렇게 나왔나요</h2>
      <dl className="axes">
        <div>
          <dt>감수할 마음</dt>
          <dd>
            <strong>{TYPES[d.willingness].name}</strong>
            <span>{WILL_TEXT[d.willingness]}</span>
          </dd>
        </div>
        <div>
          <dt>감당할 여건</dt>
          <dd>
            <strong>{TYPES[d.capacity].name}</strong>
            <span>{capacityReason(d)}</span>
          </dd>
        </div>
      </dl>
      <p className="axes-rule">
        {d.limitedBy
          ? `마음은 ${TYPES[d.willingness].name}에 가깝지만, 지금 여건에서는 ${TYPES[d.type].name}으로 시작하는 게 안전해요. 둘이 다를 때는 더 조심스러운 쪽을 출발점으로 삼아요.`
          : '마음과 여건 중 더 조심스러운 쪽을 출발점으로 삼았어요.'}
      </p>
    </section>
  )
}

export default function Result({
  answers,
  hasFunds,
  onHome,
  onRetry,
  onCalculate,
  onFunds,
  onShowAccount,
  onLearn,
  onGlobal,
  onSim,
}) {
  const d = diagnose(answers)
  const [picked, setPicked] = useState(null)
  const shown = picked ?? d.type
  const t = TYPES[shown]

  return (
    <div className="screen">
      <TopBar onBack={onHome} backLabel="처음으로" />

      {d.warnings.map((key) => (
        <WarningBlock key={key} warning={WARNINGS[key]} />
      ))}

      <section className="type-stage">
        <p className="type-caption">{picked ? '직접 고른 출발점' : '지금 답변으로 본 출발점'}</p>
        <p className="type-name">{t.name}</p>
        <p className="type-headline">{t.headline}</p>
        <TypeScale current={shown} />
        {!picked && d.leaning && (
          <p className="type-leaning">경계에 있어요. {TYPES[d.leaning].name}에 가까운 편이에요.</p>
        )}
      </section>

      {!picked && <Reasoning d={d} />}

      {!picked && (
        <div className="future">
          <Why title="아직 모은 돈이 적어도 괜찮은 이유">
            {FUTURE_INCOME.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Why>
        </div>
      )}

      <p className="type-body">{t.body}</p>

      {!picked && d.mismatch && <p className="note">{MISMATCH}</p>}
      {!picked && d.untested && <p className="note">{UNTESTED}</p>}
      {!picked && d.exp === 4 && <p className="note">{EXPERIENCED}</p>}

      <section className="steps">
        <h2>어떻게 시작하면 좋을까</h2>
        <ul>
          {t.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="pick">
        <h2>결과가 나와 다르게 느껴진다면</h2>
        <p>다른 출발점을 골라서 어떻게 달라지는지 볼 수 있어요.</p>
        <div className="chips" role="group" aria-label="출발점 직접 고르기">
          {TYPE_ORDER.map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={shown === key}
              onClick={() => setPicked(key === d.type ? null : key)}
            >
              {TYPES[key].name}
              {key === d.type && ' (진단 결과)'}
            </button>
          ))}
        </div>
        <button type="button" className="sim-link" onClick={onSim}>
          <strong>말이 아니라 행동으로 확인해보기</strong>
          <span>모의투자로 가상의 하락장을 직접 겪어보고, 진단 결과와 비교해요</span>
        </button>
                <Why title="이 진단은 얼마나 믿을 만한가요?">
          {HOW_IT_WORKS.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Why>
      </section>

      <section className="next-card">
        <h2>어떤 계좌에 담으면 좋을지도 알아볼까요?</h2>
        <p>
          3문항만 더 답하면 일반 계좌, ISA, 연금저축, IRP 중 내 돈에 맞는 방향을 알려드려요.
        </p>
        {hasFunds ? (
          <div className="next-actions">
            <button type="button" className="btn-primary" onClick={onShowAccount}>
              내 계좌 방향 보기
            </button>
            <button type="button" className="btn-link" onClick={onFunds}>
              3문항 다시 답하기
            </button>
          </div>
        ) : (
          <button type="button" className="btn-primary" onClick={onFunds}>
            계좌 방향 알아보기
            <span className="btn-sub">3문항, 30초면 끝나요</span>
          </button>
        )}
      </section>

      <div className="result-actions">
        <button type="button" className="btn-primary" onClick={() => onCalculate(t.rate)}>
          {t.name} 기준으로 계산해보기
          <span className="btn-sub">연 {t.rate}% 예시 수익률로 시작해요</span>
        </button>
        <button type="button" className="btn-secondary" onClick={onLearn}>
          공부할 책과 사이트 보기
        </button>
        <button type="button" className="btn-secondary" onClick={onGlobal}>
          해외 투자, 어떻게 볼까
        </button>
        <button type="button" className="btn-link" onClick={onRetry}>
          다시 진단하기
        </button>
      </div>

      <p className="disclaimer">
        진단 결과는 교육용 자가점검이며, 금융기관의 공식 투자성향 진단이 아닙니다. 본 서비스는
        특정 상품이나 금융회사를 추천하지 않으며 투자 자문이 아닙니다. 투자 판단과 책임은
        본인에게 있습니다.
      </p>
    </div>
  )
}
```

## src/screens/Retro.jsx
<a id="src-screens-retro-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import { currentYm, recentMonths, ymLabel } from '../lib/month'
import { loadRetro, saveRetro } from '../lib/retro'

// 월말 한 줄 회고: 잘한 것 하나, 다음 달 바꿀 것 하나
export default function Retro({ onBack }) {
  const [all, setAll] = useState(loadRetro)
  const [ym, setYm] = useState(currentYm())
  const [good, setGood] = useState(() => loadRetro()[currentYm()]?.good ?? '')
  const [change, setChange] = useState(() => loadRetro()[currentYm()]?.change ?? '')
  const [msg, setMsg] = useState('')

  const pick = (m) => {
    setYm(m)
    setGood(all[m]?.good ?? '')
    setChange(all[m]?.change ?? '')
    setMsg('')
  }
  const save = () => {
    const next = saveRetro(ym, good, change)
    setAll(next)
    setMsg(next[ym] ? `${ymLabel(ym)} 회고를 남겼어요` : `${ymLabel(ym)} 회고를 지웠어요`)
  }
  const past = Object.entries(all)
    .filter(([m]) => m !== ym)
    .sort(([a], [b]) => b.localeCompare(a))

  return (
    <div className="screen tk">
      <TopBar onBack={onBack} />
      <h1 className="tk-title">
        <span className="t-strong">이번 달을</span>
        <span className="t-serif">한 줄씩 돌아보기</span>
      </h1>

      <div className="tk-months" role="tablist">
        {recentMonths(6).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={m === ym} className={all[m] ? 'has' : ''} onClick={() => pick(m)}>
            {ymLabel(m)}
          </button>
        ))}
      </div>

      <section className="tk-card">
        <label className="rt-field">
          <span>잘한 것 하나</span>
          <textarea rows={2} maxLength={80} placeholder="예: 월급날 다음 날 자동이체를 걸었다" value={good} onChange={(e) => setGood(e.target.value)} />
        </label>
        <label className="rt-field">
          <span>다음 달 바꿀 것 하나</span>
          <textarea rows={2} maxLength={80} placeholder="예: 배달 음식을 주 2번으로 줄인다" value={change} onChange={(e) => setChange(e.target.value)} />
        </label>
        <div className="tk-actions">
          <button type="button" className="tk-primary" onClick={save}>
            {ymLabel(ym)} 회고 남기기
          </button>
        </div>
        {msg && (
          <p className="tk-msg" role="status">
            {msg}
          </p>
        )}
      </section>

      {past.length > 0 && (
        <section className="tk-card">
          <h2 className="rt-past-title">지난 회고</h2>
          <ul className="rt-past">
            {past.map(([m, r]) => (
              <li key={m}>
                <strong>{ymLabel(m)}</strong>
                {r.good && <p>잘한 것: {r.good}</p>}
                {r.change && <p>바꿀 것: {r.change}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="disclaimer">회고는 이 기기에만 저장돼요.</p>
    </div>
  )
}
```

## src/screens/Review.jsx
<a id="src-screens-review-jsx"></a>

```jsx
import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar'
import PortfolioCheck from './PortfolioCheck'
import {
  SCORE_TEXT, SOURCES, TYPES, emptyHolding, loadHoldings, review, saveHoldings,
} from '../lib/review'

// 직접 적은 것 점검 (유튜브에서 본 것, 친구가 알려준 것, 이미 산 것)
function PickedReview() {
  const [list, setList] = useState(() => {
    const saved = loadHoldings()
    return saved.length ? saved : [emptyHolding()]
  })
  const [checked, setChecked] = useState(false)

  const result = useMemo(() => (checked ? review(list) : null), [checked, list])

  const update = (id, patch) => {
    setChecked(false)
    setList((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)))
  }
  const remove = (id) => {
    setChecked(false)
    setList((prev) => (prev.length > 1 ? prev.filter((h) => h.id !== id) : [emptyHolding()]))
  }
  const run = () => {
    saveHoldings(list)
    setChecked(true)
  }

  const totalW = list.reduce((s, h) => s + (Number(h.weight) || 0), 0)

  return (
    <>
      <p className="rv-lead">
        유튜브에서 본 것, 친구가 알려준 것, 이미 산 것. 이름을 적으면 <b>쏠림·비용·설명 가능 여부·구조</b>
        네 가지 기준으로만 봐요. 사라·팔아라는 말은 하지 않아요.
      </p>

      <section className="tk-card">
        {list.map((h, i) => (
          <article key={h.id} className="rv-item">
            <div className="rv-row">
              <input
                type="text"
                placeholder={i === 0 ? '예: 미국 지수 ETF, ○○전자' : '이름'}
                value={h.name}
                onChange={(e) => update(h.id, { name: e.target.value })}
                aria-label="이름"
              />
              <button type="button" className="rv-del" onClick={() => remove(h.id)} aria-label="지우기">×</button>
            </div>

            <div className="rv-row">
              <select value={h.type} onChange={(e) => update(h.id, { type: e.target.value })} aria-label="종류">
                {TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <label className="rv-num">
                <input type="text" inputMode="decimal" placeholder="비중" value={h.weight}
                  onChange={(e) => update(h.id, { weight: e.target.value })} />
                <span>%</span>
              </label>
              <label className="rv-num">
                <input type="text" inputMode="decimal" placeholder="보수" value={h.fee}
                  onChange={(e) => update(h.id, { fee: e.target.value })} />
                <span>%/년</span>
              </label>
            </div>

            <div className="rv-row rv-wrap">
              <select value={h.source} onChange={(e) => update(h.id, { source: e.target.value })} aria-label="어디서 알게 됐나">
                {SOURCES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <div className="rv-explain" role="group" aria-label="한 줄로 설명할 수 있나요">
                <span>한 줄 설명</span>
                <button type="button" aria-pressed={h.canExplain === true}
                  onClick={() => update(h.id, { canExplain: true })}>돼요</button>
                <button type="button" aria-pressed={h.canExplain === false}
                  onClick={() => update(h.id, { canExplain: false })}>안 돼요</button>
              </div>
            </div>
          </article>
        ))}

        <div className="tk-actions">
          <button type="button" onClick={() => { setChecked(false); setList((p) => [...p, emptyHolding()]) }}>
            + 하나 더
          </button>
          <button type="button" className="tk-primary" onClick={run}>점검하기</button>
        </div>
        {totalW > 0 && Math.abs(totalW - 100) > 1 && (
          <p className="tk-note">비중 합이 {Math.round(totalW)}%예요. 합이 100이 아니어도 비율로 계산해요.</p>
        )}
      </section>

      {result && (
        <section className={`tk-card rv-result ${result.score || ''}`} aria-live="polite">
          {result.score ? (
            <>
              <h2>{SCORE_TEXT[result.score].title}</h2>
              <p className="rv-lead">{SCORE_TEXT[result.score].body}</p>
            </>
          ) : (
            <p className="rv-lead">이름을 하나 이상 적어 주세요.</p>
          )}
          <ul className="rv-notes">
            {result.notes.map((n, i) => (
              <li key={i} className={n.level}>
                <strong>{n.title}</strong>
                <p>{n.body}</p>
                <small>기준: {n.rule}</small>
              </li>
            ))}
            {result.score === 'calm' && !result.notes.length && (
              <li className="ok"><strong>걸리는 기준이 없어요</strong><p>이제 할 일은 매달 넣고, 1년에 한 번 이 화면을 다시 여는 거예요.</p></li>
            )}
          </ul>
        </section>
      )}

      <section className="tk-card rv-how">
        <h2>점검 기준 (전부 공개)</h2>
        <ul>
          <li>쏠림: 한 회사 30% 이상 · 개별 주식 합 30% 이상 · 채권/예금 0%</li>
          <li>비용: 넓은 지수 ETF 0.5% · 테마 ETF 1% · 펀드 1.5% 초과</li>
          <li>구조: 이름에 레버리지·인버스 · 가상자산 10% 초과 · 항목 8개 초과</li>
          <li>이해: 한 줄로 설명이 안 되는 것 (특히 영상·지인에게서 들은 것)</li>
        </ul>
        <p className="disclaimer">
          숫자는 교육용 기준이며 정답이 아니에요. 특정 상품의 좋고 나쁨을 판단하지 않고, 입력한 내용은 이 기기에만 저장돼요.
          투자 자문이 아닙니다.
        </p>
      </section>
    </>
  )
}

// 내 투자 구성 점검: 지수·자산군으로 담아 보기 / 직접 적은 것 점검
export default function Review({ onBack }) {
  const [tab, setTab] = useState('index')
  return (
    <div className="screen rv">
      <TopBar onBack={onBack} />
      <h1 className="tk-title">
        <span className="t-strong">종목은 안 골라드려요.</span>
        <span className="t-serif">고른 것을 같이 볼 수는 있어요</span>
      </h1>
      <div className="mn-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'index'} onClick={() => setTab('index')}>
          지수·자산군으로 담기
        </button>
        <button type="button" role="tab" aria-selected={tab === 'picked'} onClick={() => setTab('picked')}>
          유튜브에서 본 것 점검
        </button>
      </div>
      {tab === 'index' ? <PortfolioCheck /> : <PickedReview />}
    </div>
  )
}
```

## src/screens/Sim.jsx
<a id="src-screens-sim-jsx"></a>

```jsx
import { useEffect, useRef, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, ReferenceLine, ResponsiveContainer } from 'recharts'
import TopBar from '../components/TopBar'
import Why from '../components/Why'
import { koreanUnit } from '../lib/format'
import { diagnose } from '../lib/diagnosis'
import { TYPES } from '../data/results'
import { SOURCES } from '../data/realMarkets'
import { LIVE_SOURCE, loadLiveMarket } from '../lib/liveMarket'
import {
  BEHAVIORS,
  DEFAULT_PCT,
  FRACTIONS,
  START_PCTS,
  pctLevel,
  LAST_MONTH,
  COUNTRIES,
  recentScenario,
  START_CASH,
  START_INVESTED,
  advance,
  applyAction,
  benchmarks,
  classify,
  headlineFor,
  makeRun,
  moodOf,
  outcomeNote,
  reentered,
  startState,
} from '../lib/sim'

const LEVEL_RANK = { stable: 0, balanced: 1, active: 2 }
const START_TOTAL = START_INVESTED + START_CASH
const LAST_KEY = 'invest-compass:sim-last'

// 직전에 나온 시장은 이어서 나오지 않게 기억해둔다
function loadLast() {
  try {
    return localStorage.getItem(LAST_KEY)
  } catch {
    return null
  }
}

function saveLast(key) {
  try {
    localStorage.setItem(LAST_KEY, key)
  } catch {
    // 저장이 막혀도 게임은 그대로 진행된다
  }
}

// 나침반 눈금처럼 36칸으로 지난 달을 보여준다
function MonthTicks({ month, moments }) {
  return (
    <div className="sim-ticks" aria-hidden="true">
      {Array.from({ length: LAST_MONTH }, (_, i) => (
        <i
          key={i}
          className={[
            i < month ? 'on' : '',
            moments.some((m) => m.month === i + 1) ? 'moment' : '',
          ].join(' ')}
        />
      ))}
    </div>
  )
}

const DIR_COLOR = { up: '#2e9e6b', down: '#c2410c', flat: '#9aa0bf' }

// 두 시점 사이 시장이 어느 쪽으로 움직였는지 (1% 넘게 변해야 오름·내림으로 본다)
function directionOf(market, fromMonth, toMonth) {
  const change = (market[toMonth] - market[fromMonth]) / market[fromMonth]
  if (change > 0.01) return { dir: 'up', change }
  if (change < -0.01) return { dir: 'down', change }
  return { dir: 'flat', change }
}

// 마지막 점에 붙는 방향 화살표
function EndDot({ cx, cy, dir }) {
  if (cx == null || cy == null) return null
  const color = DIR_COLOR[dir]
  // 오르면 점 위에 ▲, 내리면 점 아래에 ▼, 제자리면 오른쪽에 ▶
  const arrow =
    dir === 'up'
      ? `M${cx} ${cy - 22} l7 10 h-14 z`
      : dir === 'down'
        ? `M${cx} ${cy + 22} l7 -10 h-14 z`
        : `M${cx + 20} ${cy} l-10 7 v-14 z`
  return (
    <g>
      <circle cx={cx} cy={cy} r={9} fill={color} opacity={0.18} />
      <circle cx={cx} cy={cy} r={5} fill={color} stroke="#fff" strokeWidth={2} />
      <path d={arrow} fill={color} className={`dot-arrow dot-${dir}`} />
    </g>
  )
}

const FX_TEXT = { up: '올랐어요', down: '떨어졌어요', flat: '제자리예요' }
const FX_MARK = { up: '▲', down: '▼', flat: '→' }

function MarketChart({ market, month, baseMonth = 0, fx = null }) {
  const data = market.slice(0, month + 1).map((v, i) => ({ m: i, v }))
  const { dir } = fx ?? directionOf(market, baseMonth, month)
  const last = data.length - 1
  const renderDot = (props) =>
    props.index === last ? (
      <EndDot key="end" cx={props.cx} cy={props.cy} dir={dir} />
    ) : (
      <g key={props.index} />
    )

  return (
    <div className={`sim-chart${fx ? ` fx-${fx.dir}` : ''}`} aria-hidden="true">
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 26, right: 26, left: 4, bottom: 26 }}>
          <XAxis dataKey="m" type="number" domain={[0, LAST_MONTH]} hide />
          <YAxis
            domain={[Math.floor(Math.min(...market) * 0.9), Math.ceil(Math.max(...market) * 1.06)]}
            hide
          />
          <ReferenceLine y={100} stroke="#9aa0bf" strokeDasharray="4 4" />
          <Area
            type="monotone"
            dataKey="v"
            stroke="#3346f5"
            strokeWidth={3}
            fill="#3346f5"
            fillOpacity={0.12}
            dot={renderDot}
            activeDot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
      {fx && (
        <div className="sim-fx">
          <span className="fx-mark m1">{FX_MARK[fx.dir]}</span>
          <span className="fx-mark m2">{FX_MARK[fx.dir]}</span>
          <span className="fx-mark m3">{FX_MARK[fx.dir]}</span>
          <span className="fx-chip">
            {FX_MARK[fx.dir]} {fx.dir === 'flat' ? '' : `${Math.abs(Math.round(fx.change * 100))}% `}
            {FX_TEXT[fx.dir]}
          </span>
        </div>
      )}
      <p className="sim-chart-legend">점선은 시작했을 때의 시장</p>
    </div>
  )
}

function pct(now, base) {
  const p = ((now - base) / base) * 100
  return `${p >= 0 ? '+' : ''}${p.toFixed(0)}%`
}

export default function Sim({ answers, onBack }) {
  const [phase, setPhase] = useState('intro') // intro | play | done
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(null)
  const [state, setState] = useState(null)
  const [actions, setActions] = useState({})
  const [startPct, setStartPct] = useState(DEFAULT_PCT) // 처음 투자 비중
  const [country, setCountry] = useState('all') // 어느 나라 시장에서
  const [live, setLive] = useState(null) // 매일 갱신되는 코스피 (없으면 null)
  useEffect(() => {
    let alive = true
    loadLiveMarket().then((j) => alive && setLive(j))
    return () => {
      alive = false
    }
  }, [])
  const recent = live ? recentScenario(live) : null
  const [pending, setPending] = useState(null) // 'sell' | 'buy' : 비율 고르는 중
  // 선택한 뒤 다음 순간까지 그래프가 이어지는 동안의 상태
  const [anim, setAnim] = useState(null) // { shown: 지금까지 그린 달, fx: 오름·내림 효과 }
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // 시작할 때마다 새 시장을 고른다 (직전과 다른 유형, 숫자는 매번 조금씩 다름)
  const restart = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setAnim(null)
    const next = makeRun(run ? run.scenario.key : loadLast(), Math.random, country, recent ? [recent] : [])
    saveLast(next.scenario.key)
    setRun(next)
    setState(startState(next, startPct))
    setPending(null)
    setActions({})
    setStep(0)
    setPhase('play')
  }

  const choose = (action) => {
    if (anim) return // 효과가 도는 동안은 다시 누르지 않게
    setPending(null)
    const moments = run.scenario.moments
    const moment = moments[step]
    const acted = applyAction(state, action)
    const isLast = step === moments.length - 1
    const nextMonth = isLast ? LAST_MONTH : moments[step + 1].month
    const nextState = advance(acted, nextMonth, run.market)
    const fx = directionOf(run.market, moment.month, nextMonth)
    setActions({ ...actions, [moment.month]: action })

    const commit = () => {
      setState(nextState)
      setAnim(null)
      if (isLast) setPhase('done')
      else setStep(step + 1)
    }

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      // 움직임 줄이기: 그래프는 한 번에, 결과 표시는 잠깐만
      setAnim({ shown: nextMonth, fx })
      timers.current.push(setTimeout(commit, 600))
      return
    }

    // 한 달씩 그래프를 이어 그린 뒤, 효과를 잠깐 보여주고 다음 순간으로
    const STEP_MS = 90
    const HOLD_MS = 950
    const months = nextMonth - moment.month
    setAnim({ shown: moment.month, fx: null })
    for (let i = 1; i <= months; i++) {
      timers.current.push(
        setTimeout(() => setAnim({ shown: moment.month + i, fx: i === months ? fx : null }), i * STEP_MS),
      )
    }
    timers.current.push(setTimeout(commit, months * STEP_MS + HOLD_MS))
  }

  if (phase === 'intro') {
    return (
      <div className="screen">
        <TopBar onBack={onBack} />
        <p className="sim-kicker">모의투자</p>
        <h1 className="page-title">
        <span className="t-strong">가상의 1,000만원으로</span>
        <span className="t-serif">3년을 버텨보세요</span>
      </h1>
        <p className="learn-lead">
          "떨어지면 어떻게 하시겠어요?"라는 질문에 답하는 것과, 실제로 떨어지는 걸 보는 건
          달라요. 실제로 있었던 시장을 가상의 돈으로 겪어보고, 내가 어떻게 움직이는지 확인해봐요.
        </p>
        {live && (
          <div className="sim-live" aria-label="최신 코스피">
            <span className="sim-live-dot" aria-hidden="true" />
            <span className="sim-live-text">
              코스피 {Number(live.kospi.latest.date.slice(5, 7))}월 {Number(live.kospi.latest.date.slice(8, 10))}일 종가{' '}
              <strong>{live.kospi.latest.close.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}</strong>{' '}
              <em className={live.kospi.latest.changePct >= 0 ? 'is-up' : 'is-down'}>
                {live.kospi.latest.changePct >= 0 ? '▲' : '▼'} {Math.abs(live.kospi.latest.changePct).toFixed(2)}%
              </em>
            </span>
            <span className="sim-live-sub">
              공공데이터포털은 전 영업일 종가를 다음 영업일 오후에 올려요{recent ? ' · 최근 3년 시장도 함께 나와요' : ''}
            </span>
          </div>
        )}
        <fieldset className="sim-pct">
          <legend>어느 시장에서 해볼까요?</legend>
          <div className="sim-country-row">
            {COUNTRIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className="sim-pct-btn"
                aria-pressed={country === c.key}
                onClick={() => setCountry(c.key)}
              >
                <strong>{c.label}</strong>
                <span>{c.key === 'kr' ? '코스피' : c.key === 'us' ? 'S&P 500' : '한국·미국'}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="sim-pct">
          <legend>1,000만원 중 얼마를 투자하고 시작할까요?</legend>
          <div className="sim-pct-row">
            {START_PCTS.map((p) => (
              <button
                key={p}
                type="button"
                className="sim-pct-btn"
                aria-pressed={startPct === p}
                onClick={() => setStartPct(p)}
              >
                <strong>{p}%</strong>
                <span>{koreanUnit((START_TOTAL * p) / 100)}</span>
              </button>
            ))}
          </div>
          <p className="sim-pct-note">
            나머지는 현금으로 두고 시작해요. 이 선택도 성향을 보여주는 단서가 돼요.
          </p>
        </fieldset>
        <ol className="sim-rules">
          <li>
            <span>3년 동안 6번, 팔지 버틸지 더 살지, 그리고 얼마나 할지 골라요</span>
          </li>
          <li>
            <span>
              실제로 있었던 3년이 나와요. 금융위기, 코로나19, 상승장 중 어느 때였는지는 끝난 뒤에 알려드려요
            </span>
          </li>
          <li>
            <span>종목이 아니라 시장 전체(지수)의 움직임이에요. 진짜 돈은 오가지 않아요</span>
          </li>
        </ol>
        <button type="button" className="btn-primary" onClick={restart}>
          시작하기
          <span className="btn-sub">2분이면 끝나요</span>
        </button>
      </div>
    )
  }

  if (phase === 'done') {
    const total = state.invested + state.cash
    const b = benchmarks(run.market, startPct)
    const kind = classify(actions, run.scenario.moments)
    const extra = outcomeNote(kind, total, run.market, startPct)
    const endPct = Math.round((state.invested / total) * 100)
    const startLevel = pctLevel(startPct)
    const behavior = BEHAVIORS[kind]
    const cameBack = reentered(actions)
    const will = answers ? diagnose(answers).willingness : null
    const diff = will ? LEVEL_RANK[behavior.level] - LEVEL_RANK[will] : null

    return (
      <div className="screen">
        <TopBar onBack={onBack} />
        <p className="sim-kicker">3년 뒤 결과</p>
        <p className="sim-final">{koreanUnit(total)}</p>
        <p className="sim-final-sub">시작한 1,000만원보다 {pct(total, START_TOTAL)}</p>

        <dl className="sim-compare">
          <div className="is-me">
            <dt>내 선택대로</dt>
            <dd>{koreanUnit(total)}</dd>
          </div>
          <div>
            <dt>처음 비중({startPct}%) 그대로 뒀다면</dt>
            <dd>{koreanUnit(b.nothing)}</dd>
          </div>
          <div>
            <dt>처음부터 전부 넣고 그대로 뒀다면</dt>
            <dd>{koreanUnit(b.allIn)}</dd>
          </div>
        </dl>

        <section className="sim-reveal" aria-labelledby="reveal-title">
          <p className="sim-kicker">이번 시장은</p>
          <h2 id="reveal-title">{run.scenario.label}</h2>
          <p className="sim-reveal-when">
            {run.scenario.country === 'kr' ? '한국' : '미국'} · {run.scenario.period} · {run.scenario.name}
          </p>
          <MarketChart market={run.market} month={LAST_MONTH} baseMonth={0} />
          <p>{run.scenario.note}</p>
          <p className="sim-source">
            실제 데이터:{' '}
            <a href={(run.scenario.live ? LIVE_SOURCE : SOURCES[run.scenario.country]).url} target="_blank" rel="noreferrer">
              {(run.scenario.live ? LIVE_SOURCE : SOURCES[run.scenario.country]).name}
            </a>
            . {run.scenario.live ? '달마다 마지막 날 종가' : '월평균 값'}이라 하루 중 가장 낮았던 때보다는 덜 떨어져 보여요.
          </p>
        </section>

        <section className="sim-behavior" aria-labelledby="beh-title">
          <p className="sim-kicker">내 행동</p>
          <h2 id="beh-title">{behavior.title}</h2>
          <p className="sim-ratio">
            투자 비중 <strong>{startPct}%</strong>로 시작해서 <strong>{endPct}%</strong>로 끝났어요
          </p>
          <p>{behavior.lesson}</p>
          {extra && <p className="sim-extra">{extra}</p>}
          {cameBack && (
            <p>
              판 뒤에 다시 들어온 건 좋은 선택이었어요. 다만 바닥에서 다시 오르는 동안 쉬고 있던
              만큼은 놓쳤어요.
            </p>
          )}
        </section>

        {will && (
          <section className="sim-vs" aria-labelledby="vs-title">
            <h2 id="vs-title">진단 결과와 비교하면</h2>
            <div className="sim-vs-row">
              <span>
                말로 답한 마음 <strong>{TYPES[will].name}</strong>
              </span>
              <span aria-hidden="true">→</span>
              <span>
                실제 행동 <strong>{TYPES[behavior.level].name}</strong>
              </span>
            </div>
            <p className="sim-vs-start">
              처음 고른 비중 {startPct}%는 <strong>{TYPES[startLevel].name}</strong>에 가까운
              선택이었어요.
            </p>
            <p>
              {diff === 0 &&
                '말과 행동이 같았어요. 진단 결과를 믿고 그에 맞게 시작해도 좋아요.'}
              {diff < 0 &&
                '말로 답한 것보다 실제로는 더 조심스럽게 움직였어요. 처음에는 생각보다 안정적인 비중으로 시작하는 게 좋아요.'}
              {diff > 0 &&
                '말보다 행동이 더 대담했어요. 다만 가상 돈이라 쉬웠을 수도 있으니, 실제 돈으로는 조금 더 조심스럽게 시작해보세요.'}
            </p>
          </section>
        )}

        <Why title="이 모의투자의 한계">
          <p>
            한국과 미국에서 실제로 있었던 3년 10개 구간 중 하나를 골라요. 실제 시장이지만 월평균
            값이라 하루 중 가장 크게 떨어졌던 순간보다는 덜 무섭게 보이고, 과거와 똑같은 일이
            앞으로 일어난다는 보장도 없어요. 시장 전체(지수)라서 개별 종목은 훨씬 더 크게 흔들릴 수
            있어요.
          </p>
          <p>
            또 진짜 돈이 아니라서, 실제보다 대담하게 움직이기 쉬워요. 결과는 내 반응을 돌아보는
            참고로만 봐주세요.
          </p>
        </Why>

        <div className="result-actions sim-actions">
          <button type="button" className="btn-primary" onClick={restart}>
            다른 시장에서 다시 하기
            <span className="btn-sub">처음 비중 {startPct}% 그대로</span>
          </button>
          <button type="button" className="btn-secondary" onClick={() => setPhase('intro')}>
            비중 바꿔서 다시 하기
          </button>
          <button type="button" className="btn-link" onClick={onBack}>
            돌아가기
          </button>
        </div>

        <p className="disclaimer">
          모의투자는 교육용 가상 체험이며 실제 투자 수익과 관계없어요. 투자 자문이 아닙니다.
        </p>
      </div>
    )
  }

  // 진행 중
  const moments = run.scenario.moments
  const moment = moments[step]
  const mood = moodOf(moment.kind)
  const total = state.invested + state.cash
  const allCash = state.invested < 1
  const marketChange = pct(run.market[moment.month], run.market[0])

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <div className="sim-progress">
        <p className="sim-month">
          <strong>{moment.month}개월째</strong> / 36개월
          <span className="sim-step">
            선택 {step + 1} / {moments.length}
          </span>
        </p>
        <MonthTicks month={moment.month} moments={moments} />
      </div>

      <section key={moment.month} className={`sim-moment mood-${mood}`} aria-live="polite">
        <h1 className="sim-headline">{headlineFor(run.market, moment.month, moment.kind)}</h1>
        <p className="sim-detail">{moment.detail}</p>
      </section>

      <MarketChart
        market={run.market}
        month={anim ? anim.shown : moment.month}
        baseMonth={anim ? moment.month : step > 0 ? moments[step - 1].month : 0}
        fx={anim?.fx ?? null}
      />

      <dl className="sim-numbers">
        <div>
          <dt>내 돈 전체</dt>
          <dd className="sim-big">{koreanUnit(total)}</dd>
          <dd className="sim-delta">시작보다 {pct(total, START_TOTAL)}</dd>
        </div>
        <div>
          <dt>투자 중</dt>
          <dd>{koreanUnit(state.invested)}</dd>
          <dd className="sim-delta">비중 {Math.round((state.invested / total) * 100)}%</dd>
        </div>
        <div>
          <dt>현금</dt>
          <dd>{koreanUnit(state.cash)}</dd>
        </div>
      </dl>
      <p className="sr-only">시장은 시작보다 {marketChange} 움직였어요.</p>

      <div
        className={`sim-choices${anim ? ' is-busy' : ''}`}
        role="group"
        aria-label="어떻게 할까요"
        aria-busy={anim ? 'true' : undefined}
      >
        {pending ? (
          <div className="sim-amount">
            <p className="sim-amount-q">
              {pending === 'sell' ? '투자한 돈 중 얼마를 팔까요?' : '남은 현금 중 얼마를 넣을까요?'}
            </p>
            <div className="sim-amount-row">
              {FRACTIONS.map((f) => {
                const base = pending === 'sell' ? state.invested : state.cash
                return (
                  <button
                    key={f.value}
                    type="button"
                    className={`sim-amount-btn ${pending === 'sell' ? 'is-sell' : 'is-buy'}`}
                    onClick={() => choose({ type: pending, frac: f.value })}
                  >
                    <strong>{f.label}</strong>
                    <span>{koreanUnit(base * f.value)}</span>
                  </button>
                )
              })}
            </div>
            <button type="button" className="btn-link" onClick={() => setPending(null)}>
              다른 걸 고를래요
            </button>
          </div>
        ) : allCash ? (
          <>
            <button type="button" className="sim-choice" onClick={() => setPending('buy')}>
              <strong>다시 사기</strong>
              <span>현금 {koreanUnit(state.cash)} 중 얼마를 넣을지 골라요</span>
            </button>
            <button type="button" className="sim-choice" onClick={() => choose('hold')}>
              <strong>현금으로 두기</strong>
              <span>조금 더 지켜봐요</span>
            </button>
          </>
        ) : (
          <>
            <button type="button" className="sim-choice is-sell" onClick={() => setPending('sell')}>
              <strong>팔기</strong>
              <span>투자한 돈 중 얼마를 팔지 골라요</span>
            </button>
            <button type="button" className="sim-choice" onClick={() => choose('hold')}>
              <strong>그대로 두기</strong>
              <span>아무것도 하지 않아요</span>
            </button>
            <button
              type="button"
              className="sim-choice is-buy"
              onClick={() => setPending('buy')}
              disabled={state.cash < 1}
            >
              <strong>더 사기</strong>
              <span>
                {state.cash >= 1
                  ? `남은 현금 ${koreanUnit(state.cash)} 중 얼마를 넣을지 골라요`
                  : '남은 현금이 없어요'}
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
```

## src/screens/Start.jsx
<a id="src-screens-start-jsx"></a>

```jsx
import TopBar from '../components/TopBar'
import TabBar from '../components/TabBar'
import Onboarding from '../components/Onboarding'
import HomePlanCard from '../components/HomePlanCard'
import { loadPlanInput } from '../lib/plan'
import { formatDate } from '../lib/storage'
import { classifyFunds } from '../lib/accounts'
import { diagnose } from '../lib/diagnosis'
import { TYPES } from '../data/results'
import { FUND_TYPES } from '../data/accounts'
import { won } from '../lib/money'

// 홈: 처음 온 사람은 소개 4장. 그다음부터는 "지금 할 일 하나"가 맨 위
export default function Start({
  diag, funds, onboarded, status,
  onStart, onBrowse, onShowResult, onShowAccount, onFunds,
  onPlan, onMoney, onRetro, onGoal, onTab,
}) {
  const savedPlan = loadPlanInput()

  if (!onboarded && !diag && !savedPlan) {
    return <Onboarding onStart={onStart} onBrowse={onBrowse} />
  }

  const type = diag ? TYPES[diagnose(diag.answers).type] : null
  const fund = funds ? FUND_TYPES[classifyFunds(funds.answers).type] : null
  const date = diag ? formatDate(diag.at) : ''
  const m = status.month

  // 다음 할 일 하나. 위에서부터 첫 번째로 안 한 것
  const next = !diag
    ? { eyebrow: '시작', title: '나의 투자 성향은?', sub: '6문항 · 1분', go: onStart }
    : !savedPlan
      ? { eyebrow: '다음', title: '내 계획 만들기', sub: '매달 모으는 돈을 어디에 얼마씩', go: onPlan }
      : !status.incomeDone
        ? { eyebrow: `${m}월`, title: `${m}월 수입 적기`, sub: '월급이 들어오면 한 번만 적어요', go: () => onMoney('income') }
        : !status.savedDone
          ? { eyebrow: `${m}월`, title: '이번 달 모으기 기록', sub: status.pending ? `계획에서 ${won(status.pending)} 남았어요` : '비상금·적금·투자로 옮긴 돈', go: () => onMoney('transfer') }
          : !status.reviewDone
            ? { eyebrow: `${m}월`, title: '한 줄 회고 남기기', sub: '잘한 것 하나, 바꿀 것 하나', go: onRetro }
            : { eyebrow: `${m}월 완료`, title: '이번 달 할 일 끝', sub: `써도 되는 돈 ${won(status.left)}`, go: () => onMoney(), done: true }

  return (
    <div className="screen home">
      <TopBar hideHome />

      <p className="home-greet">{diag ? `다시 오셨네요 · ${date} 진단` : '반가워요'}</p>
      <h1 className="page-title">
        <span className="t-strong">지금</span>
        <span className="t-serif">할 일 하나</span>
      </h1>

      <button type="button" className={`home-next${next.done ? ' is-done' : ''}`} onClick={next.go}>
        <span className="home-next-text">
          <small>{next.eyebrow}</small>
          <strong>{next.title}</strong>
          <span>{next.sub}</span>
        </span>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>

      <div className="home-quick" aria-label="자주 쓰는 것">
        <button type="button" onClick={() => onMoney()}>돈 관리</button>
        <button type="button" onClick={() => onMoney('expense')}>쓴 돈 적기</button>
        <button type="button" onClick={onGoal}>1억까지</button>
      </div>

      {savedPlan && (
        <>
          <h2 className="home-sub">내 계획</h2>
          <HomePlanCard planInput={savedPlan} status={status} onOpen={onPlan} onRecord={() => onMoney('transfer')} />
        </>
      )}

      <div className="home-chips">
        {type ? (
          <button type="button" className="home-chip" onClick={onShowResult}>
            <span>내 출발점</span>
            <strong>{type.name}</strong>
          </button>
        ) : (
          <button type="button" className="home-chip is-cta" onClick={onStart}>
            <span>1분 진단</span>
            <strong>투자 성향 알아보기</strong>
          </button>
        )}
        {fund ? (
          <button type="button" className="home-chip" onClick={onShowAccount}>
            <span>내 돈</span>
            <strong>{fund.name}</strong>
          </button>
        ) : (
          type && (
            <button type="button" className="home-chip is-cta" onClick={onFunds}>
              <span>3문항 더</span>
              <strong>내 돈의 성격</strong>
            </button>
          )
        )}
      </div>

      <p className="disclaimer">교육 목적의 서비스이며 투자 자문이 아니에요.</p>
      <TabBar current="start" onTab={onTab} />
    </div>
  )
}
```

## src/screens/Tools.css
<a id="src-screens-tools-css"></a>

```css
/* 실행(Track) · 점검(Review) 공용. 변수는 theme-night.css 것을 그대로 쓴다 */
.tk, .rv { max-width: 560px; margin: 0 auto; padding: 0 16px 96px; }
.tk-title { margin: 20px 0 14px; font-size: 26px; line-height: 1.25; }
.tk-title .t-serif { font-size: 22px; margin-top: 4px; }

.tk-card {
  margin-top: 16px; padding: 18px 16px;
  border: 1px solid var(--line); border-radius: 18px; background: var(--surface);
}
.tk-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 10px; }
.tk-head h2 { margin: 0; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; }
.tk-count { font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
.tk-note { margin: 10px 0 0; font-size: 14px; color: var(--muted); }
.tk-msg { margin: 8px 0 0; font-size: 14px; color: var(--up); }
.tk-link { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; }

.tk-steps { list-style: none; margin: 0; padding: 0; }
.tk-steps li + li { border-top: 1px solid var(--line); }
.tk-steps label { display: flex; gap: 12px; padding: 12px 0; cursor: pointer; }
.tk-steps input { width: 20px; height: 20px; margin-top: 2px; flex: none; accent-color: #63e6a8; }
.tk-step-text { display: flex; flex-direction: column; gap: 3px; }
.tk-step-text strong { font-size: 15px; font-weight: 600; }
.tk-step-text small { font-size: 13px; color: var(--muted); line-height: 1.5; }
.tk-steps li.done strong { text-decoration: line-through; opacity: 0.6; }

.tk-months { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
.tk-months button {
  padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px;
  background: transparent; color: var(--muted); font-size: 13px; cursor: pointer;
}
.tk-months button.has { color: inherit; border-color: rgba(99, 230, 168, 0.6); }
.tk-months button[aria-selected='true'] { background: rgba(255, 255, 255, 0.12); color: inherit; border-color: currentColor; }

.tk-input-row { display: flex; align-items: center; gap: 8px; }
.tk-input-row input {
  flex: 1; min-width: 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px;
  background: rgba(255, 255, 255, 0.06); color: inherit; font-size: 20px; font-weight: 700; text-align: right;
  font-variant-numeric: tabular-nums;
}
.tk-primary {
  padding: 12px 18px; border: 0; border-radius: 12px; background: #fff; color: #1c0f47;
  font-weight: 700; font-size: 15px; cursor: pointer;
}
.tk-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.tk-actions button:not(.tk-primary) {
  padding: 11px 14px; border: 1px solid var(--line); border-radius: 12px; background: transparent;
  color: inherit; font-size: 14px; cursor: pointer;
}

.tk-bars { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; height: 120px; margin-top: 18px; align-items: end; }
.tk-bar-col { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; }
.tk-bar-col span { position: absolute; bottom: -18px; font-size: 11px; color: var(--muted); }
.tk-bar { width: 100%; max-width: 22px; border-radius: 4px 4px 0 0; background: #63e6a8; min-height: 2px; }
.tk-bar.under { background: #ffd66b; }
.tk-bar.none { background: rgba(255, 255, 255, 0.12); }
.tk-bar-plan { position: absolute; left: 0; right: 0; border-top: 1px dashed rgba(255, 255, 255, 0.45); }
.tk-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 8px; margin: 32px 0 0; }
.tk-stats div { padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); }
.tk-stats dt { font-size: 12.5px; color: var(--muted); }
.tk-stats dd { margin: 2px 0 0; font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }

/* Review */
.rv-lead { margin: 0 0 4px; font-size: 15px; line-height: 1.6; color: var(--muted); }
.rv-item { padding: 12px 0; }
.rv-item + .rv-item { border-top: 1px solid var(--line); }
.rv-row { display: flex; gap: 8px; align-items: center; margin-top: 8px; }
.rv-row:first-child { margin-top: 0; }
.rv-wrap { flex-wrap: wrap; }
.rv-row input, .rv-row select {
  min-width: 0; padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px;
  background: rgba(255, 255, 255, 0.06); color: inherit; font-size: 16px;
}
.rv-row > input[type='text'] { flex: 1; }
.rv-row select { flex: 1; }
.rv-num { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
.rv-num input { width: 64px; text-align: right; font-variant-numeric: tabular-nums; }
.rv-num span { font-size: 13px; color: var(--muted); }
.rv-del { width: 36px; height: 36px; border: 1px solid var(--line); border-radius: 50%; background: transparent; color: var(--muted); font-size: 18px; cursor: pointer; }
.rv-explain { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--muted); }
.rv-explain button { padding: 6px 10px; border: 1px solid var(--line); border-radius: 999px; background: transparent; color: var(--muted); font-size: 13px; cursor: pointer; }
.rv-explain button[aria-pressed='true'] { background: #fff; color: #1c0f47; border-color: #fff; }

.rv-result h2 { margin: 0 0 6px; font-size: 19px; }
.rv-result.stop { border-color: rgba(255, 120, 100, 0.6); }
.rv-result.look { border-color: rgba(255, 214, 107, 0.6); }
.rv-result.calm { border-color: rgba(99, 230, 168, 0.6); }
.rv-notes { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 10px; }
.rv-notes li { padding: 12px 14px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); border-left: 3px solid var(--line); }
.rv-notes li.warn { border-left-color: #ff7864; }
.rv-notes li.note { border-left-color: #ffd66b; }
.rv-notes li.ok { border-left-color: #63e6a8; }
.rv-notes strong { display: block; font-size: 15px; }
.rv-notes p { margin: 4px 0 6px; font-size: 14px; line-height: 1.55; }
.rv-notes small { font-size: 12.5px; color: var(--muted); }
.rv-how ul { margin: 6px 0 10px; padding-left: 18px; font-size: 14px; color: var(--muted); }
.rv-how h2 { margin: 0; font-size: 16px; }

/* ===== Budget (가계부) ===== */
.bg-alloc { list-style: none; margin: 0; padding: 0; }
.bg-alloc li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
.bg-alloc li + li { border-top: 1px solid var(--line); }
.bg-alloc-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.bg-alloc-text strong { font-size: 15px; font-weight: 600; }
.bg-alloc-text small { font-size: 13px; color: var(--muted); line-height: 1.45; }
.bg-alloc .rv-num input { width: 84px; }

.bg-group { margin-top: 14px; }
.bg-group-head { display: flex; justify-content: space-between; font-size: 13px; color: var(--muted); padding-bottom: 6px; border-bottom: 1px solid var(--line); }
.bg-list { list-style: none; margin: 0; padding: 0; }
.bg-list li { display: grid; grid-template-columns: auto 1fr auto 36px; align-items: center; gap: 8px; padding: 8px 0; font-size: 14px; }
.bg-list li + li { border-top: 1px dashed var(--line); }
.bg-cat { font-weight: 600; white-space: nowrap; }
.bg-memo { color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bg-amt { font-variant-numeric: tabular-nums; white-space: nowrap; }

.bg-sum h2 { margin: 0 0 12px; font-size: 17px; }
.bg-sum.over { border-color: rgba(255, 120, 100, 0.6); }
.bg-bar { display: flex; height: 14px; border-radius: 999px; overflow: hidden; background: rgba(255, 255, 255, 0.12); }
.bg-bar i { display: block; height: 100%; transition: width 0.25s; }
.bg-bar .save { background: #63e6a8; }
.bg-bar .fixed { background: rgba(255, 255, 255, 0.55); }
.bg-bar .vary { background: #ffd66b; }
.bg-sum .tk-stats { margin-top: 16px; }
.bg-sum dd.bad { color: #ff7864; }

.bg-table { width: 100%; border-collapse: collapse; font-size: 13.5px; font-variant-numeric: tabular-nums; }
.bg-table th { font-weight: 500; color: var(--muted); text-align: right; padding: 6px 4px; border-bottom: 1px solid var(--line); }
.bg-table td { text-align: right; padding: 7px 4px; border-bottom: 1px solid var(--line); }
.bg-table th:first-child, .bg-table td:first-child { text-align: left; }
.bg-table tr.none td { color: var(--muted); opacity: 0.5; }
.bg-table tbody tr:not(.none) { cursor: pointer; }

/* 입력 줄: 메모칸이 있을 때 모바일에서 두 줄로 */
.rv-row > input[type='text'] { flex: 1 1 140px; }
@media (max-width: 420px) {
  .rv-row.rv-wrap .tk-primary { flex: 1 1 100%; }
}

/* 가계부 금액 칸: 세 자리(250만원)까지 잘리지 않게 */
.bg .rv-num input { width: 84px; }

/* ===== 월말 한 줄 회고 ===== */
.rt-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.rt-field span { font-size: 15px; font-weight: 600; }
.rt-field textarea {
  padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; resize: vertical;
  background: rgba(255, 255, 255, 0.06); color: inherit; font: inherit; font-size: 16px; line-height: 1.5;
}
.rt-past-title { margin: 0 0 8px; font-size: 16px; }
.rt-past { list-style: none; margin: 0; padding: 0; }
.rt-past li { padding: 10px 0; }
.rt-past li + li { border-top: 1px solid var(--line); }
.rt-past strong { font-size: 14px; }
.rt-past p { margin: 4px 0 0; font-size: 14px; color: var(--muted); }

/* 가계부 지출 항목 버튼 */
.bg-cats { display: grid; gap: 10px; margin-bottom: 12px; }
.bg-cat-label { display: block; margin-bottom: 6px; font-size: 13px; color: var(--muted); }
.bg-cat-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.bg-cat-chips .chip { margin: 0; padding: 8px 13px; font-size: 14px; }

/* 가계부 금액 칸: 컴퓨터 브라우저의 위아래 화살표가 숫자를 가려서 숨긴다 */
.bg input[type='number']::-webkit-inner-spin-button,
.bg input[type='number']::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.bg input[type='number'] { -moz-appearance: textfield; appearance: textfield; }

/* 쓴 돈 금액 칸: 원 단위(1,234,567)까지 들어가게 */
.bg .bg-spend-num input { width: 130px; }

/* 한눈에 요약: 원 단위 금액이 한 줄에 들어가게 2 × 2 */
.bg-sum .tk-stats { grid-template-columns: 1fr 1fr; }

/* ===== 적금·예금 금리 ===== */
.tk-lead { margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: var(--muted); word-break: keep-all; }
.rt-h2 { margin: 4px 0 10px; font-size: 16px; }
.rt-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
.rt-stat { padding: 12px 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.06); }
.rt-stat-title { margin: 0 0 6px; font-size: 13px; font-weight: 700; color: var(--muted); }
.rt-stat dl { margin: 0; display: grid; gap: 6px; }
.rt-stat dt { font-size: 13px; color: var(--muted); }
.rt-stat dd { margin: 0; font-size: 19px; font-weight: 800; font-variant-numeric: tabular-nums; }
.rt-stat-n { margin: 8px 0 0; font-size: 13px; color: var(--muted); }
.rt-conds { list-style: none; margin: 0 0 10px; padding: 0; display: grid; gap: 8px; }
.rt-conds li { display: grid; grid-template-columns: 110px 1fr 42px; align-items: center; gap: 10px; font-size: 14px; }
.rt-conds i { height: 8px; border-radius: 4px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.rt-conds b { display: block; height: 100%; border-radius: 4px; background: var(--sun, #ffd84d); }
.rt-conds em { font-style: normal; text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); }
.rt-form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
.rt-form label { display: flex; align-items: center; gap: 6px; font-size: 14px; color: var(--muted); }
.rt-form input { width: 100%; min-width: 0; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; text-align: right; }
.rt-form input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.rt-result { grid-template-columns: 1fr 1fr; margin-top: 12px; }
.rt-receive { color: var(--up, #63e6a8); }
.rt-ext { display: block; margin: 18px 0 8px; text-align: center; text-decoration: none; }

/* ================================================================
   이번 달 돈 관리 (v6 방식)
   ================================================================ */
.mn-alert { margin: 0 0 12px; padding: 10px 14px; border-radius: 12px; background: var(--warn-bg); color: var(--warn-text); font-size: 14px; line-height: 1.5; word-break: keep-all; }
.mn-notice { border-color: var(--sun, #ffd84d); }
.mn-notice p { margin: 0 0 6px; font-size: 14px; line-height: 1.6; word-break: keep-all; }

.mn-month { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 4px 0 14px; }
.mn-month strong { min-width: 110px; text-align: center; font-size: 20px; }
.mn-month button {
  width: 40px; height: 40px; border: 1px solid var(--line); border-radius: 50%;
  background: var(--surface); color: var(--ink); font-size: 22px; line-height: 1; cursor: pointer;
}
.mn-month button:disabled { opacity: 0.35; cursor: default; }

.mn-sum { grid-template-columns: 1fr 1fr; }
.mn-sum dd.is-in { color: var(--up, #63e6a8); }
.mn-sum dd.is-save { color: var(--sun, #ffd84d); }
.mn-sum-note { margin: 6px 0 12px; }

.mn-add { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 4px 0 14px; }
.mn-add button {
  padding: 14px 0; border: 1px solid var(--line); border-radius: 16px; background: var(--surface);
  color: var(--ink); font: inherit; font-size: 16px; font-weight: 700; cursor: pointer;
}
.mn-add button.is-save { border-color: transparent; background: var(--btn-bg, #fff); color: var(--btn-fg, #24175e); }
.mn-add button:active { transform: scale(0.97); }

.mn-tabs { display: flex; gap: 6px; margin: 0 0 10px; overflow-x: auto; scrollbar-width: none; }
.mn-tabs button {
  flex: none; padding: 9px 14px; border: 1px solid var(--line); border-radius: 999px;
  background: transparent; color: var(--muted); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
}
.mn-tabs button[aria-selected='true'] { border-color: var(--ink); color: var(--ink); background: var(--surface); }

.mn-day + .mn-day { margin-top: 10px; }
.mn-date { margin: 0 0 4px; font-size: 13px; font-weight: 700; color: var(--muted); }
.mn-day ul { list-style: none; margin: 0; padding: 0; }
.mn-tx {
  display: grid; grid-template-columns: 10px 1fr auto; align-items: center; gap: 12px; width: 100%;
  padding: 10px 2px; border: 0; border-bottom: 1px solid var(--line); background: transparent;
  color: var(--ink); font: inherit; text-align: left; cursor: pointer;
}
.mn-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--muted); }
.mn-dot.t-income, .mn-dot.t-refund { background: var(--up, #63e6a8); }
.mn-dot.t-transfer { background: var(--sun, #ffd84d); }
.mn-dot.t-expense { background: var(--down, #ff8a7a); }
.mn-tx-text { display: grid; gap: 2px; min-width: 0; }
.mn-tx-text strong { font-size: 15px; font-weight: 600; }
.mn-tx-text span { font-size: 13px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mn-amt { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.mn-amt.t-income, .mn-amt.t-refund { color: var(--up, #63e6a8); }
.mn-amt.t-transfer { color: var(--muted); }

.mn-fund { padding: 12px 0; border-bottom: 1px solid var(--line); }
.mn-fund-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.mn-fund-top strong { font-size: 16px; }
.mn-fund-top span { font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }
.mn-fund-top span.is-minus { color: var(--down, #ff8a7a); }
.mn-fund-sub { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: center; margin: 4px 0 6px; font-size: 13px; color: var(--muted); }
.mn-fund-sub .tk-link { margin-left: auto; font-size: 13px; }
.mn-fund-edit { display: grid; gap: 8px; margin-top: 10px; }
.mn-fund-edit label { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 14px; color: var(--muted); }
.mn-total { margin: 12px 0 0; text-align: right; font-size: 15px; font-weight: 700; }

.mn-bar { display: block; height: 8px; border-radius: 4px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.mn-bar b { display: block; height: 100%; border-radius: 4px; background: var(--sky, #c9c3ff); transition: width 0.4s ease; }
.mn-bar.is-done b { background: var(--up, #63e6a8); }
.mn-bar.is-over b { background: var(--down, #ff8a7a); }

.mn-plan-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 10px; }
.mn-plan-head p { margin: 0; font-size: 15px; }
.mn-plan { list-style: none; margin: 0 0 14px; padding: 0; display: grid; gap: 12px; }
.mn-plan li { display: grid; grid-template-columns: 86px 1fr; grid-template-rows: auto auto; align-items: center; gap: 4px 10px; }
.mn-plan-name { font-size: 14px; font-weight: 600; }
.mn-plan-num { grid-column: 1 / -1; text-align: right; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
.mn-plan-edit { padding: 0; border: 0; background: none; color: var(--ink); font: inherit; font-size: 13px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.mn-plan-input { display: inline-flex; align-items: center; gap: 6px; }

.mn-won { display: inline-flex; align-items: center; gap: 6px; }
.mn-won input {
  width: 130px; padding: 9px 12px; border: 1px solid var(--line); border-radius: 12px;
  background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; text-align: right; font-variant-numeric: tabular-nums;
}
.mn-won span { font-size: 14px; color: var(--muted); }
.mn-won.is-big { display: flex; margin: 14px 0 6px; }
.mn-won.is-big input { flex: 1; width: auto; padding: 14px 16px; font-size: 26px; font-weight: 700; }

.mn-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.mn-chips .chip { margin: 0; padding: 8px 13px; font-size: 14px; }
.mn-label { margin: 12px 0 6px; font-size: 13px; color: var(--muted); }

/* 아래에서 올라오는 기록 창 */
.mn-sheet-wrap { position: fixed; inset: 0; z-index: 80; display: flex; align-items: flex-end; justify-content: center; background: rgba(8, 4, 30, 0.6); }
.mn-sheet {
  width: min(100%, 560px); max-height: 92dvh; overflow-y: auto;
  padding: 18px 20px calc(18px + env(safe-area-inset-bottom, 0px));
  border-radius: 24px 24px 0 0; background: #24186a; border-top: 1px solid var(--line);
  animation: mn-up 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes mn-up { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.mn-sheet-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.mn-sheet-head strong { font-size: 18px; }
.mn-sheet-row { display: grid; grid-template-columns: auto 1fr; gap: 8px; margin: 14px 0 6px; }
.mn-sheet-row input {
  min-width: 0; padding: 11px 12px; border: 1px solid var(--line); border-radius: 12px;
  background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; color-scheme: dark;
}
.mn-sheet-actions { display: flex; gap: 8px; margin-top: 10px; }
.mn-sheet-actions .tk-primary { flex: 1; }
.mn-delete { padding: 12px 18px; border: 1px solid var(--down, #ff8a7a); border-radius: 999px; background: transparent; color: var(--down, #ff8a7a); font: inherit; font-weight: 700; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .mn-sheet { animation: none; } }
/* 큰 금액 칸이 창 밖으로 넘치지 않게 */
.mn-won.is-big input { min-width: 0; }
.mn-sheet { box-sizing: border-box; }

/* ===== 내 투자 구성 점검: 지수·자산군으로 담기 ===== */
.pf-search { width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; }
.pf-results { list-style: none; margin: 10px 0 0; padding: 0; max-height: 320px; overflow-y: auto; }
.pf-results button {
  display: grid; grid-template-columns: 1fr auto 28px; align-items: center; gap: 10px; width: 100%;
  padding: 10px 2px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); font: inherit; text-align: left; cursor: pointer;
}
.pf-r-text { display: grid; gap: 2px; min-width: 0; }
.pf-r-text strong { font-size: 15px; }
.pf-r-text span { font-size: 13px; color: var(--muted); word-break: keep-all; }
.pf-plus { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--surface-2); font-size: 18px; }
.pf-badge { padding: 3px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; white-space: nowrap; background: rgba(255, 255, 255, 0.1); color: var(--muted); }
.pf-badge.g-equity { color: #c9c3ff; }
.pf-badge.g-bond, .pf-badge.g-cash { color: var(--up, #63e6a8); }
.pf-badge.g-gold { color: var(--sun, #ffd84d); }
.pf-badge.g-theme, .pf-badge.g-lev { color: var(--down, #ff8a7a); }
.pf-total { font-size: 14px; font-weight: 700; color: var(--down, #ff8a7a); }
.pf-total.is-ok { color: var(--up, #63e6a8); }
.pf-hold { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.pf-h-text { display: grid; gap: 2px; }
.pf-h-text strong { font-size: 15px; }
.pf-h-text span { font-size: 13px; color: var(--muted); }
.pf-w { display: inline-flex; align-items: center; gap: 4px; color: var(--muted); }
.pf-w input { width: 64px; padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; text-align: right; }
.pf-sim-form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
.pf-sim-form label { display: flex; align-items: center; gap: 6px; font-size: 14px; color: var(--muted); }
.pf-sim-form input, .pf-sim-form select { min-width: 0; width: 100%; padding: 9px 10px; border: 1px solid var(--line); border-radius: 10px; background: rgba(255, 255, 255, 0.06); color: var(--ink); font: inherit; font-size: 16px; text-align: right; }
.pf-sim-form input::-webkit-inner-spin-button, .pf-w input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.pf-sim-stats { grid-template-columns: 1fr 1fr; }
.pf-sim-stats dd.is-down { color: var(--down, #ff8a7a); }
.pf-years { display: flex; align-items: center; gap: 3px; height: 90px; margin: 14px 0 6px; position: relative; }
.pf-years::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; border-top: 1px dashed var(--line); }
.pf-years span { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 50%; align-self: flex-start; position: relative; }
.pf-years span.is-down { justify-content: flex-start; align-self: flex-end; }
.pf-years i { display: block; width: 100%; max-width: 12px; border-radius: 3px; background: var(--up, #63e6a8); }
.pf-years span.is-down i { background: var(--down, #ff8a7a); }
.pf-years small { position: absolute; bottom: -16px; font-size: 10px; color: var(--muted); }
.pf-years span.is-down small { bottom: auto; top: -16px; }
.pf-split { list-style: none; margin: 8px 0; padding: 0; }
.pf-split li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--line); font-size: 15px; }
.pf-fine ul { margin: 0; padding-left: 18px; color: var(--muted); font-size: 14px; line-height: 1.7; }
```

## src/screens/Track.jsx
<a id="src-screens-track-jsx"></a>

```jsx
import { useEffect, useRef, useState } from 'react'
import TopBar from '../components/TopBar'
import { loadDone, stepsFor, toggleDone } from '../lib/checklist'
import { exportBackup, importBackup } from '../lib/backup'

// 실행 체크리스트와 백업. 돈 기록은 돈 관리 화면 하나에서 한다
// buckets: 계획에 들어 있는 그릇 (없으면 전체 단계)
export default function Track({ buckets = [], focusBackup = false, onBack, onReview, onMoney }) {
  const STEPS = stepsFor(buckets)
  const [done, setDone] = useState(loadDone)
  const [msg, setMsg] = useState('')
  const fileRef = useRef(null)
  const backupRef = useRef(null)
  // 더보기 탭의 "백업"으로 들어오면 백업 칸으로 바로
  useEffect(() => {
    if (focusBackup) setTimeout(() => backupRef.current?.scrollIntoView({ block: 'start' }), 50)
  }, [focusBackup])

  const doneCount = STEPS.filter((s) => done[s.id]).length

  const onImport = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const n = await importBackup(file)
      setMsg(`${n}개 항목을 가져왔어요. 화면을 새로고침하면 반영돼요.`)
      setDone(loadDone())
    } catch (err) {
      setMsg(err.message)
    } finally {
      e.target.value = ''
    }
  }

  return (
    <div className="screen tk">
      <TopBar onBack={onBack} />

      <h1 className="tk-title">
        <span className="t-strong">계획은 세웠고,</span>
        <span className="t-serif">이제 손으로 옮길 차례</span>
      </h1>

      {/* 1. 체크리스트 */}
      <section className="tk-card">
        <header className="tk-head">
          <h2>실행 체크리스트</h2>
          <span className="tk-count">{doneCount} / {STEPS.length}</span>
        </header>
        <ol className="tk-steps">
          {STEPS.map((s) => (
            <li key={s.id} className={done[s.id] ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(done[s.id])}
                  onChange={() => setDone(toggleDone(s.id))}
                />
                <span className="tk-step-text">
                  <strong>{s.title}</strong>
                  <small>{s.detail}</small>
                </span>
              </label>
            </li>
          ))}
        </ol>
        <p className="tk-note">
          금액을 기록하면 홈 카드의 "이번 달 넣었어요"도 함께 체크돼요. 특정 상품·회사는 적지 않았어요. 고르는 기준이 궁금하면{' '}
          <button type="button" className="tk-link" onClick={onReview}>내가 고른 것 점검</button>에서 확인하세요.
        </p>
      </section>

      {/* 2. 돈 기록은 돈 관리에서 */}
      <section className="tk-card">
        <h2>매달 기록은 돈 관리에서</h2>
        <p className="tk-note">
          수입·모으기·쓴 돈을 한 번만 적으면 목적별 잔액과 계획 실행률이 같이 바뀌어요.
        </p>
        <div className="tk-actions">
          <button type="button" className="tk-primary" onClick={onMoney}>
            돈 관리 열기
          </button>
        </div>
      </section>

      {/* 3. 백업 */}
      <section className="tk-card" ref={backupRef} id="backup">
        <header className="tk-head"><h2>이 기기 밖으로 저장</h2></header>
        <p className="tk-note">
          서버가 없어서 기록은 이 기기에만 있어요. 폰을 바꾸기 전에 파일로 내보내 두세요.
        </p>
        <div className="tk-actions">
          <button type="button" onClick={() => setMsg(`${exportBackup()}개 항목을 파일로 내보냈어요`)}>
            JSON으로 내보내기
          </button>
          <button type="button" onClick={() => fileRef.current?.click()}>파일에서 가져오기</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
        </div>
        {msg && (
          <p className="tk-msg" role="status">
            {msg}
          </p>
        )}
      </section>

      <p className="disclaimer">교육 목적의 기록 도구예요. 투자 자문이 아니며 특정 상품을 권하지 않아요.</p>
    </div>
  )
}
```

## src/screens/Words.jsx
<a id="src-screens-words-jsx"></a>

```jsx
import { useState } from 'react'
import TopBar from '../components/TopBar'
import { GLOSSARY } from '../data/glossary'

// 띄어쓰기·대소문자 무시하고 찾기
const norm = (s) => s.toLowerCase().replace(/\s|·/g, '')

export default function Words({ onBack, onDividend }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')

  const q = norm(query)
  const groups = GLOSSARY.map((g) => ({
    ...g,
    terms: g.terms.filter((t) => {
      if (!q) return true
      return norm(`${t.term}${t.en ?? ''}${t.desc}`).includes(q)
    }),
  })).filter((g) => (q ? true : group === 'all' || g.key === group))
  const shown = groups.filter((g) => g.terms.length > 0)
  const count = shown.reduce((n, g) => n + g.terms.length, 0)

  return (
    <div className="screen">
      <TopBar onBack={onBack} />

      <h1 className="learn-title">투자 용어 사전</h1>
      <p className="learn-lead">뉴스나 상품 설명에서 막히는 단어를 쉬운 말로 풀었어요.</p>

      <label className="search">
        <span className="sr-only">용어 찾기</span>
        <input
          type="search"
          placeholder="찾는 용어 입력 (예: 코스피, 커버드콜)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      {!q && (
        <div className="chips" role="group" aria-label="묶음 고르기">
          <button
            type="button"
            className="chip"
            aria-pressed={group === 'all'}
            onClick={() => setGroup('all')}
          >
            전체
          </button>
          {GLOSSARY.map((g) => (
            <button
              key={g.key}
              type="button"
              className="chip"
              aria-pressed={group === g.key}
              onClick={() => setGroup(g.key)}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}

      {q && (
        <p className="search-count" aria-live="polite">
          {count > 0 ? `${count}개 찾았어요` : '찾는 용어가 없어요. 다른 말로 찾아보세요.'}
        </p>
      )}

      {shown.map((g) => (
        <section key={g.key} className="word-group" aria-labelledby={`g-${g.key}`}>
          <h2 id={`g-${g.key}`}>
            {g.name}
            <span>{g.hint}</span>
          </h2>
          <dl className="words">
            {g.terms.map((t) => (
              <div key={t.term} className={t.term === '커버드콜' ? 'word is-highlight' : 'word'}>
                <dt>
                  {t.term}
                  {t.en && <span className="word-en">{t.en}</span>}
                </dt>
                <dd>
                  {t.desc}
                  {t.more === 'dividend' && (
                    <button type="button" className="inline-link word-more" onClick={onDividend}>
                      배당만으로 살 수 있을까?
                    </button>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <p className="disclaimer">
        용어 설명은 이해를 돕기 위해 단순화했어요. 세율과 기준 금액은 2026년 기준이며 바뀔 수
        있어요.
      </p>
    </div>
  )
}
```

## src/theme-mono.css
<a id="src-theme-mono-css"></a>

```css
/* ================================================================
   투자 나침반 디자인 v3 "모노" (레퍼런스: Moto Finance, Awwwards SOTD 2026.9.24)
   Dembrandt로 moto-card.com에서 뽑은 토큰을 우리 서비스에 맞게 옮겼다.

   가져온 것
   - 두 색 체계: 거의 검정 #080808 + 밝은 회색 #E1E5E5, 회색 단계
   - 한 가지 굵기 원칙 (굵기를 낮춰 차분하게)
   - 알약 모양 버튼, 카드 모서리 20px, 8px 간격
   - 강조색을 거의 쓰지 않기

   바꾼 것
   - 보조 글자색: 원본(#666F76)은 대비 4:1로 기준 미달이라 같은 계열에서 진하게
     (밝은 화면 #4F575D 5.8:1, 어두운 화면 #9AA1A6 5.8:1)
   - 글꼴: Neue Montreal은 상업 글꼴이라 Pretendard 유지, 굵기만 600으로
   - 노랑(핵심 숫자)과 초록·빨강(오름·내림)은 의미가 있어서 남김
   - 3D, 큰 사진, 고급 회원제 말투는 가져오지 않음

   html에 data-design="mono"가 있을 때만 적용된다 (홈 화면 맨 아래에서 전환)
   ================================================================ */

/* ---------- 색: 밝은 화면 ---------- */
:root[data-design='mono'] {
  --paper: #e1e5e5;
  --surface: #f2f4f4;
  --ink: #080808;
  --muted: #4f575d;
  --text-2: #2b3135;
  --line: #c0c4c6;
  --tint: rgba(8, 8, 8, 0.06);
  --accent-text: #080808;
  --stage: #080808; /* 결과 판 */
  --on-stage: #e1e5e5;
  --night: #080808;
  --sky: #c0c4c6;
  --cobalt: #080808; /* 파란 바탕 자리를 검정으로 */
  --why-bg: #f2f4f4;
  --glass: rgba(225, 229, 229, 0.88);
  --glass-strong: #f2f4f4;
  --grad-brand: #080808;
  --grad-text: linear-gradient(90deg, #080808, #080808);
  --shadow-sm: none;
  --shadow-md: 0 6px 18px rgba(8, 8, 8, 0.08);
  --shadow-glow: none;
  --radius-card: 20px;
}

/* ---------- 색: 어두운 화면 (Moto 원래 모습) ---------- */
@media (prefers-color-scheme: dark) {
  :root[data-design='mono']:not([data-theme='light']) {
    --paper: #080808;
    --surface: #20272c;
    --ink: #e1e5e5;
    --muted: #9aa1a6;
    --text-2: #c0c4c6;
    --line: #212528;
    --tint: rgba(225, 229, 229, 0.08);
    --accent-text: #e1e5e5;
    --stage: #20272c;
    --on-stage: #e1e5e5;
    --night: #20272c;
    --sky: #9aa1a6;
    --cobalt: #e1e5e5;
    --why-bg: #20272c;
    --glass: rgba(8, 8, 8, 0.85);
    --glass-strong: #20272c;
    --grad-brand: #e1e5e5;
    --grad-text: linear-gradient(90deg, #e1e5e5, #e1e5e5);
    --shadow-md: 0 6px 18px rgba(0, 0, 0, 0.4);
  }
}

/* ---------- 바탕: 오로라와 그라디언트 끄기 ---------- */
:root[data-design='mono'] body {
  background: var(--paper);
  letter-spacing: -0.015em;
}

:root[data-design='mono'] body::before {
  display: none;
}

/* ---------- 글자: 굵기를 낮춰 차분하게 ---------- */
:root[data-design='mono'] :is(h1, h2, h3, strong, b),
:root[data-design='mono'] [class*='title'],
:root[data-design='mono'] [class*='name'],
:root[data-design='mono'] [class*='big'],
:root[data-design='mono'] [class*='amount'],
:root[data-design='mono'] [class*='value'],
:root[data-design='mono'] [class*='label'],
:root[data-design='mono'] [class*='num'],
:root[data-design='mono'] [class*='final'],
:root[data-design='mono'] [class*='headline'],
:root[data-design='mono'] [class*='kicker'] {
  font-weight: 600;
}

:root[data-design='mono'] :is(.sim-title, .learn-title, .pc-name, .goal-big, .pc-out-big, .sim-final, .type-name) {
  line-height: 1.08;
  letter-spacing: -0.045em;
}

/* ---------- 상단 바: 유리 대신 단색 + 가는 선 ---------- */
:root[data-design='mono'] .topbar {
  background: var(--glass);
  border-bottom: 1px solid var(--line);
}

:root[data-design='mono'] .topbar .brand {
  background: none;
  -webkit-text-fill-color: currentColor;
  color: var(--ink);
}

:root[data-design='mono'] .topbar .back,
:root[data-design='mono'] .topbar .home-btn {
  border-radius: 999px;
  border-color: var(--line);
  color: var(--ink);
}

/* ---------- 버튼: 알약 모양 단색 ---------- */
:root[data-design='mono'] .btn-primary,
:root[data-design='mono'] .btn-primary:hover {
  border-radius: 999px;
  background: var(--ink);
  background-size: auto;
  color: var(--paper);
  box-shadow: none;
}

:root[data-design='mono'] .btn-primary:hover {
  opacity: 0.88;
  transform: none;
}

:root[data-design='mono'] .btn-primary .btn-sub {
  color: var(--paper);
  opacity: 0.7;
}

:root[data-design='mono'] .btn-secondary {
  border-radius: 999px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
}

:root[data-design='mono'] .chip {
  border-radius: 999px;
}

:root[data-design='mono'] .chip[aria-pressed='true'] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

/* 선택형 버튼들: 선택되면 검정 테두리 */
:root[data-design='mono'] :is(.option, .plan-opt, .sim-pct-btn, .goal-row, .sim-amount-btn)[aria-pressed='true'],
:root[data-design='mono'] .goal-row.is-selected {
  border-color: var(--ink);
  background: var(--tint);
}

:root[data-design='mono'] :is(.option, .plan-opt, .sim-pct-btn, .goal-row, .sim-choice, .sim-amount-btn, .quick-tile, .card, .summary-tile) {
  border-color: var(--line);
  box-shadow: none;
}

/* ---------- 결과 판: 파랑 대신 검정 ---------- */
:root[data-design='mono'] :is(.type-stage, .stage, .goal-detail, .plan-result, .plan-card, .sim-cta, .feature-link) {
  background: var(--stage);
  color: var(--on-stage);
  box-shadow: none;
}

:root[data-design='mono'] .plan-card::after {
  display: none;
}

:root[data-design='mono'] .sim-cta {
  border-left-color: var(--sun);
}

:root[data-design='mono'] .feature-link:hover {
  background: var(--stage);
  opacity: 0.92;
}

/* 결과 판 안의 흐린 글자들이 판 색에 맞게 보이도록 */
:root[data-design='mono'] :is(.goal-detail-kicker, .pc-title, .pc-out-label, .plan-outcome-label) {
  color: var(--on-stage);
  opacity: 0.7;
}

/* ---------- 요약 타일·접이식 설명 ---------- */
:root[data-design='mono'] .summary-tile,
:root[data-design='mono'] .summary-tile:hover:not(:disabled) {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
}

:root[data-design='mono'] .summary-tile::before {
  background: var(--ink);
  animation: none;
  height: 2px;
}

:root[data-design='mono'] .summary-label {
  color: var(--muted);
}

:root[data-design='mono'] .why summary::before {
  background: var(--ink);
  color: var(--paper);
}

/* ---------- 작은 강조 요소 ---------- */
:root[data-design='mono'] :is(.progress span, .after-num, .reason-num, .meter i.on, .sim-ticks i.on, .bullets li::before) {
  background: var(--ink);
  color: var(--paper);
  animation: none;
}

:root[data-design='mono'] .switch[aria-checked='true'] .switch-track {
  background: var(--ink);
}

:root[data-design='mono'] .switch[aria-checked='true'] .switch-thumb {
  background: var(--paper);
}

:root[data-design='mono'] .quick-icon,
:root[data-design='mono'] .quick-tile.is-wide .quick-icon,
:root[data-design='mono'] .quick-tile.is-wide + .quick-tile.is-wide .quick-icon {
  background: var(--ink);
  color: var(--paper);
}

:root[data-design='mono'] .quick-tile.is-saved .quick-sub {
  color: var(--ink);
}

/* 홈 나침반: 파란 원은 브랜드라 남기되, 모노에서는 검정 원으로 */
:root[data-design='mono'] .dial circle:first-of-type {
  fill: var(--ink);
}

/* ---------- 디자인 전환 버튼 ---------- */
.design-switch {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin: 18px 0 0;
  font-size: 12px;
  color: var(--muted);
}

.design-switch button {
  padding: 5px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  color: var(--muted);
  cursor: pointer;
}

.design-switch button[aria-pressed='true'] {
  border-color: var(--ink);
  color: var(--ink);
}
```

## src/theme-night.css
<a id="src-theme-night-css"></a>

```css
/* ================================================================
   투자 나침반 디자인 v4 "밤하늘" (기본)
   레퍼런스: Wealthfront 소개 화면(Mobbin), Phantom 목록 화면(Mobbin)
   짙은 남보라 그라디언트 = 밤하늘, 그 위의 나침반으로 길을 찾는다는 이야기

   - 색은 한 계열(남보라) + 흰 글자. 노랑은 핵심 숫자, 초록·빨강은 들어옴·오름·내림에만
   - 카드는 반투명 + 옅은 흰 테두리, 버튼은 흰색 알약 / 반투명 알약
   - 제목은 굵은 고딕 + 명조 (App.css의 .t-strong / .t-serif)
   - 어두운 화면 전용이라 기기의 밝은·어두운 설정과 상관없이 같은 모습
   ================================================================ */

:root[data-design='night'] {
  color-scheme: dark;
  --paper: rgba(255, 255, 255, 0.05);
  --surface: rgba(255, 255, 255, 0.08);
  --surface-2: rgba(255, 255, 255, 0.14);
  --ink: #ffffff;
  --muted: rgba(255, 255, 255, 0.68);
  --text-2: rgba(255, 255, 255, 0.84);
  --line: rgba(255, 255, 255, 0.14);
  --tint: rgba(255, 255, 255, 0.1);
  --accent-text: #ffffff;
  --cobalt: rgba(255, 255, 255, 0.16);
  --sky: #c9c3ff;
  --sun: #ffd84d;
  --night: rgba(255, 255, 255, 0.08);
  --up: #63e6a8;
  --down: #ff8a7a;
  --warn: #ff9c7a;
  --warn-bg: rgba(255, 138, 122, 0.14);
  --warn-text: #ffd2c8;
  --btn-bg: #ffffff;
  --btn-fg: #24175e;
  --tabbar-bg: rgba(28, 18, 72, 0.82);
  --why-bg: rgba(255, 255, 255, 0.06);
  --glass: rgba(30, 18, 78, 0.72);
  --glass-strong: rgba(255, 255, 255, 0.1);
  --grad-brand: #ffffff;
  --grad-text: linear-gradient(90deg, #ffffff, #ffffff);
  --shadow-sm: none;
  --shadow-md: none;
  --shadow-glow: none;
  --radius-card: 24px;
}

/* 밤하늘 바탕 */
:root[data-design='night'] body {
  color: #fff;
  background: linear-gradient(180deg, #1c0f47 0%, #2b1d78 52%, #4335b3 100%) fixed;
  background-color: #1c0f47;
}

:root[data-design='night'] body::before {
  display: none;
}

/* ---------- 상단 바 ---------- */
:root[data-design='night'] .topbar {
  background: rgba(28, 15, 71, 0.6);
  border-bottom: 1px solid var(--line);
}

:root[data-design='night'] .topbar .brand {
  background: none;
  -webkit-text-fill-color: currentColor;
  color: #fff;
}

:root[data-design='night'] .topbar .back,
:root[data-design='night'] .topbar .home-btn {
  border-radius: 999px;
  border-color: var(--line);
  background: var(--surface);
  color: #fff;
}

/* ---------- 버튼: 흰색 알약 / 반투명 알약 ---------- */
:root[data-design='night'] .btn-primary,
:root[data-design='night'] .btn-primary:hover {
  border-radius: 999px;
  background: #fff;
  background-size: auto;
  color: #24175e;
  box-shadow: none;
}

:root[data-design='night'] .btn-primary:hover {
  opacity: 0.92;
  transform: none;
}

:root[data-design='night'] .btn-primary .btn-sub {
  color: #24175e;
  opacity: 0.65;
}

:root[data-design='night'] .btn-secondary,
:root[data-design='night'] .btn-secondary:hover {
  border: 0;
  border-radius: 999px;
  background: var(--surface-2);
  color: #fff;
  box-shadow: none;
}

:root[data-design='night'] .btn-link,
:root[data-design='night'] .inline-link {
  color: #fff;
}

:root[data-design='night'] .chip {
  border-radius: 999px;
  border-color: var(--line);
  background: var(--surface);
  color: #fff;
}

:root[data-design='night'] .chip[aria-pressed='true'] {
  border-color: #fff;
  background: #fff;
  color: #24175e;
}

/* ---------- 결과 판과 카드: 반투명 유리 ---------- */
:root[data-design='night'] :is(.type-stage, .stage, .goal-detail, .plan-result, .plan-card, .sim-cta, .feature-link, .summary-tile, .card, .quick-tile, .option, .plan-opt, .sim-pct-btn, .goal-row, .sim-choice, .sim-amount, .sim-amount-btn, .review-item, .after-step, .account, .crash, .country, .listing-card, .broker, .word, .reasons li, .criteria > div, .gold-steps li, .plan-bucket, .switch, .fb-stars) {
  border-color: var(--line);
  background: var(--surface);
  color: #fff;
  box-shadow: none;
}

:root[data-design='night'] :is(.option, .plan-opt, .sim-pct-btn, .goal-row, .sim-amount-btn)[aria-pressed='true'],
:root[data-design='night'] .goal-row.is-selected {
  border-color: #fff;
  background: var(--surface-2);
}

:root[data-design='night'] .plan-card::after,
:root[data-design='night'] .summary-tile::after {
  display: none;
}

:root[data-design='night'] .summary-tile::before {
  background: var(--sun);
  animation: none;
  height: 2px;
}

:root[data-design='night'] .summary-tile:hover:not(:disabled) {
  background: var(--surface-2);
}

/* 판 안의 흐린 글자 */
:root[data-design='night'] :is(.goal-detail-kicker, .pc-title, .pc-out-label, .plan-outcome-label, .type-caption) {
  color: var(--sky);
}

/* ---------- 작은 강조 요소 ---------- */
:root[data-design='night'] :is(.progress span, .after-num, .reason-num, .meter i.on, .sim-ticks i.on, .bullets li::before) {
  background: #fff;
  color: #24175e;
  animation: none;
}

:root[data-design='night'] .progress {
  background: var(--surface-2);
}

:root[data-design='night'] .switch[aria-checked='true'] .switch-track {
  background: #fff;
}

:root[data-design='night'] .switch[aria-checked='true'] .switch-thumb {
  background: #24175e;
}

:root[data-design='night'] .why summary::before {
  background: #fff;
  color: #24175e;
}

:root[data-design='night'] :is(input[type='number'], input[type='search'], input[type='text'], textarea) {
  border-color: var(--line);
  background: var(--surface);
  color: #fff;
}

:root[data-design='night'] input::placeholder,
:root[data-design='night'] textarea::placeholder {
  color: var(--muted);
}

/* ---------- 그래프: 파란 선을 흰 선으로 ---------- */
:root[data-design='night'] .sim-chart .recharts-area-curve {
  stroke: #fff;
}

:root[data-design='night'] .sim-chart .recharts-area-area {
  fill: #fff;
  fill-opacity: 0.12;
}

:root[data-design='night'] .recharts-cartesian-axis-tick-value {
  fill: var(--muted);
}

/* ---------- 표 ---------- */
:root[data-design='night'] .table th,
:root[data-design='night'] .table td {
  border-color: var(--line);
  color: #fff;
}

:root[data-design='night'] .table thead th {
  background: var(--surface-2);
}

/* 경고 상자 */
:root[data-design='night'] :is(.warn, .caution-box, .plan-note, .gold-withdraw, .div-tax) {
  background: var(--warn-bg);
  color: var(--warn-text);
}

:root[data-design='night'] .plan-note-good {
  background: var(--surface-2);
  color: #fff;
}

/* 디자인 전환 버튼 */
:root[data-design='night'] .design-switch button[aria-pressed='true'] {
  border-color: #fff;
  color: #fff;
}

/* 계획 요약 카드의 번호 테두리 */
:root[data-design='night'] .pc-num {
  box-shadow: 0 0 0 4px rgba(28, 15, 71, 0.9);
}

/* 계산기 아래 고정 막대: 뒤 글자와 겹치지 않게 불투명하게 */
:root[data-design='night'] .dock {
  background: rgba(32, 20, 86, 0.97);
  border-color: var(--line);
  color: #fff;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

/* 노란 배지 위 글자는 진하게 */
:root[data-design='night'] .stage-badge {
  color: #24175e;
}

/* 드롭다운을 펼쳤을 때 목록: 윈도우 크롬은 바탕을 흰색으로 그려서 흰 글자가 안 보였다 */
:root[data-design='night'] select {
  color-scheme: dark;
}

:root[data-design='night'] select option,
:root[data-design='night'] select optgroup {
  background-color: #241660;
  color: #ffffff;
}
```

## src/theme.css
<a id="src-theme-css"></a>

```css
/* ================================================================
   투자 나침반 디자인 시스템 v2 (덧씌우기 레이어)
   컨셉: 라이트 핀테크 + 인디고 그라디언트 + 글래스 + 마이크로 모션

   기존 App.css·Calculator.css 위에 덮어씌우는 파일이다.
   이 파일의 import 한 줄(App.jsx)만 빼면 원래 디자인으로 돌아간다.

   원안에서 기존 화면에 맞게 바꾼 점
   - #root 폭 제한 제거: 계산기의 넓은 화면 2단 배치를 지키기 위해
   - 주 버튼은 세로 배치 유지: "제목 + 보조 문구" 두 줄 버튼이 있어서
   - 다크 모드 값 추가: 유리 상단바·카드·아코디언이 어두운 화면에서도 맞게
   - 아코디언 표시를 "?" 대신 "i"로: 질문이 아닌 "자세히 보기"에도 쓰여서
   - 상단바 노치 여백 중복 제거
   - 움직임 줄이기 설정은 App.css의 규칙을 그대로 따름
   ================================================================ */

:root {
  --brand: #3346f5;
  --brand-deep: #2230c8;
  --brand-glow: #6d7bff;
  --violet: #8b5cf6;
  --bg-soft: #f4f6fd;
  --line: rgba(51, 70, 245, 0.1);

  --grad-brand: linear-gradient(135deg, #3346f5 0%, #6d7bff 55%, #8b5cf6 100%);
  --grad-text: linear-gradient(90deg, #2230c8, #6d7bff);

  --radius-card: 20px;
  --radius-sm: 14px;
  --shadow-sm: 0 1px 2px rgba(21, 25, 46, 0.05), 0 4px 16px rgba(51, 70, 245, 0.06);
  --shadow-md: 0 4px 10px rgba(21, 25, 46, 0.06), 0 14px 34px rgba(51, 70, 245, 0.14);
  --shadow-glow: 0 8px 28px rgba(51, 70, 245, 0.35);

  --glass: rgba(255, 255, 255, 0.72);
  --glass-strong: rgba(255, 255, 255, 0.85);
  --why-bg: rgba(255, 255, 255, 0.7);

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --dur: 0.35s;
}

/* 다크 모드: 유리·테두리·그라디언트 글자를 어두운 배경에 맞게 */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    --line: rgba(159, 180, 255, 0.16);
    --glass: rgba(15, 18, 34, 0.72);
    --glass-strong: rgba(26, 30, 51, 0.9);
    --why-bg: rgba(26, 30, 51, 0.7);
    --grad-text: linear-gradient(90deg, #a3b0ff, #c4b5fd);
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3), 0 4px 16px rgba(0, 0, 0, 0.25);
    --shadow-md: 0 4px 10px rgba(0, 0, 0, 0.35), 0 14px 34px rgba(0, 0, 0, 0.3);
  }
}

:root[data-theme='dark'] {
  --line: rgba(159, 180, 255, 0.16);
  --glass: rgba(15, 18, 34, 0.72);
  --glass-strong: rgba(26, 30, 51, 0.9);
  --why-bg: rgba(26, 30, 51, 0.7);
  --grad-text: linear-gradient(90deg, #a3b0ff, #c4b5fd);
}

/* ---------- 베이스 ---------- */
body {
  line-height: 1.55;
  letter-spacing: -0.01em;
}

/* 배경: 은은하게 움직이는 그라디언트 오로라 */
body::before {
  content: '';
  position: fixed;
  inset: -20%;
  z-index: -1;
  background:
    radial-gradient(42% 36% at 18% 8%, rgba(51, 70, 245, 0.14), transparent 70%),
    radial-gradient(38% 32% at 85% 12%, rgba(139, 92, 246, 0.12), transparent 70%),
    radial-gradient(45% 40% at 55% 95%, rgba(16, 185, 129, 0.08), transparent 70%);
  animation: aurora 18s ease-in-out infinite alternate;
  pointer-events: none;
}

@keyframes aurora {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(2%, 3%, 0) scale(1.06); }
}

:focus-visible {
  outline: 3px solid rgba(51, 70, 245, 0.45);
  outline-offset: 2px;
}

/* ---------- 화면 진입 모션: 위에서부터 차례로 떠오름 ---------- */
@keyframes rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

.screen > * { animation: rise 0.55s var(--ease-out) backwards; }
.screen > *:nth-child(1) { animation-delay: 0s; }
.screen > *:nth-child(2) { animation-delay: 0.06s; }
.screen > *:nth-child(3) { animation-delay: 0.12s; }
.screen > *:nth-child(4) { animation-delay: 0.18s; }
.screen > *:nth-child(5) { animation-delay: 0.24s; }
.screen > *:nth-child(6) { animation-delay: 0.3s; }
.screen > *:nth-child(n + 7) { animation-delay: 0.36s; }

/* ---------- 상단 바: 유리 느낌, 스크롤해도 위에 붙어 있음 ---------- */
.topbar {
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 50;
  gap: 10px;
  margin: 0 -20px 22px;
  padding: 12px 20px;
  background: var(--glass);
  -webkit-backdrop-filter: blur(16px) saturate(1.6);
  backdrop-filter: blur(16px) saturate(1.6);
  border-bottom: 1px solid var(--line);
}

@media (min-width: 880px) {
  .page .topbar {
    margin-left: -32px;
    margin-right: -32px;
    padding-left: 32px;
    padding-right: 32px;
  }
}

.topbar .brand {
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.topbar .back,
.topbar .home-btn {
  border: 1px solid var(--line);
  background: var(--glass-strong);
  color: var(--muted);
  border-radius: 12px;
  transition: transform 0.18s var(--ease-spring), box-shadow 0.18s ease, color 0.18s ease,
    border-color 0.18s ease;
}

.topbar .back {
  width: 38px;
  height: 38px;
  margin-left: -4px;
}

.topbar .home-btn {
  padding: 7px 12px;
  font-size: 13.5px;
}

.topbar .back:hover,
.topbar .home-btn:hover {
  color: var(--accent-text);
  border-color: rgba(51, 70, 245, 0.35);
  background: var(--glass-strong);
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}

.topbar .back:active,
.topbar .home-btn:active { transform: scale(0.92); }

/* ---------- 요약 타일 ---------- */
.summary { gap: 14px; }

.summary-tile {
  position: relative;
  overflow: hidden;
  padding: 18px 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--shadow-sm);
  transition: transform var(--dur) var(--ease-spring), box-shadow var(--dur) ease,
    border-color var(--dur) ease;
}

/* 윗변에 흐르는 그라디언트 선 */
.summary-tile::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--grad-brand);
  background-size: 200% 100%;
  animation: flow 4s linear infinite;
  opacity: 0.9;
}

@keyframes flow {
  from { background-position: 0% 0; }
  to { background-position: 200% 0; }
}

/* 마우스를 올리면 빛이 쓸고 지나감 */
.summary-tile::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -80%;
  width: 55%;
  background: linear-gradient(105deg, transparent, rgba(109, 123, 255, 0.14), transparent);
  transform: skewX(-18deg);
  transition: left 0.6s var(--ease-out);
  pointer-events: none;
}

.summary-tile:hover:not(:disabled) {
  background: var(--surface);
  transform: translateY(-4px);
  border-color: rgba(51, 70, 245, 0.3);
  box-shadow: var(--shadow-md);
}

.summary-tile:hover:not(:disabled)::after { left: 130%; }
.summary-tile:active:not(:disabled) { transform: translateY(-1px) scale(0.98); }
.summary-tile:disabled { opacity: 0.85; }

.summary-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-text);
  opacity: 1;
}

.summary-value {
  font-size: 22px;
  color: var(--ink);
}

.summary-hint,
.summary-tile.is-empty .summary-hint {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--muted);
}

.summary-tile:not(:disabled) .summary-hint::after {
  content: '→';
  transition: transform 0.25s var(--ease-spring);
}

.summary-tile:hover:not(:disabled) .summary-hint::after { transform: translateX(3px); }

/* 아직 안 한 진단: 그라디언트 점선 테두리 */
.summary-tile.is-empty {
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    var(--grad-brand) border-box;
  border: 1.5px dashed transparent;
  box-shadow: none;
}

.summary-tile.is-empty:hover:not(:disabled) {
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    var(--grad-brand) border-box;
}

.summary-tile.is-empty::before { animation-duration: 2.5s; }

.summary-tile.is-empty .summary-value {
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* ---------- 접이식 설명 (Why) ---------- */
.why {
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--why-bg);
  overflow: hidden;
  transition: box-shadow 0.25s ease, background 0.25s ease;
}

.why[open] {
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.why summary {
  justify-content: flex-start;
  gap: 8px;
  color: var(--muted);
  user-select: none;
  transition: color 0.2s ease;
}

.why summary:hover { color: var(--accent-text); }

/* "i" 배지 + 펼칠 때 튀듯이 도는 화살표 */
.why summary::before {
  content: 'i';
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 800;
  font-style: italic;
  color: #fff;
  background: var(--grad-brand);
}

.why summary::after {
  margin: 0 2px 0 auto;
  transition: transform 0.3s var(--ease-spring);
}

@keyframes whyOpen {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

.why-body { animation: whyOpen 0.3s var(--ease-out); }

/* 카드 안에 들어간 접이식 설명은 카드와 한 몸으로 (기존 배치 유지) */
.account .why,
.after-step .why,
.crash .why {
  border: 0;
  border-top: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

/* ---------- 주 버튼: 그라디언트 + 빛, 두 줄 배치는 유지 ---------- */
.btn-primary {
  border-radius: 16px;
  font-weight: 800;
  background: var(--grad-brand);
  background-size: 160% 100%;
  box-shadow: var(--shadow-glow);
  transition: background-position 0.4s ease, transform 0.2s var(--ease-spring),
    box-shadow 0.25s ease;
}

.btn-primary:hover {
  background: var(--grad-brand);
  background-size: 160% 100%;
  background-position: 100% 0;
  transform: translateY(-2px);
  box-shadow: 0 12px 34px rgba(51, 70, 245, 0.45);
}

.btn-primary:active { transform: scale(0.97); }

.btn-primary:disabled,
.btn-primary:disabled:hover {
  transform: none;
  box-shadow: none;
}

.btn-secondary {
  border: 1px solid var(--line);
  color: var(--accent-text);
  transition: transform 0.2s var(--ease-spring), border-color 0.2s, box-shadow 0.2s;
}

.btn-secondary:hover {
  border-color: rgba(51, 70, 245, 0.35);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

/* ---------- 공용 카드에 은은한 테두리와 그림자 ---------- */
.card,
.quick-tile,
.review-item {
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
}

/* 진단 선택지는 기존 두께(2px)를 유지해 눌렀을 때 흔들리지 않게 */
.option {
  border-color: var(--line);
  box-shadow: var(--shadow-sm);
}

.quick-tile {
  transition: transform 0.2s var(--ease-spring), box-shadow 0.2s ease, border-color 0.2s ease;
}

.quick-tile:hover {
  transform: translateY(-3px);
  border-color: rgba(51, 70, 245, 0.3);
  box-shadow: var(--shadow-md);
}

.option[aria-pressed='true'] { border-color: var(--brand); }

/* ---------- 진행 바: 흐르는 그라디언트 ---------- */
.progress { background: rgba(51, 70, 245, 0.1); }

.progress span {
  background: var(--grad-brand);
  background-size: 200% 100%;
  animation: flow 2.5s linear infinite;
  transition: width 0.5s var(--ease-out);
}

/* ---------- 모바일 ---------- */
@media (max-width: 400px) {
  .summary { grid-template-columns: 1fr; }
  .summary-value { font-size: 20px; }
}
```
