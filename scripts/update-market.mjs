// 코스피·미국 지수 데이터 자동 갱신 (GitHub Actions에서 실행)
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

// 미국 지수 3개 (S&P 500, 나스닥 100, 다우존스 30)와 원/달러 환율(DEXKOUS): 세인트루이스 연준 FRED의 공개 CSV. 키가 필요 없다.
// 받기에 실패한 지수는 기존 파일의 값을 그대로 둔다 (코스피 저장은 계속한다).
const FRED = { sp500: 'SP500', ndx: 'NASDAQ100', dji: 'DJIA', usdkrw: 'DEXKOUS' }
async function fred(id) {
  const start = new Date()
  start.setFullYear(start.getFullYear() - 3)
  start.setDate(start.getDate() - 45)
  const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${id}&cosd=${start.toISOString().slice(0, 10)}`
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const days = (await res.text()).trim().split(/\r?\n/).slice(1)
    .map((line) => line.split(','))
    .map(([date, v]) => ({ date, close: num(v) }))
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d.date) && Number.isFinite(d.close) && d.close > 0)
  if (days.length < 200) throw new Error(`일별 데이터가 너무 적어요 (${days.length}일)`)
  const byMonth = new Map()
  for (const d of days) byMonth.set(d.date.slice(0, 7), d.close)
  const last = days[days.length - 1]
  const prev = days[days.length - 2]
  const change = last.close - prev.close
  return {
    latest: { date: last.date, close: last.close, change: +change.toFixed(2), changePct: +((change / prev.close) * 100).toFixed(2) },
    monthly: [...byMonth.entries()].map(([month, close]) => ({ month, close })).slice(-37),
  }
}
async function loadUs() {
  let old = {}
  try {
    old = JSON.parse(await readFile(OUT, 'utf8')).us ?? {}
  } catch {}
  const us = { ...old }
  if (MOCK) return us
  for (const [key, id] of Object.entries(FRED)) {
    try {
      us[key] = await fred(id)
      console.log(`미국 ${key}: ${us[key].latest.date} ${us[key].latest.close}`)
    } catch (e) {
      console.log(`미국 ${key} 받기 실패 (기존 값 유지): ${e.message}`)
    }
  }
  return us
}

const rows = await loadAll()
const data = build(rows)
data.us = await loadUs()
data.usSource = 'FRED (세인트루이스 연준) · S&P Dow Jones Indices, Nasdaq · 환율 DEXKOUS'
await mkdir(new URL('../public/data/', import.meta.url), { recursive: true })
await writeFile(OUT, JSON.stringify(data, null, 2) + '\n')
console.log(`저장: ${data.kospi.latest.date} 코스피 ${data.kospi.latest.close} (${data.kospi.monthly.length}개월)`)
