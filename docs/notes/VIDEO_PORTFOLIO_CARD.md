# 영상 요약 + "깨지지 않는 포트폴리오" 카드 코드

- 영상: [고금리 시대, 내 계좌 든든하게 지켜줄 '3가지' 자산 | 지식인초대석 EP.187 (박종훈 소장 1부)](https://www.youtube.com/watch?v=vjHv7EyRmlA&t=1944s), 채널 지식인사이드
- 요약 구간: 31:20 ~ 35:30 (챕터 "폭락장에서도 반드시 살아남는 자산배분의 원칙", 32:38)
- 적용 파일: `public/money.html`, 배우기(`#/learn`) 페이지

> 자동 생성 자막을 바탕으로 출연자 견해를 요약한 참고용 내용입니다. 특정 상품 매수 권유가 아니며, 투자 판단과 책임은 본인에게 있습니다.

---

## 1. 영상 요약

### 핵심 메시지: 깨지지 않는(안티프래질) 포트폴리오

- **수익률만 보면 몰빵이 나아 보인다.** 나스닥의 연평균 상승률은 약 13%, 금은 약 11%입니다. 30년 복리로 보면 2%포인트 차이는 아주 큽니다.
- **그래도 몰빵하면 안 되는 이유는 하락 시점이 서로 다르기 때문이다.** 금, S&P 500, 나스닥이 조정받는 시점은 1~2년씩 어긋납니다. 금이 먼저 빠지고 나스닥이 따라가기도 하고, 그 반대이기도 합니다.
- **그래서 비율을 정해 나눠 담는다.** 하락 시점이 다른 자산을 정해 둔 비율로 담아 두면 어떤 하락장에서도 한꺼번에 무너지지 않습니다.
- **8~10년 단위로 점검한다.** 미국 시장의 큰 흐름은 보통 8~10년 이어집니다(2008~2020년의 12년은 예외적으로 길었습니다). 포트폴리오도 그 단위로 조정합니다.
- **반짝 오르는 자산은 쫓지 않는다.** 최근 장기 국채로 돈이 잠깐 몰렸는데, 이는 빠르게 움직이는 AI 트레이딩 때문입니다. 개인이 보고 따라 사면 이미 늦습니다.

### 돈에 반응하는 세 가지 방법

| 방법 | 예시 | 개인에게는 |
|---|---|---|
| 빛의 속도로 판단하며 사고팔기 | 스탠리 드러켄밀러 | 따라 하기 사실상 불가능 |
| 대가의 보유 종목 따라 사기 | 13F 공시 보고 매수 | 공시가 매매 후 몇 달 뒤에 나와 이미 판 뒤일 수 있음 → 위험 |
| 포트폴리오 유지 + 거시 지표 보며 살짝 조정 | 워런 버핏 방식 | 개인이 할 수 있는 최대치 → 권장 |

---

## 2. 추가한 기능

배우기 페이지의 "분배는 지출이 아니에요 / 목적과 상품은 달라요" 카드 아래, "기존 투자·학습 도구" 카드 위에 영상 요약 카드를 넣었습니다.

- 핵심 원칙 3개를 번호 목록으로 정리
- "돈에 반응하는 세 가지 방법"을 비교 목록으로 정리 (어려움 / 주의 / 추천 태그)
- 영상 출처 링크(32:24부터 재생)와 참고용 안내 문구
- "내 투자 구성 점검하기" 버튼: 기존 포트폴리오 점검 도구(`data-route="check"`)로 연결

---

## 3. 코드

`money.html`에는 코드가 한 줄로 압축되어 들어가 있습니다. 아래는 읽기 쉽게 줄을 나눈 것으로, 내용은 같습니다.

### 3-1. CSS: `</style>` 바로 앞에 추가

```css
.lesson h3 { font-size: 16px; margin: 20px 0 10px; }

.lesson .steps { margin: 14px 0; padding-left: 22px; display: grid; gap: 10px; }
.lesson .steps strong,
.lesson .compare strong { display: block; }
.lesson .steps li::marker { color: var(--accent); font-weight: 700; }

.lesson .compare { display: grid; gap: 10px; }
.lesson .compare li {
  display: flex; gap: 12px; align-items: flex-start;
  padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px;
}
.lesson .compare small { color: var(--muted); }

.lesson .tag.ok { color: var(--green); border-color: #8ee1ba55; }
.lesson a { color: var(--accent); }
```

`--accent`, `--line`, `--muted`, `--green` 색상 변수와 `.card`, `.tag`, `.list`, `.note`, `.row.between` 클래스는 `money.html`에 원래 있던 것을 그대로 씁니다.

### 3-2. HTML: `learn()` 함수의 템플릿 문자열 안에 추가

위치는 `learn()` 안의 첫 `.grid` 블록이 끝나는 `</div>`와 `<section class="card" style="margin-top:16px"><h2>기존 투자·학습 도구</h2>` 사이입니다.

```html
<section class="card lesson" style="margin-top:16px">
  <div class="row between">
    <h2>깨지지 않는 포트폴리오</h2>
    <span class="tag">영상 요약</span>
  </div>

  <p>
    나스닥(연평균 약 13%)이 금(약 11%)보다 많이 올랐다면 한쪽에 몰빵하는 게 나아 보입니다.
    그런데 자산마다 떨어지는 시점이 1~2년씩 어긋납니다. 금이 먼저 조정받기도 하고,
    나스닥이 먼저 빠지기도 하죠. 그래서 정해 둔 비율로 나눠 담으면 어떤 하락장에서도
    한꺼번에 무너지지 않습니다.
  </p>

  <ol class="steps">
    <li><strong>비율을 정해 나눠 담기</strong>주식(S&amp;P 500·나스닥), 금 등 하락 시점이 다른 자산을 섞어요.</li>
    <li><strong>8~10년 주기로 점검하기</strong>미국 시장의 큰 흐름은 보통 8~10년 이어지니, 그 단위로 구성을 조정해요.</li>
    <li><strong>반짝 오르는 곳 쫓지 않기</strong>요즘 단기 자금은 AI 트레이딩이 먼저 움직여요. 오른 걸 보고 따라 사면 이미 늦은 경우가 많아요.</li>
  </ol>

  <h3>돈에 반응하는 세 가지 방법</h3>
  <ul class="list compare">
    <li>
      <span class="tag">어려움</span>
      <span><strong>빛의 속도로 사고팔기</strong><small>드러켄밀러 같은 대가의 방식. 개인이 따라 하기는 사실상 불가능해요.</small></span>
    </li>
    <li>
      <span class="tag">주의</span>
      <span><strong>대가의 보유 종목 따라 사기</strong><small>13F 공시는 매매 후 몇 달 뒤에 나와요. 공시를 보고 샀을 땐 이미 팔고 난 뒤일 수 있어요.</small></span>
    </li>
    <li>
      <span class="tag ok">추천</span>
      <span><strong>포트폴리오 + 거시 지표 보며 살짝 조정</strong><small>주요 경제 지표를 확인하며 비율만 조금씩 바꾸는 방식. 워런 버핏에 가까운, 개인이 할 수 있는 최대치예요.</small></span>
    </li>
  </ul>

  <div class="note">
    출처: <a href="https://www.youtube.com/watch?v=vjHv7EyRmlA&amp;t=1944s" target="_blank" rel="noopener noreferrer">지식인사이드 · 지식인초대석 EP.187 박종훈 소장 (32:24~)</a>.
    출연자 견해를 요약한 참고용 내용이며 특정 상품 매수 권유가 아닙니다. 투자 판단과 책임은 본인에게 있어요.
  </div>

  <button data-act="legacy" data-route="check">내 투자 구성 점검하기</button>
</section>
```

버튼은 `money.html`에 원래 있던 클릭 처리기(`data-act="legacy"` → `legacy(routeName)`)를 그대로 써서 투자 구성 점검 화면을 엽니다. 따로 추가한 JavaScript는 없습니다.

### 3-3. 확인 방법

1. `public` 폴더를 로컬 서버로 엽니다. 예: `python -m http.server 8765`
2. 브라우저에서 `http://localhost:8765/money.html#/learn`을 엽니다.
3. 아래 하단 탭 "배우기"에 "깨지지 않는 포트폴리오" 카드가 보이면 적용된 것입니다.
