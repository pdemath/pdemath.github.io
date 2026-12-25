/*
 * 2027 워크숍 페이지 내용. 이 파일만 고치면 페이지가 바뀝니다.
 * - 아직 안 정해진 항목은 빈 배열 [] 로 두면 "To be announced"로 표시됩니다.
 * - 초록(abstract)에는 $...$ 로 LaTeX 수식을 쓸 수 있습니다. 줄바꿈은 <br><br>.
 * - 문자열 안에 작은따옴표(')가 들어가면 \' 로 쓰거나 백틱(`)으로 감싸세요.
 */
window.WORKSHOP = {
  year: 2027,
  seriesName: 'Winter Workshop on PDE and Applied Mathematics',
  shortName: 'PDEMATH 2027',
  pageTitle: '2027 Winter Workshop on PDE and Applied Mathematics',

  heroSubtitle: 'Winter Workshop 2027',
  heroTitle: 'PDE and Applied Mathematics',
  heroDescription: 'Join us for two days of research presentations in Machine Learning, Partial Differential Equations, and Applied Mathematics.',
  dates: 'January 15-16, 2027',
  location: 'Incheon, South Korea (venue TBA)',

  overview: 'The Winter Workshop on PDE and Applied Mathematics began at KAIST in <a href="2024/" style="color:var(--color-accent);">2024</a> and continued in <a href="2026/" style="color:var(--color-accent);">2026</a>, and the 2027 workshop carries the series forward. ' +
    'It is a gathering where young researchers in applied mathematics, working on partial differential equations, scientific computing, machine learning, and related areas, can freely share their research and exchange ideas.<br><br>' +
    'The 2027 workshop will be held on January 15-16, 2027 in Incheon. More details will be announced soon.',

  // 예: { day: 'Dec 31', year: '2026', title: 'Registration Deadline', text: 'Last day to register for the workshop' },
  importantDates: [
    { day: 'Jan 15-16', year: '2027', title: 'Workshop Dates', text: 'Two-day workshop in Incheon<br>Specific venue to be announced' },
  ],

  // 예:
  // { nameKo: '홍길동 교수님', nameEn: 'Gildong Hong', affiliation: 'OO대학교 수학과',
  //   title: 'Talk title', abstract: 'Abstract with math like $L^2$ ...' },
  speakers: [
    { nameKo: '황영진', nameEn: 'Youngjin Hwang', affiliation: 'Chonnam National University' },
    { nameKo: '이원재', nameEn: 'Wonjae Lee', affiliation: 'KAIST' },
    { nameKo: '이진실', nameEn: 'Jinsil Lee', affiliation: 'Seoul National University' },
    { nameKo: '최명제', nameEn: 'Myungje Choi', affiliation: 'Seoul National University' },
  ],

  programNote: 'Each talk is 1 hour. Click a talk to see its title and abstract.',
  programBook: null, // 예: 'program.pdf' (파일을 2027 폴더에 올린 뒤)

  // 발표자가 정해지면 speaker / affiliation / title / abstract 를 채우세요.
  // 시간표의 발표를 클릭하면 제목과 초록이 팝업으로 뜹니다. ($...$ 로 LaTeX 수식 사용 가능)
  // 좌장(chair)이 정해지면 'TBA' 를 이름으로 바꾸세요.
  program: [
    {
      heading: 'Day 1 - January 15 (Fri)',
      blocks: [
        { chair: 'TBA', items: [
        { slot: 'D1-1', time: '13:00 - 14:00', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '14:00 - 14:15', event: 'Break' },
        { slot: 'D1-2', time: '14:15 - 15:15', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '15:15 - 15:45', event: 'Break' },
        { slot: 'D1-3', time: '15:45 - 16:45', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '16:45 - 17:00', event: 'Break' },
        { slot: 'D1-4', time: '17:00 - 18:00', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        ] },
      ],
    },
    {
      heading: 'Day 2 - January 16 (Sat)',
      blocks: [
        { chair: 'TBA', items: [
        { slot: 'D2-1', time: '10:00 - 11:00', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '11:00 - 11:15', event: 'Break' },
        { slot: 'D2-2', time: '11:15 - 12:15', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        ] },
        { time: '12:15 - 14:00', event: 'Lunch' },
        { chair: 'TBA', items: [
        { slot: 'D2-3', time: '14:00 - 15:00', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '15:00 - 15:15', event: 'Break' },
        { slot: 'D2-4', time: '15:15 - 16:15', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        { time: '16:15 - 16:30', event: 'Break' },
        { slot: 'D2-5', time: '16:30 - 17:30', speaker: 'TBA', affiliation: '', title: '', abstract: '' },
        ] },
      ],
    },
  ],

  // 등록: 참석 신청 폼(form) + 초록 제출 폼(abstractForm). approvedCsv = 승인된 초록 + 승인된 강연 목록(구글 시트 Public 탭, CSV)
  // 시트의 Abstracts 탭에서 Approved 체크 + Slot(D1-1 ~ D2-5) 선택 → 시간표/팝업/Speakers에 자동 반영 (최대 5분 지연)
  registration: {
    form: 'https://docs.google.com/forms/d/e/1FAIpQLSf6xhe_THxFr491D7bRBugnDAF8lnEP5hUVcuHxfztFLyP_vg/viewform',
    abstractForm: 'https://docs.google.com/forms/d/e/1FAIpQLSeOuqOdp55fuPT2Ze11ALOuEsQKIU2LjDCfWLh5NvskpewR0g/viewform',
    approvedCsv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRF1Zq4YheDiUbjOwtaW0DC0sh-GxhnrwsNdybi8yoWqxvRaKhuqdphTg8e3jfrJDwHkBdAwp_3y9vm/pub?gid=1693651114&single=true&output=csv',
    participantsCsv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRF1Zq4YheDiUbjOwtaW0DC0sh-GxhnrwsNdybi8yoWqxvRaKhuqdphTg8e3jfrJDwHkBdAwp_3y9vm/pub?gid=1061401095&single=true&output=csv',
    note: '',
  },

  photos: [], // 예: { src: 'photo/group1.jpeg', caption: 'Group Photo 1' }

  // 지도: mapEmbed 에 구글 지도 '공유 > 지도 퍼가기'의 src 주소를 넣으면 지도가 표시됩니다. mapUrl 은 지도 링크 버튼.
  venue: { nameKo: '인천', nameEn: 'Incheon', details: ['Specific venue to be announced (추후 공지)'], mapUrl: '', mapEmbed: '' },

  organizers: [
    { nameKo: '이명수', nameEn: 'Myeong-Su Lee', affiliation: '전북대학교<br>Jeonbuk National University' },
    { nameKo: '조성웅', nameEn: 'Sung Woong Cho', affiliation: '인하대학교<br>Inha University' },
    { nameKo: '설윤창', nameEn: 'Yunchang Seol', affiliation: '전남대학교<br>Chonnam National University' },
    { nameKo: '이재용', nameEn: 'Jaeyong Lee', affiliation: '중앙대학교<br>Chung-Ang University' },
  ],
  // 이메일은 @ 대신 [at] 으로 적습니다 (크롤링 방지).
  contacts: [
    { name: '이명수', email: 'msl3573 [at] jbnu.ac.kr' },
    { name: '조성웅', email: 'swcho95kr [at] inha.ac.kr' },
    { name: '설윤창', email: 'ycseol [at] chonnam.ac.kr' },
    { name: '이재용', email: 'jaeyong [at] cau.ac.kr' },
  ],

  logos: [],        // 예: { src: 'inha.png', alt: 'Inha University' } (로고 파일을 2027 폴더에 올린 뒤)
  sponsorText: '인하대학교',
};
