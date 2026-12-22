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
