// 예적금 금리 자동 갱신 (GitHub Actions)
//
// 금융감독원 "금융상품 한눈에" 오픈 API에서 은행·저축은행의 적금·정기예금을 받아
// 상품 이름 없이 "시장 전체 통계"만 public/data/rates.json에 저장한다.
//   - 12개월 기준 기본금리 평균·중간값, 최고(우대 포함)금리 평균·상위 10%
//   - 정기예금 6개월 기준 같은 통계 (비상금 비교 화면의 "짧은 정기예금")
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

// 같은 상품의 그 기간(개월) 옵션 중 기본금리가 가장 높은 것 하나만 (상품 하나 = 표본 하나)
function statsTerm({ options }, term) {
  const byPrd = new Map()
  for (const o of options) {
    if (String(o.save_trm) !== String(term)) continue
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
const stats12 = (x) => statsTerm(x, 12)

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

const result = { updatedAt: new Date().toISOString(), source: '금융감독원 금융상품 한눈에 (오픈 API)', saving12: {}, deposit12: {}, deposit6: {}, conditions: [] }
let dcls = null
const savingBases = []
for (const [g, code] of Object.entries(GROUPS)) {
  const s = await loadAll('saving', code)
  const d = await loadAll('deposit', code)
  result.saving12[g] = stats12(s)
  result.deposit12[g] = stats12(d)
  result.deposit6[g] = statsTerm(d, 6)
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
const d6 = result.deposit6.bank
console.log(`      은행 정기예금 6개월 ${d6?.n ?? 0}개 · 기본 평균 ${d6?.base?.avg ?? '-'}%`)
