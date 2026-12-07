---
version: 1
slug: "index-passbook-html"
primary_target: "index-passbook.html"
related_targets: []
---

# Surface brief: index-passbook.html (저금통 장부)

Scope: whole app (home, 살 목록 시트, 내 구성, 점검, 찾기·상품, 비상금, 진단·결과, 관심 지수). Mode: Operate. Phone-only, 375px single column. index.html (night voyage) stays untouched for comparison.

Audience/job: 20대 투자 초보가 매달 정한 돈을 1주 단위로 나눠 넣고 기록한다. Constraints: functions, copy, numbers unchanged; no investment advice; standard controls.

## Direction contract

THESIS: 이 앱의 중심은 시세가 아니라 "내가 매달 넣은 돈"이다. 증권 앱의 어두운 시세판을 거부하고, 은행 통장 정리처럼 기록이 쌓이는 밝은 화면으로 만든다.

OWN-WORLD: 통장 민트 바탕 #E6F0EA, 한 단계 밝은 카드 #F4F8F5, 잉크 남색 글자·주 버튼·하단 탭(통장 표지) #1E2A4A, 칸선 회청 rgba(30,42,74,.16), 도장 빨강 #C8372D는 기록 도장에만. 상태색은 밝은 바탕용으로 짙게(초록 #1F7A4F, 주의 #8A5A00, 경고 #B23A2E). 서체는 IBM Plex Sans KR 한 가족, 모든 금액은 표 숫자. 그림자 거의 없음, 1px 칸선과 14px 카드.

STORY: 홈에서 이번 달 살 목록(주 수·금액)을 보고, 시트에서 넣었다고 기록하면 도장이 찍히고, 지난 기록이 통장 거래 내역처럼 쌓인다. 성향 기준(주식 30% 등)은 카드 숫자로 계속 보인다.

FIRST VIEWPORT: 위에 검색 줄과 성향 다이얼(잉크 바늘), 그 아래 "다음 할 일" 카드, 이어서 "12월 살 목록 · 금액" 카드가 주 수와 금액을 표 숫자로 보여 주고 주 버튼(남색)이 카드 아래. 하단 탭은 남색 표지 띠.

FORM: 저금통 장부, 사용자가 시안 비교 뒤 직접 고른 방향. seed: none (pinned) — "그대로 두고 저금통 장부 디자인으로 가보자" (시안 1: 민트 통장, 잉크 남색, 도장 빨강, 기록 시 도장). 서명 동작: 기록 버튼을 누르면 "넣음 MM.DD" 도장이 한 번 찍힌다(줄인 움직임 설정이면 정지 상태로).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
