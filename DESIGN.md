---
name: 투자 나침반 · Cobalt
description: 점 격자 바탕, 키캡 버튼, 깎은 모서리 패널에 코발트 강조색 하나 (index.html. 직전 "저금통 장부" 디자인은 DESIGN-passbook.md, 그 전 "야간 항해"는 DESIGN-night.md에 보관)
colors:
  ground: "oklch(97.4% 0.006 252)"
  panel: "oklch(99.4% 0.003 250)"
  field: "oklch(100% 0 0)"
  ink: "oklch(21% 0.028 262)"
  ink-2: "oklch(36% 0.022 260)"
  muted: "oklch(47% 0.02 258)"
  hairline: "oklch(21% 0.028 262 / 0.13)"
  rule-2: "oklch(83% 0.012 252)"
  dot-grid: "oklch(81% 0.045 255)"
  cobalt: "oklch(52% 0.19 258)"
  cobalt-hover: "oklch(48% 0.2 260)"
  cobalt-edge: "oklch(39% 0.16 260)"
  cobalt-wash: "oklch(95% 0.028 256)"
  key-edge: "oklch(80% 0.016 254)"
  stamp-red: "oklch(53% 0.2 27)"
  state-ok: "oklch(48% 0.12 155)"
  state-care: "oklch(50% 0.11 68)"
  state-far: "oklch(51% 0.18 27)"
  market-up: "oklch(55% 0.2 20)"
  market-down: "oklch(50% 0.17 262)"
  asset-equity: "oklch(52% 0.19 258)"
  asset-bond: "oklch(70% 0.085 256)"
  asset-cash: "oklch(84% 0.035 255)"
  asset-gold: "oklch(78% 0.04 85)"
  asset-etc: "oklch(88% 0.01 252)"
typography:
  display:
    fontFamily: "Familjen Grotesk, IBM Plex Sans KR, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Familjen Grotesk, IBM Plex Sans KR, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  body:
    fontFamily: "IBM Plex Sans, IBM Plex Sans KR, -apple-system, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "IBM Plex Sans, IBM Plex Sans KR, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  figure:
    fontFamily: "IBM Plex Sans, IBM Plex Sans KR, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  dial-figure:
    fontFamily: "IBM Plex Sans, IBM Plex Sans KR, sans-serif"
    fontSize: "30px"
    fontWeight: 700
  label:
    fontFamily: "IBM Plex Sans, IBM Plex Sans KR, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
rounded:
  panel: "16px 4px 16px 4px (corner-shape: bevel round), 지원 안 하면 12px"
  control: "6px"
  badge: "4px"
  round: "999px (원형 아이콘 버튼, 점에만)"
---

# 투자 나침반 · Cobalt

## Overview
20·30대가 매달 넣을 돈을 성향에 맞게 나누고 기록하는 앱이에요. Cobalt는 계산기와 계기판의 말투를 빌려요. 바탕 위쪽에만 8×16 점 격자가 깔렸다가 사라지고, 내용은 깎은 모서리 패널에 담기며, 누르는 것은 키캡처럼 눌려 들어가요. 강조색은 코발트 하나예요.

## Colors
- **코발트는 하나의 뜻:** 지금 할 일(주 버튼), 선택된 것(칩, 탭), 링크, 주식 비중. 그 밖에 장식으로 쓰지 않아요.
- **따뜻한 색은 상태에만:** 초록(맞음), 황토(먼저 확인), 빨강(기준 밖)만 경고에 쓰고 바탕이나 장식에는 쓰지 않아요.
- **예외 하나, 기록 도장:** "넣음 MM.DD" 도장은 도장 빨강(stamp-red)이에요. 사용자가 직접 정한 예외로, 도장 말고는 쓰지 않아요.
- **시장 색은 한국 관례:** 오름 빨강, 내림 파랑. 내림 파랑은 코발트보다 약간 어둡고 보라 쪽이라 버튼과 섞이지 않아요.
- 바탕(97.4%)과 패널(99.4%)은 밝기 차이가 작아서 패널은 헤어라인 테두리로 구분해요.

## Typography
- 제목과 버튼, 탭 이름은 Familjen Grotesk 600(한글은 IBM Plex Sans KR로 이어짐), 본문은 IBM Plex Sans 400.
- 숫자는 `tabular-nums`. 별도 고정폭 글꼴은 쓰지 않아요.
- 문장형(sentence case)만, 대문자 라벨이나 자간 벌린 머리표는 쓰지 않아요.

## Layout
- 한 열, 최대 560px, 좌우 16px. 패널 사이 16px.
- 점 격자는 화면 맨 위 300px에만 있고 오른쪽 위에서 가장 진해요. 내용 뒤에 깔리지 않게 아래로 사라져요.

## Elevation & Depth
- 패널: 헤어라인 테두리 + 아주 옅은 1px 그림자. 떠 있는 카드처럼 보이지 않게 해요.
- 키캡: 아래 3px 단단한 테두리 그림자(`--shadow-key-accent`)로 두께를 만들고, 누르면 3px 내려가며 안쪽 그림자로 바뀌어요.
- 탭바: 바탕색 92% 반투명 + blur, 위 테두리 한 줄.

## Shapes
- 패널은 왼쪽 위·오른쪽 아래만 깎은 모서리(`corner-shape:bevel`). 지원하지 않는 브라우저는 12px 둥근 모서리.
- 컨트롤 6px, 배지 4px. 알약 모양은 쓰지 않아요. 원형은 아이콘 버튼과 점 표시에만.

## Components
### Buttons
- 주 버튼: 코발트 키캡, 글씨 Familjen 600, 누르면 3px 내려감.
- 보조 버튼: 패널색 면 + `rule-2` 테두리, 호버 시 코발트 워시.
- 링크 버튼: 코발트 글씨에 옅은 밑줄. 삭제 계열은 빨강.

### Chips / 분류 / 분할 컨트롤
- 6px 모서리. 선택된 칩은 코발트 면에 흰 글씨.

### 살 목록 표지 띠
- 남색 띠 대신 코발트 워시 위 점 격자, 잉크 글씨. 배지는 패널색 면.

### 다음 할 일
- 홈에서 키캡은 다음 할 일 하나에만 줘요. 비상금 목표가 없으면 "비상금 목표 정하기"가 키캡이고, 살 목록의 "넣었으면 기록하기"는 보조 버튼으로 내려가요.
- 주의·기준 밖 상태는 황토·빨강 선과 함께 "먼저 확인"·"기준 밖" 글자 배지로도 알려요.

### Navigation
- 하단 탭 4개(홈, 관심 지수, 내 구성, 점검). 현재 탭은 코발트 글씨와 위쪽 2px 코발트 막대.
- 찾기·상품 상세·비상금처럼 탭 밖 화면에서는 마지막으로 있던 탭이 켜진 채로 남아요(aria-current는 탭 화면에서만).
- 안내 말풍선은 연한 코발트 면에 코발트 테두리 한 줄(한쪽 선 없음). 코발트로 채운 면은 키캡과 선택된 칩뿐이에요.
- 판정 배지(성향에 맞음 등)는 글자를 잉크로 두고 초록 점 하나로만 상태를 알려요. 금 자산 색은 따뜻한 상태색과 겹치지 않게 옅은 모래색이에요.
- 홈 상단의 성향은 큰 다이얼 대신 한 줄 막대(기준 ±10%p 띠, 기준선, 내 비중 점)로 보여 주고, 큰 다이얼은 진단 결과 화면에만 둬요.

## Do's and Don'ts
### Do
- 지금 해야 할 일 하나에만 코발트 키캡을 써요.
- 상태는 글자와 아이콘으로도 말해요(색만으로 구분하지 않기).
### Don't
- 코발트 외의 강조색, 그라데이션 장식, 알약 모양을 쓰지 않아요.
- 점 격자를 화면 전체나 패널 안에 깔지 않아요.
- 빨강·초록·황토를 상태 외 용도로 쓰지 않아요.
