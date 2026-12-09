---
name: 투자 나침반
description: 성향을 알고, 맞는 지수를 담고, 매달 넣을 돈을 나누는 20·30대 투자 초보용 웹앱 (v8.3, 야간 항해. index-night.html에 보관, 지금 본 화면은 index.html의 저금통 장부)
colors:
  deep-sounding-navy: "#0F1B24"
  chart-surface: "#172833"
  chart-surface-raised: "#1F3442"
  chart-surface-hover: "#26404F"
  chart-paper: "#E9EEE6"
  chart-paper-muted: "rgba(233,238,230,0.72)"
  pencil-hairline: "rgba(233,238,230,0.14)"
  control-fill: "rgba(255,255,255,0.07)"
  field-well: "rgba(0,0,0,0.25)"
  compass-brass: "#D9A441"
  fair-water-green: "#6FD3A8"
  caution-amber: "#F2C66D"
  reef-coral: "#FF8A7A"
  reef-coral-light: "#FF9A9A"
  reef-coral-ink: "#2A0D0D"
  equity-blue: "#8AB4FF"
  bond-lilac: "#CFA6FF"
  gold-sand: "#D8B48A"
  market-up-red: "#FF6B6B"
  market-down-blue: "#5AA0FF"
typography:
  display:
    fontFamily: "Hahmlet, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Hahmlet, serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.1
  figure-card:
    fontFamily: "Hahmlet, serif"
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
  label:
    fontFamily: "IBM Plex Sans KR, -apple-system, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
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
    backgroundColor: "{colors.control-fill}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.chart-paper}"
    textColor: "{colors.deep-sounding-navy}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "44px"
  button-small:
    backgroundColor: "{colors.control-fill}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
    height: "36px"
  chip:
    backgroundColor: "{colors.control-fill}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "36px"
  chip-selected:
    backgroundColor: "{colors.chart-paper}"
    textColor: "{colors.deep-sounding-navy}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.field-well}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "48px"
  card:
    backgroundColor: "{colors.chart-surface}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.card}"
    padding: "16px"
  stat:
    backgroundColor: "{colors.chart-surface-raised}"
    rounded: "{rounded.control}"
    padding: "12px"
  next-step:
    backgroundColor: "{colors.chart-surface-raised}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.card}"
    padding: "20px 16px"
  badge:
    textColor: "{colors.chart-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  segmented:
    backgroundColor: "{colors.chart-surface-raised}"
    rounded: "{rounded.pill}"
    padding: "4px"
  tabbar:
    backgroundColor: "rgba(15,27,36,0.94)"
    textColor: "{colors.chart-paper-muted}"
    height: "64px"
---

# Design System: 투자 나침반

## Overview

**Creative North Star: "해도 위의 연필선"**

투자 나침반은 밤에 펼친 해도(바다 지도)다. 바탕은 깊은 물을 칠한 짙은 남청이고, 그 위에 해도 종이색 글자와 가는 연필선(테두리, 눈금, 기준선)으로 길을 그린다. 화면의 주인공은 꾸밈이 아니라 정확한 숫자와 기준선이다. 내 성향의 주식 비중 기준, 내 구성과의 차이, 매달 넣을 금액이 숨김없이 적혀 있고, 사용자는 그 선을 따라 다음 할 일 하나를 한다.

빛나는 것은 나침반 바늘 하나뿐이다. 황동색 바늘이 홈과 진단 결과에서 성향 기준을 가리키고, 나머지 화면은 차분하고 정확하게 물러서 있다. 판은 그림자 없이 바탕보다 조금 밝은 톤과 얇은 테두리로만 구분한다. 밀도는 휴대폰 한 손 사용에 맞춰 한 열, 한 화면에 한 가지 일이다.

이 디자인은 예전 "v4 밤하늘"(보라 그라디언트, 반투명 유리 카드, 노란 햇살 강조)을 대체한다. 보라색 밤하늘, 유리 질감, 장식용 빛번짐은 다시 쓰지 않는다.

**Key Characteristics:**
- 짙은 남청 바탕 위 해도 종이색 글자, 그림자 없는 톤 차이로 나눈 판
- 황동은 나침반 다이얼에만. 주 버튼은 종이색
- 제목과 단독 숫자는 한글 세리프 Hahmlet, 나머지는 IBM Plex Sans KR
- 숫자는 표 숫자(tabular)로 줄을 맞추고, 출처와 기준일을 붙인다
- 상태(맞음·주의·경고, 오름·내림)는 색과 함께 아이콘이나 글자로 말한다

## Colors

밤바다의 짙은 남청과 종이색 잉크, 그리고 황동 바늘 하나로 이루어진 차분한 팔레트다. 초록·호박·산호색은 상태를 말할 때만 나온다.

### Primary
- **나침반 황동** (compass-brass): 나침반 다이얼의 바늘, 기준 ±10%p 띠, 지금 성향의 기준 이름표에만 쓴다. 버튼이나 링크, 배지에는 쓰지 않는다.

### Neutral
- **수심층 남청** (deep-sounding-navy): 앱 바탕. 아래 탭과 숫자 말풍선의 반투명 바탕도 이 색에서 나온다.
- **해도 판** (chart-surface): 카드, 시트, 드로어의 바탕.
- **떠오른 해도 판** (chart-surface-raised): 카드 안의 숫자 칸, "다음 할 일", 세그먼트 바탕처럼 한 단계 위의 판.
- **판 위에 손이 닿을 때** (chart-surface-hover): 떠오른 판 위의 큰 버튼("다음 할 일", 첫 안내 버튼)에 마우스를 올렸을 때.
- **해도 종이** (chart-paper): 본문 글자, 주 버튼 바탕, 선택된 칩, 토스트 바탕.
- **흐린 종이** (chart-paper-muted): 보조 글자, 설명, 기준일, 꺼진 탭.
- **연필선** (pencil-hairline): 모든 테두리, 목록 구분선, 다이얼의 기본 호.
- **조작 판 / 입력 우물** (control-fill, field-well): 일반 버튼과 칩의 아주 옅은 바탕, 입력칸의 오목한 바탕.

### Status
- **순한 물 초록** (fair-water-green): 맞음, 넣음 기록.
- **주의 호박** (caution-amber): 조건부·주의 배지와 배너. 황동과 다른 노랑이라 행동 버튼과 섞이지 않는다.
- **암초 산호** (reef-coral): 경고, 삭제 확인. 삭제 확인 버튼은 산호 바탕에 **산호 잉크**(reef-coral-ink) 글자, 마우스를 올리면 **옅은 산호**(reef-coral-light).
- 상태색의 옅은 바탕과 테두리는 같은 상태색을 투명하게 쓴다 (바탕 8~10%, 테두리 35~60%). 다른 초록·빨강·노랑을 새로 만들지 않는다.

### Data
- **오름 빨강** (market-up-red), **내림 파랑** (market-down-blue): 시세와 연도별 수익률의 오르고 내림에만 쓴다. 한국 증권 앱과 같은 관례(오르면 빨강, 내리면 파랑)라 사용자가 앱을 오가도 헷갈리지 않는다. 해도 판 위 대비 5.4:1 이상.
- **주식 파랑** (equity-blue): 구성 막대의 주식 몫, 정보 표시.
- **채권 라일락** (bond-lilac), **금 모래** (gold-sand): 구성 막대의 채권·금 몫. 현금성과 기타는 종이색의 옅은 단계로 표시한다.

### Named Rules
**바늘 하나 규칙 (The One Needle Rule).** 황동은 화면마다 나침반 다이얼 안에만 있다. 다른 요소를 강조하려고 황동을 꺼내지 않는다. 드물어야 바늘이 보인다.

**색만으로 말하지 않기 규칙.** 맞음·주의·경고와 오름·내림은 반드시 아이콘이나 글자(배지 문구, 부호, 화면 낭독용 글자)를 함께 단다. 초록과 산호만으로 뜻을 전하지 않는다.

**시세와 상태를 섞지 않기 규칙.** 오름·내림 색(빨강·파랑)은 시세 변동에만, 맞음·주의·경고 색(초록·호박·산호)은 기준과 비교한 판단에만 쓴다. 기준과 비교하는 숫자(예: "과거로 보면"의 가장 나빴던 해)는 부호가 아니라 그 판단의 색을 따른다.

## Typography

**Display Font:** Hahmlet (serif 대체)
**Body Font:** IBM Plex Sans KR (-apple-system, sans-serif 대체)

**Character:** 제목은 해도의 판각 글씨처럼 단단한 한글 세리프, 본문은 금융 숫자에 강한 Plex 계열 고딕이다. 세리프는 드물게, 고딕은 정확하게.

### Hierarchy
- **Display** (700, 26px, 1.25): 화면 제목. 성향 이름(신중형·균형형·적극형), "어디에 둘까" 같은 화면 제목.
- **Figure** (700, 30px, 1.1): 나침반 다이얼 아래 기준 숫자(예: 50%).
- **Figure Card** (700, 26px, 1.25): 카드 안의 단독 큰 숫자(가장 나빴던 해, 비상금 잔액, 다음 점검 달).
- **Title Large** (700, 20px): 카드 안 숫자 칸의 값, "다음 할 일" 제목, 점검 개수, 확인 창 제목.
- **Title** (700, 16px): 화면 안의 구역 제목.
- **Subtitle** (700, 15px): 카드 제목.
- **Body** (400, 15px, 1.6): 본문과 설명. 한 열 최대 560px 안에서 줄이 길어지지 않는다.
- **Body Small** (400, 14px, 줄 간격 1.55): 보조 설명, 기준일, 출처.
- **Label** (700, 12.5px): 배지, 탭 이름. 카드 머리는 이름표가 아니라 제목(Subtitle, 15px 700, 본문색)이에요.

### Named Rules
**연필선 숫자 규칙.** 금액과 비율은 Plex의 표 숫자(`tabular-nums`)로 써서 자릿수가 줄을 맞춘다. 세리프 Hahmlet은 제목과 혼자 서 있는 큰 숫자에만 쓴다.

**종이 위에 대문자 없음.** 작은 이름표에 글자 간격을 벌리지 않는다. 한글은 간격 0으로 둔다.

## Layout

휴대폰 한 손 사용을 기준으로 한 열 배치다. 본문 폭은 최대 560px, 좌우 여백 16px, 아래 탭 높이 64px에 기기 안전 영역을 더한다. 간격은 4·8·12·16·24px 단계를 쓰고, 묶음 안은 8~12px, 카드 사이는 12px, 구역 제목 위는 24px로 더 넓게 둔다.

정렬은 왼쪽 맞춤이다. 예외는 나침반 다이얼 하나로, 최대 290px로 가운데에 놓고 기준 숫자와 "내 구성" 표시는 다이얼 바로 아래 같은 폭(최대 380px)에 묶는다.

**휴대폰 한 열 규칙.** 넓은 화면에서도 배치를 바꾸지 않는다. 어떤 폭에서든 본문은 최대 560px 한 열로 가운데에 놓이고, 아래 탭과 고정 바도 같은 폭 안에 둔다. 담기 패널과 점검 전체 보기는 언제나 아래에서 올라오는 시트로 열린다. (2026-11-26 결정: 수업 시연도 휴대폰 화면 기준으로 한다.)

## Elevation & Depth

평평한 해도다. 쉬고 있는 판에는 그림자가 없고, 깊이는 바탕(수심층 남청) → 해도 판 → 떠오른 해도 판으로 밝아지는 톤 차이와 연필선 테두리로만 표현한다. 그림자는 다른 내용 위로 올라오는 것에만 있다.

### Shadow Vocabulary
- **시트 그림자** (`box-shadow: 0 -12px 40px rgba(3,10,14,.5)`): 아래에서 올라오는 시트·드로어.
- **토스트 그림자** (`box-shadow: 0 8px 30px rgba(0,0,0,.4)`): 화면 아래에 잠깐 뜨는 알림.

### Named Rules
**평평한 해도 규칙.** 판은 그림자 없이 톤으로만 나눈다. 반투명 유리 카드, 배경 흐림을 장식으로 쓰지 않는다. 아래 탭의 흐림(12px)은 내용이 그 밑으로 지나갈 때 글자를 읽히게 하려는 기능이다. 예외 하나: 지수 목록 줄과 칩(찾기 범주, 몇 달치, 금액 칩)을 누르는 순간에만 그 줄이 젖빛 유리판(종이색 6~15% 그라디언트, 흐림 12px, 위쪽 빛 한 줄, 부드러운 그림자)으로 떠올랐다가 0.17초 뒤 다음 화면으로 넘어간다. 쉬는 상태는 평평하고, 움직임 줄이기에서는 바로 넘어간다.

## Shapes

모서리는 역할에 따라 네 단계다. 가는 막대와 그래프 막대는 거의 직각(3px), 버튼과 입력칸·숫자 칸·배너는 10px, 카드와 시트는 14px, 칩·배지·세그먼트·진행 막대는 완전한 알약(999px). 같은 화면에서 큰 판일수록 모서리가 커진다. 테두리는 모두 1px 연필선이고, 한쪽 면에만 색 막대를 붙인 상자는 쓰지 않는다.

나침반 다이얼은 이 앱에서 유일한 곡선 도형이다. 0~100% 반원 호, 5%마다 짧은 눈금과 10%마다 긴 눈금, 바늘은 끝이 뾰족한 가는 삼각형이다.

## Components

### Buttons
차분하고 정확하게. 누를 수 있다는 것만 분명히 보이고 스스로 빛나지 않는다.
- **Shape:** 부드럽게 둥근 모서리 (10px), 최소 높이 44px.
- **Primary:** 해도 종이색 바탕에 남청 글자(700). 화면마다 한두 개만.
- **Default:** 아주 옅은 판(흰색 7%)에 연필선 테두리. 누르면 살짝 밝아지고(11%) 1% 작아진다.
- **Small / Ghost / Link:** 작은 버튼은 높이 36px. 고스트는 바탕 없이 테두리만. 링크는 밑줄(3px 띄움)과 600 굵기의 글자 버튼이며, 지우기 같은 위험한 링크는 산호색.
- **Focus:** 모든 조작 요소는 종이색 2px 윤곽선을 2px 띄워 그린다.
- **Disabled:** 45% 불투명도와 금지 커서.

### Chips
- **Style:** 알약 모양, 연필선 테두리, 13.5px 글자. 진단 개월 수, 지수 범주 필터.
- **State:** 선택되면 해도 종이색 바탕에 남청 글자(700). 선택 상태는 `aria-pressed`로도 알린다.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** 해도 판. 카드 안의 숫자 칸은 떠오른 해도 판(10px 모서리).
- **Shadow Strategy:** 없음 (Elevation & Depth 참고).
- **Border:** 연필선 1px.
- **Internal Padding:** 16px. 카드 머리는 제목(15px, 700, 본문색)과 오른쪽 배지나 글자 링크.
- **Banner:** 상태 배너는 10px 모서리에 그 상태 색의 옅은 바탕(8%)과 같은 색 테두리(45%).

### Inputs / Fields
- **Style:** 입력 우물(검정 25%) 바탕, 연필선 테두리, 10px 모서리, 높이 48px, 16px 글자(휴대폰 확대 방지). 이름표는 항상 칸 위에 보인다.
- **Focus:** 종이색 2px 윤곽선.
- **Error:** 칸 바로 아래에 무엇이 틀렸고 어떻게 고치는지 적은 문장(`role="alert"`). 입력한 값은 지우지 않는다.

### Navigation
- **아래 탭:** 홈·관심 지수·내 구성·점검 네 개. 찾기는 홈 맨 위의 한 줄 찾기 칸에 있다. 점검 탭에는 주의·경고 개수 배지. 남청 94% 바탕에 12px 흐림, 위쪽 연필선. 꺼진 탭은 흐린 종이색, 지금 탭은 종이색과 700 굵기, 위에 짧은 표시줄.
- **위쪽:** 자세한 화면은 둥근 뒤로 버튼과 흐린 화면 이름. 주소(`#/화면`)가 바뀌어 뒤로 가기와 새로고침이 그대로 동작한다.
- **세그먼트:** 홈의 묶음(내 구성·점검·코스피)과 상품 상장 시장 선택. 떠오른 판 위 알약. 고른 칸 뒤에는 납작한 젖빛 유리판(종이색 26→20%, 흐림 10px, 또렷한 테두리, 아주 옅은 그림자)이 깔려 있고, 다른 칸을 누르면 그 유리판이 0.28초 동안 미끄러져 옮겨 간다. 고른 칸 글자는 종이색 굵게. 찾기 자산군 칩, 한 달 금액 칩, 비상금 몇 달치 칩도 같은 유리판이 칩 폭에 맞춰 옮겨 다닌다(선택 표시는 이 한 가지). 금액 칩은 둘째 줄에 실제 투자금("투자 20만원", 0원이면 주의색 "모두 비상금")을 적는다.

### 다음 할 일 (Signature Component)
홈 맨 위의 큰 버튼 하나. 떠오른 해도 판에 종이색 45% 테두리, 회색 이름표 "다음 할 일", 굵은 할 일 제목, 흐린 설명, 오른쪽 화살표. 상태가 주의·경고면 테두리 색이 바뀐다. 한 번에 할 일 하나만 보여준다.

### 나침반 다이얼 (Signature Component)
홈과 진단 결과의 제목 바로 아래. 0~100% 반원 위에 황동 바늘이 성향의 주식 비중 기준을, 종이색 빈 원이 지금 내 구성의 주식 비중을 가리킨다. 바늘 둘레의 황동 띠는 기준 ±10%p(홈의 "비슷해요" 범위). 눈금 위에 신중 30·균형 50·적극 70을 적고 지금 성향의 이름만 황동으로 칠한다. 아래에는 Figure 숫자와 "내 구성 주식 N%"를 글자로 적고, 그림 전체에 같은 뜻의 `aria-label`을 단다. 바늘은 앱을 연 뒤 처음 한 번만 왼쪽 끝에서 제자리로 돌아온다(1.1초, 살짝 넘쳤다 멈추는 감속). 동작 줄이기 설정이면 움직이지 않는다.

## Do's and Don'ts

### Do:
- **Do** 새 화면도 수심층 남청 바탕, 해도 판 카드(14px), 연필선 테두리로 시작한다.
- **Do** 황동은 나침반 다이얼 안에서만 쓴다 (바늘 하나 규칙).
- **Do** 금액·비율은 표 숫자로 쓰고, 수치마다 출처와 기준일을 흐린 작은 글자로 붙인다.
- **Do** 상태 색에는 항상 아이콘이나 글자를 함께 단다.
- **Do** 동작은 사용자의 행동에 답할 때(열기, 선택, 기록) 쓰고, 저절로 움직이는 것은 다이얼 바늘 하나로 둔다. 동작 줄이기 설정을 따른다.

### Don't:
- **Don't** 보라색 밤하늘, 그라디언트 강조, 장식용 빛번짐을 되살리지 않는다 (v4에서 폐기).
- **Don't** 반투명 유리 카드나 장식용 배경 흐림을 쓰지 않는다.
- **Don't** 황동을 주 버튼이나 배지에 쓰지 않는다. 주의 호박색과 헷갈린다.
- **Don't** 상자 한쪽 면에만 색 막대를 붙이지 않는다. 전체 테두리나 옅은 바탕, 앞쪽 아이콘으로 대신한다.
- **Don't** 새 화면 제목 위에 작은 이름표(아이브로)를 새로 얹지 않는다. 제목이 스스로 말하게 한다.

## 변경 기록

| 날짜 | 내용 |
|---|---|
| 2026년 9월 | 첫 디자인: 코발트 + 노란 햇살, Pretendard, 결과 무대 패널 |
| 2026년 9월 | 다크 모드, 아이폰 노치 대응 |
| 2026년 10월 | 디자인 v2 덧씌우기: 인디고 그라디언트, 유리 상단바, 오로라 배경, 화면 진입 움직임 |
| 2026년 10월 | 디자인 v3 모노: Moto Finance 레퍼런스, 모노/컬러 전환 |
| 2026년 10월 | 디자인 v4 밤하늘: Wealthfront·Phantom 레퍼런스, 보라 그라디언트, 반투명 카드, Noto Serif KR, 아래 탭 5개 |
| 2026년 11월 | v5~v6 (React): 주소 기반 이동, 밤하늘 단일 테마, 탭 4개, 돈 관리 통합, 예적금 금리 |
| 2026-11-25 | 앱을 v8.3(HTML 파일 하나, 성향에 맞는 ETF 고르기)으로 전환. 예전 React 코드는 `../backup/react-before-v8.3-2026-11-25` |
| 2026-11-25 | 비상금, 어디에 둘까 (종류끼리 비교, 추천 없음) 추가 |
| 2026-11-25 | 디자인 "야간 항해": 수심층 남청 + 해도 종이 + 나침반 황동, Hahmlet + IBM Plex Sans KR, 나침반 다이얼(예전 후보였던 "성향을 나침반 방위처럼" 실현), 모서리 18→14px, 이름표 글자 간격 제거 |
| 2026-11-25 | 이 문서를 DESIGN.md 형식으로 새로 씀. 반투명 유리 카드 폐기 (지수 상세 차트 카드를 일반 카드로) |
| 2026-11-25 | 디자인 평가(26/40) 뒤 다듬기: 배경·차트 빛번짐 제거, 예전 팔레트 상태색 정리, 튕기는 움직임과 홈 카드 차례 등장 제거, 입력 안내 문구 대비, Title Large(20px)·마우스 올린 판·삭제 버튼 색을 토큰으로 기록 |
| 2026-11-26 | 시세 색을 한국 관례로: 오름 빨강(#FF6B6B), 내림 파랑(#5AA0FF). 상태색(초록·호박·산호)과 분리하고, 기준과 비교하는 숫자는 상태색으로 |
| 2026-11-30 | 지수 목록 줄을 누를 때만 젖빛 유리판으로 떠오르는 누름 표시 추가 (사용자 요청, 평평한 해도 규칙의 예외) |
| 2026-11-30 | 칩을 누를 때도 같은 젖빛 유리판 표시 (찾기 범주 칩은 0.14초 보여 준 뒤 바뀜) |
| 2026-11-30 | 세그먼트(홈 묶음·입력 방식·상장 시장)와 찾기 자산군 칩의 선택 표시를 종이색 덩어리에서 옮겨 다니는 젖빛 유리판으로 |
| 2026-11-30 | critique(26/40) 뒤: 금액 칩에 실제 투자금과 필요 금액, 찾기 필터 빈 결과 안내, 담기 시트 상한·비례 줄이기, 첫 몇 달 다이얼 설명, 구성 막대를 홈과 같은 자산 색으로, 유리판을 더 또렷하게 하고 모든 선택 칩에 적용, 작은 접기도 화살표로 |
| 2026-11-30 | critique(27/40) 뒤: 담기 시트 주식 비중 미리보기, 소액 시작 구성(주식 비중 유지), 살 목록에서 비상금도 함께 기록, 내 구성 살 목록 버튼을 위로, 유리판을 납작하게(볼록함 줄임), 비중 칩에도 유리판, 찾기 제목 표시 |
| 2026-11-30 | 홈 '코스피' 탭을 '시장'으로: 코스피·S&P 500·나스닥 100·다우존스 30을 2×2 카드(종가, ▲▼ 등락률, 3년 선 그래프, 내 구성 비중)로, 고른 카드는 납작한 유리판, 아래에 3년 흐름과 가장 깊었던 하락. 매매 주체 금액·시세 띠는 단기 매매 신호라 넣지 않음 |
| 2026-12-01 | 홈 구조 변경: 나침반 다이얼을 한 열 폭으로 키우고 바늘을 끌면 다른 성향 기준을 보여 준 뒤 놓으면 내 성향으로 튕기듯 돌아옴. 맨 위 줄에 '찾기', 하단 탭을 홈·관심종목·내 구성·점검으로, 홈의 묶음 세그먼트를 없애고 점검 카드는 점검 탭으로, 주요 지수 4개는 홈 아래 옆으로 넘기는 카드로. 지수 상세에 관심종목 별 |
| 2026-12-01 | 시장 차트: 3년 전 값을 점선 기준선으로, 그 위는 오름 빨강·아래는 내림 파랑 면, 오른쪽 최고·최저 값, 연도 눈금, 가장 깊었던 하락 구간을 띠로(성향 기준보다 깊으면 주의색). 손가락으로 훑으면 그 달 값과 3년 전 대비를 위에 보여 줌. 카드 작은 그래프는 3년 방향 색과 '3년 +57%' |
| 2026-12-01 | critique(27/40) 뒤: 금액이 구성에 모자라면 시작 구성으로 바꿀지 묻기, 점검이 첫 몇 달 차이를 말하고 '구성을 맞춘 날'을 따로 기록, 시장 카드는 넘겨서 멈춘 카드를 선택·3년 변화를 앞에·하루 등락은 작게, 다이얼은 성향에 달라붙고 화살표 키로도 미리보기, '관심 지수' 이름과 종이색 별, 앱 전체 aria-live 제거 |
| 2026-12-01 | critique(27/40) 뒤: 한 달 금액을 먼저 묻고 그 금액에 맞는 구성(3개/6개)을 담기, 결과 화면 주 버튼 하나, 금액 칩은 누르면 바로 저장·되돌리기, 마친 뒤 다음 할 일은 다음 달 날짜, 시장 카드에서 전날 대비 빼고 내가 담은 지수 먼저, 하락률 소수 한 자리, 관심 지수에 내 구성·담기·빼기, 면책 문구를 한 줄+자세히로 |
