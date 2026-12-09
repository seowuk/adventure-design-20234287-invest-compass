---
name: 투자 나침반 · 저금통 장부
description: 매달 넣은 돈이 통장 정리처럼 쌓이는 밝은 장부 화면 (index.html. 예전 "야간 항해" 디자인은 index-night.html, DESIGN-night.md에 보관)
colors:
  passbook-mint: "#E6F0EA"
  ledger-card: "#F4F8F5"
  control-white: "#FFFFFF"
  press-mint: "#EDF4EF"
  ink-navy: "#1E2A4A"
  ink-navy-hover: "#2B3B66"
  muted-slate: "#55627A"
  ledger-hairline: "rgba(30,42,74,0.16)"
  field-edge: "rgba(30,42,74,0.28)"
  cover-text-soft: "#DCE7E0"
  stamp-red: "#C8372D"
  state-ok: "#1F7A4F"
  state-care: "#8A5A00"
  state-far: "#B23A2E"
  state-far-press: "#9A2F25"
  market-up: "#D2304F"
  market-down: "#2B62C4"
  asset-equity: "#2B62C4"
  asset-bond: "#3E8A84"
  asset-cash: "#A9B7C9"
  asset-gold: "#B88A3E"
  asset-etc: "#CBD5DF"
typography:
  display:
    fontFamily: "IBM Plex Sans KR, -apple-system, system-ui, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  figure-card:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title-large:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  title:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  ledger:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    fontFeature: "tnum"
  label:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
  stamp:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    lineHeight: 1.2
  numeric:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontFeature: "tnum"
rounded:
  bar: "3px"
  control: "10px"
  card: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button:
    backgroundColor: "{colors.control-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "44px"
  button-hover:
    backgroundColor: "{colors.press-mint}"
  button-primary:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.ledger-card}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-navy-hover}"
  button-small:
    backgroundColor: "{colors.control-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
    height: "44px"
  chip:
    backgroundColor: "{colors.control-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.ledger-card}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.control-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "48px"
  section:
    textColor: "{colors.ink-navy}"
    borderTop: "2px solid {colors.ink-navy}"
    rounded: "0"
    padding: "14px 0 4px"
  passbook-card:
    backgroundColor: "{colors.ledger-card}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "0 16px 16px"
  stat:
    rounded: "0"
    padding: "4px 12px 4px 0"
  passbook-band:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.ledger-card}"
    typography: "{typography.subtitle}"
    padding: "12px 16px"
  passbook-ledger:
    textColor: "{colors.ink-navy}"
    typography: "{typography.ledger}"
    width: "100%"
  record-stamp:
    textColor: "{colors.stamp-red}"
    typography: "{typography.stamp}"
    rounded: "{rounded.pill}"
    size: "58px"
  badge:
    textColor: "{colors.ink-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  segmented:
    rounded: "0"
    borderBottom: "1px solid {colors.ledger-hairline}"
    indicator: "2px {colors.ink-navy} underline"
    height: "44px"
  tabbar:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.cover-text-soft}"
    height: "64px"
---

# Design System: 투자 나침반 · 저금통 장부

> 이 문서는 **index.html**(저금통 장부)의 디자인 시스템이다. 예전 **index-night.html**(야간 항해)은 같은 폴더의 `DESIGN-night.md`가 다룬다. 두 화면은 기능과 문구, 숫자가 같고 겉모습만 다르다. 한쪽 문서의 규칙을 다른 쪽 파일에 옮겨 쓰지 않는다.

## Overview

**Creative North Star: "저금통 장부"**

이 화면의 주인공은 시세가 아니라 내가 매달 넣은 돈이다. 은행 통장을 정리하듯, 기록할 때마다 한 줄이 쌓이고 빨간 도장이 하나 찍힌다. 바탕은 통장 속지 같은 옅은 민트, 카드는 한 단계 밝은 장부 칸, 글자와 주 버튼과 하단 탭은 통장 표지의 잉크 남색이다. 증권 앱의 어두운 시세판을 일부러 피하고, 밝고 차분한 기록장으로 둔다.

화면은 한 장의 통장 속지다. 구역은 상자로 감싸지 않고 위에 그은 잉크 남색 2px 줄로 나눈다. 상자로 남는 실물은 살 목록 장부 카드 하나뿐이다. 꾸밈은 세 가지만 있다. 장부 카드 머리의 남색 표지 띠, 날짜와 금액이 쌓이는 장부 표, 그리고 기록할 때 한 번 찍히는 "넣음 MM.DD" 도장이다. 장부 표와 도장 자리는 기록하기 전에도 보인다(이번 달 "기록 전" 줄과 점선 빈 도장 칸). 나머지 버튼, 입력칸, 칩은 표준 모양 그대로 둔다. 밀도는 휴대폰 한 손 사용에 맞춘 한 열이다.

**Key Characteristics:**
- 민트 바탕 한 장 위에 인쇄된 구역 줄, 흰 조작 요소, 잉크 남색 글자
- 상자는 장부 카드 하나, 상자 안의 상자는 없다
- 도장 빨강은 기록 도장 하나에만
- 서체는 IBM Plex Sans KR 한 가족, 모든 금액은 표 숫자이고 목록에서는 오른쪽 숫자 열로
- 그림자 없음. 차트에 면 채움 없음(선만)
- 상태(맞음·주의·경고, 오름·내림)는 색과 함께 아이콘이나 글자로 말한다

## Colors

밝은 통장 속지 위에 잉크 남색 한 가지로 쓰는 팔레트다. 빨강 도장 하나가 유일한 강조이고, 상태색과 시세색은 밝은 바탕에서 읽히도록 짙게 눌렀다.

### Primary
- **잉크 남색** (ink-navy): 본문 글자, 주 버튼 바탕, 선택된 칩, 하단 탭(통장 표지), 살 목록 카드의 표지 띠, 장부 표의 머리 아래 두 줄선, 다이얼의 바늘과 지금 성향 이름. 주 버튼에 마우스를 올리면 **밝은 잉크**(ink-navy-hover). 토스트 바탕도 이 색이다.

### Secondary
- **도장 빨강** (stamp-red): 기록 도장의 이중 고리와 글자에만 쓴다.

### Neutral
- **통장 민트** (passbook-mint): 앱 바탕, 위쪽 찾기 줄의 바탕.
- **장부 칸** (ledger-card): 카드, 시트, 확인 창 바탕. 주 버튼과 표지 띠 위 글자색이기도 하다.
- **흰 조작판** (control-white): 일반 버튼, 칩, 입력칸, 찾기 칸, 숫자 칸, 세그먼트 바탕과 그 안의 선택 칸, 막대 그래프의 값 말풍선. 카드보다 한 단계 밝아서 "누르거나 적는 곳"이 드러난다.
- **누름 민트** (press-mint): 일반 버튼에 마우스를 올렸을 때, 목록 줄과 칩을 누르는 순간.
- **흐린 회청** (muted-slate): 보조 글자, 설명, 기준일, 장부 표 머리.
- **칸선** (ledger-hairline): 모든 카드 테두리, 목록 구분선, 장부 표의 줄 사이 선.
- **입력칸 테두리** (field-edge): 입력칸과 선택 상자의 조금 더 진한 테두리.
- **표지 위 흐린 글자** (cover-text-soft): 하단 탭의 글자, 표지 띠 위 배지. 꺼진 탭 글자는 민트 72%.

### Status
- **맞음 초록** (state-ok), **주의 갈색** (state-care), **경고 벽돌** (state-far): 기준과 비교한 판단에만. 경고 벽돌을 누르는 순간(지우기 확인 버튼)만 한 단계 어두운 state-far-press를 쓴다. 배지는 같은 색 50% 테두리, 배너는 같은 색 8~10% 바탕과 45~50% 테두리. 다른 초록·노랑·빨강을 새로 만들지 않는다.

### Data
- **오름 빨강** (market-up), **내림 파랑** (market-down): 시세와 연도별 수익률의 오르고 내림에만. 한국 증권 앱 관례를 따른다. 오름 빨강은 도장 빨강과 일부러 다른 색(더 분홍 쪽)으로 두어, 도장과 시세가 섞여 보이지 않게 한다.
- **자산 색**: 주식 (asset-equity), 채권 (asset-bond), 현금성 (asset-cash), 금 (asset-gold), 기타 (asset-etc). 구성 막대와 범례에만 쓴다. 주식 파랑은 정보 표시 막대에도 쓴다.

### Named Rules
**도장 하나 규칙 (The One Stamp Rule).** 도장 빨강은 기록 도장 밖에 나오지 않는다. 버튼, 배지, 경고, 강조 글자에 빌려 쓰지 않는다. 경고는 경고 벽돌, 오름은 오름 빨강을 쓴다. 기록을 마친 배너도 초록 상태색 대신 장부 칸 바탕과 칸선으로 두어, 그 자리의 확인 색은 도장 하나만 남긴다.

**색만으로 말하지 않기 규칙.** 맞음·주의·경고와 오름·내림은 반드시 아이콘이나 글자(배지 문구, 부호 ▲▼, 화면 낭독용 글자)를 함께 단다.

**시세와 상태를 섞지 않기 규칙.** 오름·내림 색은 시세 변동에만, 맞음·주의·경고 색은 기준과 비교한 판단에만 쓴다.

## Typography

**Body Font:** IBM Plex Sans KR (-apple-system, system-ui, Apple SD Gothic Neo, Noto Sans KR, sans-serif 대체), 400·500·600·700

**Character:** 한 가족으로 끝낸다. 통장의 인쇄 글자처럼 고르고 정확하며, 크기와 굵기만으로 위계를 만든다. 세리프 제목 서체는 이 화면에서 쓰지 않는다.

### Hierarchy
- **Display** (700, 26px, 1.25, -0.015em): 화면 제목, 성향 이름.
- **Figure Card** (700, 26px, 1.25, -0.01em): 카드 안의 단독 큰 숫자, 다이얼 아래 기준 숫자.
- **Title Large** (700, 20px): 숫자 칸의 값, "다음 할 일" 제목.
- **Title** (700, 16px): 구역 제목, 목록 줄의 이름.
- **Subtitle** (700, 15px, 1.4): 구역 제목, 표지 띠 위 "12월 살 목록"(금액은 같은 줄 오른쪽 끝 17px).
- **Body** (400, 15px, 1.6): 본문. 한 열 최대 560px.
- **Body Small** (400, 14px, 1.55): 보조 설명, 기준일, 출처.
- **Ledger** (400, 13.5px, 표 숫자): 장부 표. 맨 오른쪽 "모두 넣은 돈" 칸만 600.
- **Label** (600, 12.5px): 배지, 장부 표 머리, 숫자 칸 이름표, 탭 이름.
- **Stamp** (700, 11.5px, 1.2): 도장 안 "넣음"과 날짜 두 줄.

### Named Rules
**장부 숫자 규칙.** 금액과 비율은 모두 표 숫자(`tabular-nums`)로 쓰고, 표와 카드의 금액 칸은 오른쪽 정렬해 자릿수를 맞춘다.

**간격 벌리지 않기.** 작은 이름표에 글자 간격을 벌리지 않는다. 한글은 간격 0.

**가운뎃점으로 잇지 않기 규칙.** 제목과 메타 줄을 " · "로 이어 붙이지 않는다. 금액은 오른쪽 칸으로, 날짜는 옅은 글자로 떼고, 문장 안 나열은 쉼표로 쓴다. 명사 나열의 붙은 가운뎃점(예: 단기채·금리형)은 국어 표기라 그대로 둔다.

**목록 숫자 열 규칙.** 지수와 상품 목록은 비교할 숫자 하나(가장 나빴던 해, 보수)를 오른쪽 숫자 열에 두고, 설명은 그 아래 흐린 작은 글자로 단다. 회색 통계 알약과 줄마다 붙는 미니 차트는 쓰지 않는다. 맞음 표시는 테두리 없는 색 글자 하나.

## Layout

휴대폰 한 손 사용 기준의 한 열이다. 본문 최대 560px, 좌우 여백 16px, 하단 탭 64px에 기기 안전 영역을 더한다. 간격은 4·8·12·16·24px 단계, 구역 사이 28px(구역 제목 바로 아래 구역은 8px). 넓은 화면에서도 배치를 바꾸지 않고, 시트는 언제나 아래에서 올라온다.

정렬은 왼쪽 맞춤(다이얼 아래 안내문 포함), 금액 칸은 오른쪽 맞춤. 첫 화면은 위에서부터 찾기 줄, 줄인 다이얼(236px), 표지 띠를 단 살 목록 장부 카드 순서다. 다음 할 일이 살 목록일 때는 "다음 할 일" 줄을 따로 두지 않고 장부 카드가 그 역할을 한다. 시장 상세의 하락 통계와 "기준보다 깊어요" 문장은 "하락 기록 보기" 안에 접어, 홈이 경고로 끝나지 않게 한다.

## Elevation & Depth

평평한 장부다. 구역, 장부 카드, 시트 위 판, 버튼, 상태 배너, 하단 탭에는 그림자도 흐림도 없다. 깊이는 민트 바탕 → 장부 칸(장부 카드, 시트) → 흰 조작판으로 밝아지는 세 단계와 줄선으로만 나눈다. 종이가 겹친 듯한 어긋난 그림자도 쓰지 않는다. 그림자는 다른 내용 위로 떠오르는 두 가지에만 옅게 있다.

### Shadow Vocabulary
- **시트 그림자** (`box-shadow: 0 -8px 28px rgba(30,42,74,.18)`): 아래에서 올라오는 시트.
- **값 말풍선 그림자** (`box-shadow: 0 2px 8px rgba(30,42,74,.12)`): 막대 그래프 위에 뜨는 흰 값 말풍선.

### Named Rules
**평평한 장부 규칙.** 판은 그림자 없이 톤과 칸선으로 나눈다. 빗면(베벨), 젖빛 유리, 배경 흐림, 빛번짐은 쓰지 않는다. 목록 줄과 칩을 누를 때도 그림자 없이 누름 민트로만 답한다. 선택된 시장 카드는 흰 바탕에 잉크 1.5px 안쪽 테두리, 선택된 세그먼트 칸은 잉크 2px 밑줄로 표시한다.

## Shapes

모서리는 역할별이다. 그래프 막대 3px, 시장 카드 4px, 찾기 칸 6px, 버튼·입력칸·배너·장부 카드 10px, 시트 14px, 칩·배지 알약(999px). 구역과 숫자 칸, 세그먼트는 모서리 없이 줄로만 나눈다. 테두리는 1px 칸선이고, 한쪽 면에만 색 막대를 붙인 상자는 쓰지 않는다.

둥근 도형은 둘뿐이다. 다이얼의 0~100% 반원(잉크 바늘)과 기록 도장의 원(58px, -12도 기울임; 빈 도장 칸은 기울이지 않는다)이다.

## Components

### Buttons
표준 그대로, 조용하게.
- **Shape:** 10px 모서리, 최소 높이 44px(작은 버튼도 44px).
- **Primary:** 잉크 남색 바탕에 장부 칸 글자(700). 마우스를 올리면 밝은 잉크. 화면마다 한두 개.
- **Default:** 흰 조작판에 칸선 테두리. 마우스를 올리면 누름 민트, 누르면 1% 작아진다.
- **Link:** 밑줄(3px 띄움)과 600 굵기. 지우기 같은 위험한 링크는 경고 벽돌색.
- **Focus:** 잉크 남색 2px 윤곽선을 2px 띄워 그린다.

### Chips
- **Style:** 흰 알약, 칸선 테두리, 13.5px, 높이 44px.
- **State:** 선택되면 잉크 남색 바탕에 장부 칸 글자(700). 미끄러지는 표시(glide)도 같은 남색 채움이라, 흰 바탕에 잉크 테두리만 두르는 선택은 쓰지 않는다. `aria-pressed`로도 알린다. 누르는 순간은 누름 민트.

### Sections (구역)
- **Shape:** 상자 없음. 위에 잉크 남색 2px 줄, 모서리 0, 위 14px 아래 4px 안쪽 여백, 좌우 여백 없음.
- **Background:** 없음(바탕 민트가 그대로 보인다).
- **안쪽 나눔:** 숫자 칸 두 개는 1px 세로 칸선으로, 판정 문장과 자동 계산 안내는 1px 가로 칸선 위에 둔다. 흰 상자를 다시 넣지 않는다.
- **머리:** 제목(Subtitle)과 오른쪽 글자 링크.

### 장부 카드 (유일한 상자)
- **Corner Style:** 10px. **Background:** 장부 칸. **Border:** 진한 칸선(잉크 28%) 1px. **Shadow:** 없음.
- **Internal Padding:** 좌우·아래 16px, 위는 표지 띠가 채운다.

### Inputs / Fields
- **Style:** 흰 바탕, 입력칸 테두리, 10px, 높이 48px, 16px 글자. 이름표는 항상 칸 위. 커서와 글자 선택은 잉크 남색.
- **Focus:** 잉크 남색 2px 윤곽선.
- **Error:** 칸 바로 아래에 고치는 법을 적은 문장(`role="alert"`). 입력값은 지우지 않는다.

### Navigation
- **하단 탭 (통장 표지):** 잉크 남색 단색 띠, 흐림과 위쪽 선 없음. 꺼진 탭은 민트 72% 글자, 지금 탭은 흰 글자와 700. 홈·관심 지수·내 구성·점검 네 개.
- **세그먼트 (계획 비중 / 보유 금액):** 글자 탭 한 쌍. 아래 1px 칸선 위로 선택 칸 밑에 잉크 2px 밑줄이 붙고, 선택 글자는 잉크 남색 700, 꺼진 글자는 흐린 회청. 높이 44px. 버튼 의미(`aria-pressed`)는 표준 그대로.

### 살 목록 표지 띠 (Signature Component)
홈 장부 카드 머리를 카드 폭 끝까지 채우는 잉크 남색 띠(위아래 12px, 최소 높이 52px). 왼쪽에 "N월 살 목록", 오른쪽 끝에 그 달 금액(17px 700 표 숫자)을 떼어 둔다. 배지는 두지 않는다. 띠 아래는 장부 칸이고, 금액 칸은 오른쪽 정렬이다. 통장 표지를 카드에 옮긴 것이라 이 카드 하나에만 쓴다.

### 장부 표 (Signature Component)
기록이 통장 거래 내역처럼 쌓이는 표. 세 칸: 날짜(또는 달, 왼쪽), 넣은 돈, 모두 넣은 돈(오른쪽, 600). 머리는 Label(흐린 회청), 머리 아래에 잉크 남색 2px 줄, 줄 사이는 1px 칸선. 13.5px 표 숫자. 마지막 칸 "모두 넣은 돈"이 위로 갈수록 누적되어, 사용자는 지금까지 넣은 돈을 한 줄로 읽는다. 표 머리는 `scope="col"`.
- **기록 전:** 홈 장부 카드에도 표가 있다. 맨 위는 이번 달 줄("26.12 / 기록 전 / —". 세 번째 칸에 지난 합계를 넣으면 이번 달 합계로 읽혀서 비워 둔다, 달만 잉크, 나머지 흐린 회청 400), 그 아래 지난 두 달. 첫 달 사용자는 이번 달 줄 하나만 보인다.
- **기록 후:** 이번 달 줄이 실제 금액으로 바뀌고, 지난 기록 두 줄이 아래에 남는다.

### 기록 도장 (Signature Component)
"넣었어요"를 기록하면 기록 배너 오른쪽에 원형 도장이 찍힌다. 58px 원, 도장 빨강 2px 테두리 안에 장부 칸 3px 틈과 다시 도장 빨강 1px 고리(이중 고리), -12도 기울임, 안에 "넣음"과 "MM.DD" 두 줄(Stamp). 그림으로 읽히도록 `role="img"`와 "넣음 M월 D일" 이름을 단다. 기록하는 그 순간에만 한 번 찍히는 움직임(0.42초, 1.6배에서 내려와 0.94로 살짝 눌렸다가 제자리, 감속 곡선 `cubic-bezier(.2,.9,.25,1)`)이 있고, 다시 그릴 때는 움직이지 않는다. 동작 줄이기 설정이면 처음부터 찍힌 모양으로 서 있다.
- **빈 도장 칸:** 기록 전 장부 카드에는 같은 자리에 58px 점선 원(잉크 38%, 1.5px 점선, 기울이지 않음)과 "N월 / 기록 전" 흐린 글자가 있다. 도장이 찍힐 자리를 먼저 보여 주고, 빨강은 쓰지 않는다. 이름은 "N월은 아직 기록하지 않았어요".

### 살 목록 시트
결정할 것만 펼쳐 둔다. 금액 입력, 지수별 주 수 목록, "이번 달 살 수 있는 금액", 남기는 돈 한 줄, 아래 고정 기록 버튼. 접기는 세 개뿐이다.
- **왜 이렇게 나눴나요?:** 남기는 이유, 1주씩 사려면 필요한 금액, 계산 방식, 건너뛰는 지수, 안 넣은 지수 0원 계산 버튼. 0원 계산이 필요한 달에는 펼친 채로 연다.
- **남은 돈과 비상금:** 남긴 돈 다음 달에 더하기, 비상금도 넣었음 체크. 금액을 고쳐 목록이 다시 그려져도 체크와 펼침 상태는 그대로 둔다.
- **월급 비율, 상품 고르는 기준, 용어:** 월급 입력과 설명 두 덩어리를 소제목으로 나눠 한 접기에 둔다.
- **최근 기록 표는 기록한 뒤 화면에만** 둔다. 기록 전에는 홈 장부 카드가 같은 표를 보여 준다.

### 성향 다이얼
진단 결과와 홈의 반원 다이얼. 바늘과 지금 성향 이름, 기준 ±10%p 띠(32%)는 잉크 남색이다. 눈금과 호는 남색 28~62%. 야간 항해의 황동 자리를 잉크가 맡는다.

## Do's and Don'ts

### Do:
- **Do** 새 화면도 통장 민트 바탕 한 장, 잉크 2px 구역 줄, 흰 조작 요소로 시작한다. 상자는 장부 카드 하나만.
- **Do** 금액은 표 숫자로 쓰고 오른쪽 정렬하며, 수치마다 출처와 기준일을 흐린 작은 글자로 붙인다.
- **Do** 기록 결과는 장부 표 한 줄과 도장 하나로 보여 준다. 도장 움직임은 기록하는 순간 한 번만, 동작 줄이기면 정지 상태로.
- **Do** 상태 색에는 항상 아이콘이나 글자를 함께 단다.
- **Do** 버튼, 입력칸, 칩은 표준 모양 그대로 둔다. 세그먼트는 밑줄 탭으로.
- **Do** 목록의 비교 숫자는 오른쪽 숫자 열로 세운다.

### Don't:
- **Don't** 도장 빨강을 도장 밖(버튼, 배지, 경고, 강조 글자, 시세)에 쓰지 않는다.
- **Don't** 빗면(베벨), 젖빛 유리, 배경 흐림, 빛번짐을 쓰지 않는다.
- **Don't** 줄 친 공책 종이, 종이 질감, 구멍 뚫린 여백 같은 통장 흉내를 바탕이나 조작 요소에 입히지 않는다. 장부다움은 표지 띠, 장부 표, 도장 셋에서만 나온다.
- **Don't** 서체를 더하지 않는다. 세리프 제목 서체(Hahmlet)는 이 화면에서 뺐다.
- **Don't** 상자 한쪽 면에만 색 막대를 붙이지 않는다.
- **Don't** 새 화면 제목 위에 작은 이름표(아이브로)를 얹지 않는다. "다음 할 일"도 화면 낭독용 글자로만 둔다.
- **Don't** 상자 안에 흰 상자를 다시 넣지 않는다.
- **Don't** 제목과 메타 줄을 " · "로 잇지 않는다.
- **Don't** 차트 선 아래를 그라데이션이나 면으로 채우지 않는다.

## 변경 기록

| 날짜 | 내용 |
|---|---|
| 2026-12 | index-passbook.html "저금통 장부" 첫 빌드: 민트 바탕 + 잉크 남색 + 도장 빨강, IBM Plex Sans KR 한 가족, 표지 띠·장부 표·기록 도장 |
| 2026-12 | 마무리 검토(ship-with-fixes) 수정 반영: 기록 배너를 장부 칸으로(확인 색은 도장만), 상태 그림자·탭 흐림·그래프 빛 제거, 금액 칸 오른쪽 정렬, 장부 표 머리 2px 줄, 도장 이중 고리 |
| 2026-12-07 | 이 문서를 DESIGN-passbook.md로 새로 씀 (DESIGN.md는 index.html 전용으로 그대로) |
| 2026-12-07 | "AI 같다" 피드백 반영: 카드 상자를 구역 줄로, 안쪽 흰 상자 제거, 차트 면 채움 제거, 제목 가운뎃점 정리 |
| 2026-12-07 | 크리틱(27/40) 반영: 기록 전 장부 줄과 빈 도장 칸, 살 목록일 때 "다음 할 일" 생략, 다이얼 축소, 시장 하락 정보 접기, 시트 이유 접기, 목록 숫자 열, 밑줄 세그먼트, 장부 카드 겹침 그림자 제거·10px, 띠·탭 색 토큰화 |
| 2026-12-07 | 크리틱(28/40) 반영: 홈 장부 카드에 남은 돈이 갈 곳 문장("통장에 두었다가 다음 달에 더할 수 있어요"), 기록 전 줄 셋째 칸 비움, 버튼 "넣었으면 기록하기". 시트 접기 세 개로 정리, 최근 기록은 기록 뒤에만. 내 구성의 기본 구성 비교를 구성 카드 아래로 옮기고 "기본 구성" 정의 문장 추가. 고른 칩 남색 채움, 구성 막대 주식·채권·현금성·금 순서, 남은 가운뎃점 구분을 쉼표로, 선택색·캐럿 잉크, 탭바 표시 흰색, state-far-press 토큰 |
| 2026-12-09 | 크리틱(25/40) 기록 흐름 반영: 살 목록 줄을 홈과 시트 모두 "이름 / N주 / 원"으로. 홈 기록 버튼을 항목 바로 아래, 장부 표 위로. 시트는 "기록할 금액" 정확한 원 한 줄을 맨 위에, 지수별 1주 가격·몫·목표는 "왜 이렇게 나눴나요?" 안으로. 기록 버튼과 "주문은 증권사 앱에서" 문장은 스크롤 밖 시트 바닥(`.sheet-foot`)에 고정. 기록된 금액(버튼, 토스트, 장부 띠, 기록 문장)은 원 단위 그대로, 만원 반올림은 계획 금액에만 |
| 2026-12-09 | 비상금 오류: 매달 비상금이 한 달 저축보다 크면 비상금 목표 저장을 막고 입력칸 아래 오류 문장으로 알림. 이미 저장된 값은 홈 비상금 카드에 경고 문장과 "비상금 목표 고치기" 주 버튼, 남은 기간은 실제 저축액 기준. 투자금이 0원인 비상금 달에도 홈 장부 카드가 사라지지 않고 "비상금 달" 줄과 지난 기록을 보여 줌 |
| 2026-12-09 | 다듬기: 화면 문구의 "몫"을 "계획 금액"(살 목록), "매달 비상금"(비상금), "쪽"(성향 설명)으로. 성향 배너의 "조건부," 접두어를 없애고 한 문장으로("10% 이내로만 담을 수 있어요"). 목록 줄 170ms 클릭 지연과 칩 유리 타이머, 남은 `.glass` CSS 제거(누르면 바로 넘어감). 연도별 수익률 꺾은선의 면 채우기 제거, 제목과 기준 설명 줄 분리. 진단 시작 화면 "투자 나침반" 이름표 제거. 2×2 숫자 칸은 두 열 사이에만 칸선, 줄 간격 12px |
| 2026-12-09 | 장부 디자인을 본 화면으로: index-passbook.html → index.html, 야간 항해 index.html → index-night.html(보관). 이 문서를 DESIGN.md로, 야간 항해 문서는 DESIGN-night.md로. 저장 키(invest-compass:v7)가 같아 기록은 그대로 이어짐 |
