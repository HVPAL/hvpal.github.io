/* =========================================================
   소식 & 갤러리 / News & Gallery
   - 새 소식은 맨 위에 추가하세요.
   - type: "notice" (공지) | "award" (수상) | "conf" (학회) | "event" (행사)
   - photos: 사진 경로 목록. 첫 번째 사진이 썸네일이 됩니다.
     지금은 기존 학교 홈페이지 사진 주소를 쓰고 있습니다.
     사진을 assets/img/gallery/ 에 내려받아 경로를 바꾸면 더 안전합니다.
   - pin: true 이면 공지로 상단에 고정됩니다.
   ========================================================= */
(function () {
  var B = "https://home.knu.ac.kr/HOME/hvpal/data/bbsData/";
  HVPAL.news = [
    { date: "2026-11-23", type: "conf",
      title: { ko: "79th Annual Gaseous Electronics Conference (GEC) 참석", en: "Attended the 79th Annual Gaseous Electronics Conference (GEC)" },
      photos: [B + "202611231829086b0407646185d.0", B + "57sjp2vo8u487q0b79ef6b040729c4d6c.0"] },
    { date: "2026-09-08", type: "award", pin: true,
      title: { ko: "2026년 박사과정생 연구장려금 지원사업 선정", en: "Selected for the 2026 Doctoral Research Grant" },
      body: {
        ko: "박사과정 김성훈 학생이 교육부 '2026년 박사과정생 연구장려금 지원사업'에 선정되었습니다. 2026년 9월부터 2년간 총 5,000만원을 지원받아 '기체-고체 반응속도론 기반 저온 플라즈마 미세플라스틱 분해 최적화'를 주제로 연구를 수행합니다. 저온 플라즈마를 이용한 미세플라스틱 고효율 분해 기술을 개발하고, 반응속도론 기반 이론 모델로 최적 공정 조건을 도출하는 것이 목표입니다.",
        en: "Ph.D. student Seonghun Kim was selected for the Ministry of Education's 2026 Doctoral Research Grant. Over two years from September 2026 (KRW 50 million in total), he will study 'Optimizing low-temperature plasma degradation of microplastics based on gas–solid reaction kinetics', aiming at highly efficient plasma degradation and a kinetics-based model for optimal process conditions."
      } },
    { date: "2026-08-06", type: "notice",
      title: { ko: "학부연구생 모집", en: "Undergraduate research students wanted" },
      photos: [B + "202608061115006a73ee244dc51.0"] },
    { date: "2025-11-08", type: "conf",
      title: { ko: "2025년 한국조명·전기설비학회 추계학술대회 참석", en: "KIIEE Autumn Conference 2025" },
      photos: [B + "20251108153807690ee54f0f5b9.0", B + "ld4t21bnt66bp49h99x4690ee54a609c3.0", B + "57kr7e9rs2ad15hy6y89690ee54e1573b.0"] },
    { date: "2025-11-08", type: "notice",
      title: { ko: "김철규 박사과정, 한국폴리텍대학 인천캠퍼스 교수 임용", en: "Cholgyu Kim (Ph.D. student) appointed professor at Korea Polytechnics, Incheon" },
      body: { ko: "김철규 박사과정이 한국폴리텍대학 인천캠퍼스 전기공학과 교수로 임용되었습니다. 축하합니다!", en: "Congratulations to Cholgyu Kim on his appointment as professor in the Dept. of Electrical Engineering, Korea Polytechnics (Incheon)." } },
    { date: "2025-08-29", type: "event",
      title: { ko: "윤준 석사 졸업", en: "Graduation of Jun Yoon (M.S.)" },
      photos: [B + "nk5sx27z186tc63f914068b11d8eab1ab.0", B + "01565jf16tr6wcuz113r68b11d9874d79.0", B + "7u357t7qa6o8427ixhgo68b141fc19c0c.0"] },
    { date: "2025-08-05", type: "award",
      title: { ko: "제35회 과학기술우수논문상 수상 (한국과학기술단체총연합회)", en: "35th Excellent Science & Technology Paper Award (KOFST)" },
      photos: [B + "202508051808186891ca024a3ba.0", B + "m8x34v7m164a068q9qne6891c97eacc4a.0", B + "01a19z6adr50ckm93x416891c980e681a.0", B + "04v8w1izxl14w83p9q966891c983cb379.0"] },
    { date: "2025-06-23", type: "conf",
      title: { ko: "IEEE PPC 2025 & ICOPS 2025 참석", en: "Combined 25th IEEE Pulsed Power Conference & 52nd ICOPS" },
      photos: [B + "202506231109486858b76cba98f.0", B + "she7v92g1v129wp6gtl36858b726e6d0a.0"] },
    { date: "2025-02-18", type: "notice",
      title: { ko: "석사과정 진학 희망 학부연구생 모집", en: "Recruiting an undergraduate researcher planning M.S. study" },
      body: { ko: "석사과정 입학을 희망하는 학부연구생 1명을 모집했습니다. 연구재단 과제를 위한 데이터 분석과 문헌 조사 등을 함께합니다.", en: "We recruited one undergraduate researcher planning to enter the M.S. program, to help with data analysis and literature review for NRF projects." } },
    { date: "2024-11-07", type: "conf",
      title: { ko: "CMD 2024 (10th Int. Conf. on Condition Monitoring and Diagnosis) 참석", en: "CMD 2024 — 10th Int. Conf. on Condition Monitoring and Diagnosis" },
      photos: [B + "20241107130932672c3d7cecd49.0", B + "1487b1e498955dq106iy672c3d7985ece.0", B + "70d9cw9538jq9p3e3p66672c3d797fdfd.0"] },
    { date: "2024-05-14", type: "conf",
      title: { ko: "2024년 한국조명·전기설비학회 춘계학술대회 참가", en: "KIIEE Spring Conference 2024" },
      photos: [B + "202407031359036684da979b6b8.0", B + "p8x6r703m11f41pe47zz6643472f4dc89.0", B + "hm744db632k1wpn0ak3f6643472f5392d.0", B + "zkg80290s9ds126t06846643472fd68c2.0"] },
    { date: "2024-04-19", type: "award",
      title: { ko: "대한전기학회 우수논문상", en: "KIEE Excellent Paper Award" },
      photos: [B + "20240419154449662212e1341c4.0"] },
    { date: "2022-12-26", type: "award",
      title: { ko: "대한전기학회 학술상", en: "KIEE Academic Award" },
      photos: [B + "227428fm8vg4bwxvvrhg63a9402364890.0"] },
    { date: "2022-12-26", type: "award",
      title: { ko: "2022년 한국조명·전기설비학회 추계학술대회 발표상", en: "KIIEE Autumn Conference 2022 Presentation Award" },
      photos: [B + "x9b1b6hyn0o1x87m2r5363a93fd1f1c3b.0"] },
    { date: "2022-08-31", type: "event",
      title: { ko: "이헌경 박사 졸업", en: "Graduation of Dr. Heonkyung Lee" },
      photos: [B + "iycn3vg7w5728bb9z04e630ec8cdabe16.0"] },
    { date: "2022-08-31", type: "award",
      title: { ko: "2022년 조명전기설비학회·대한전기학회 하계 연합학술대회 우수논문상", en: "KIIEE–KIEE Joint Summer Conference 2022 Excellent Paper Award" },
      photos: [B + "80254ir087wx6g284854630ec841a316f.0", B + "8phr1ah3syav4a79506l630ec84359d13.0"] },
    { date: "2021-12-02", type: "conf",
      title: { ko: "한국조명·전기설비학회 추계학술대회 참석 (2021.11)", en: "KIIEE Autumn Conference (Nov 2021)" },
      photos: [B + "4d34t1am0703308e9lnj61a87cb224eef.0"] },
    { date: "2021-12-02", type: "award",
      title: { ko: "한국조명·전기설비학회 추계학술대회 발표상 (2021.11)", en: "KIIEE Autumn Conference Presentation Award (Nov 2021)" },
      photos: [B + "nq7c1p17gzw8r8f2w97861a879b08aaab.0"] },
    { date: "2021-12-02", type: "award",
      title: { ko: "대한전기학회 우수논문상 (2021.10)", en: "KIEE Excellent Paper Award (Oct 2021)" },
      photos: [B + "ve21809o68kq001jyyk461a8789996749.0"] },
    { date: "2021-06-14", type: "award",
      title: { ko: "한국조명·전기설비학회 학술상 (2020.11)", en: "KIIEE Academic Award (Nov 2020)" },
      photos: [B + "j06thr956k5phd7pz5qp61a87b3f79d22.0"] },
    { date: "2020-03-13", type: "notice",
      title: { ko: "신동화 박사과정, 한국폴리텍대학 구미캠퍼스 교수 임용", en: "Donghwa Shin (Ph.D. student) appointed professor at Korea Polytechnics, Gumi" } },
    { date: "2019-11-05", type: "conf",
      title: { ko: "2019 IEEE CEIDP 참석", en: "2019 IEEE CEIDP" },
      photos: [B + "201911051434095dc109d1d103c.0"] },
    { date: "2019-09-02", type: "award",
      title: { ko: "2019 하계학술대회 논문상", en: "2019 Summer Conference Paper Award" },
      photos: [B + "201909021716545d6ccff6bd817.0"] },
    { date: "2019-07-15", type: "conf",
      title: { ko: "2019 대한전기학회 하계학술대회", en: "KIEE Summer Conference 2019" },
      photos: [B + "201907151339555d2c039bc146e.0"] }
  ];
})();

HVPAL.newsTypes = {
  notice: { ko: "공지", en: "Notice" },
  award: { ko: "수상", en: "Award" },
  conf: { ko: "학회", en: "Conference" },
  event: { ko: "행사", en: "Event" }
};
