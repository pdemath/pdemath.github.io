# Winter Workshop on PDE and Applied Mathematics

워크숍 시리즈 홈페이지 (GitHub Pages): https://pdemath.github.io/

## 구조
- `index.html` : 메인 = 이번 회차(2027). 내용은 `2027/data.js`에서 가져옵니다.
- `previous.html` : 지난 회차 목록 (Previous 탭)
- `2027/data.js` : **2027 내용은 이 파일만 수정하면 됩니다.**
- `2026/` : 2026 워크숍 아카이브 (symposia.kias.re.kr/2026PDEMATH 원본 보관)
- `2024/` : 2024 워크숍 아카이브 (sites.google.com/view/pdemath 내용 이전, `2024/data.js`)
- `assets/` : 공통 디자인(style.css), 페이지 생성 스크립트(workshop.js), 배경 이미지

## 이메일 표기
크롤링 방지를 위해 이메일은 `name [at] domain` 형태로 적습니다. 혹시 @를 써도 화면에는 [at]으로 바뀌어 표시됩니다.

## 내용 수정하기 (브라우저에서)
1. `2027/data.js` 클릭 → 연필 아이콘(Edit) → 수정 → "Commit changes"
2. 1~2분 뒤 사이트에 반영

사진/PDF/로고 추가: `2027` 폴더에서 Add file → Upload files, 그 다음 data.js에 파일 이름을 적습니다.

## 다음 회차로 넘어갈 때 (예: 2028)
1. `2028/` 폴더를 만들고 `2027/data.js`를 복사해 수정
2. 메인 `index.html`에서 `2027/` 두 곳을 `2028/`로 변경 (EDITION_BASE, data.js 경로)
3. `2024/index.html`을 `2027/index.html`로 복사 (2027 페이지를 아카이브로 전환)
4. `previous.html`에 2027 카드 추가

## 등록 (Registration 탭) - 관리자용
Registration 탭에 버튼 두 개: **참석 신청** / **초록 제출** (구글 폼 두 개, kin3573@gmail.com 소유)
- 참석 신청 폼: https://docs.google.com/forms/d/1QosiITD0O2PFsH04ok3gEGStX4J1WLUZa-y9NNwKfaY/edit (등록 유형 강연자/일반 참가자, 이름, 소속, 이메일)
- 초록 제출 폼: https://docs.google.com/forms/d/11uJch3y0PMgr0JcVdODxwPFj5vLSjaqhZeQwqFkXn88/edit (이름, 소속, 이메일, 발표 제목, 초록)
- 응답 시트 (두 폼 공용): https://docs.google.com/spreadsheets/d/1eqPuNoX8RPMom-t1Str3CA-coo77a-oNZ5F1qRbLNto/edit
  - `Responses` 탭: 참석 신청 명단 (비공개)
  - `Abstracts` 탭: 초록 제출 (비공개). 여기서 승인
  - `Participants` 탭: 참석 신청한 모든 사람(강연자+일반 참가자)의 이름, 한글 이름, 소속, 등록 유형을 자동으로 모음 (이메일 없음, 승인 불필요). 웹에 게시되어 약 5분 뒤 반영
  - 홈페이지 Participants 탭 = 조직위(data.js organizers) + 초청 강연자(data.js speakers) + 위 등록자. 같은 사람은 한 번만 표시
  - 명단에서 빼려면 Responses 탭에서 해당 줄 삭제 (또는 등록 유형 칸 수정)
  - `Public` 탭: 승인된 초록만 자동으로 모임 (이메일 없음). 이 탭만 웹에 게시됨.
- 승인 방법: Abstracts 탭에서 해당 줄의 **Approved** 체크 + **Slot** 선택
  - Slot: D1-1~D1-4 (첫날 발표 1~4), D2-1~D2-5 (둘째 날 발표 1~5)
  - 약 5분 뒤 홈페이지 시간표, 팝업, Speakers 탭에 자동 반영
- 수정 재제출이 오면: 새 줄의 Approved/Slot을 체크하고 예전 줄의 체크를 해제
