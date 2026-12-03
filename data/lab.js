/* =========================================================
   연구실 기본 정보 / Lab basic info
   - 텍스트는 { ko: "...", en: "..." } 형식으로 씁니다.
   - 수정 후 저장하고 GitHub에 올리면 바로 반영됩니다.
   ========================================================= */
HVPAL.lab = {
  name: { ko: "고전압 및 플라즈마 응용 연구실", en: "High Voltage & Plasma Application Lab." },
  short: "HVPAL",
  university: { ko: "경북대학교 IT대학 전자전기공학부", en: "School of Electronic & Electrical Engineering, Kyungpook National University" },

  heroTitle: {
    ko: "고전압 방전과 플라즈마로<br>더 깨끗한 환경, 더 안전한 전력망을",
    en: "High-voltage discharge and plasma<br>for a cleaner planet and a safer grid"
  },
  heroLead: {
    ko: "기체·액체·고체에서 일어나는 방전 현상과 전기유체역학(EHD)을 이론과 실험으로 규명하고, 미세플라스틱 처리·이온풍 유동제어·HVDC 절연 진단 같은 공학 문제에 적용합니다.",
    en: "We study discharge phenomena in gases, liquids and solids together with electrohydrodynamics (EHD), and apply them to engineering problems such as microplastic treatment, ionic-wind flow control and HVDC insulation diagnostics."
  },

  overview: {
    ko: "고전압 및 플라즈마 응용 연구실(HVPAL)은 기중·수중에서 일어나는 고전계 방전과 정전기 현상의 전기물리화학적 작용(Electrophysicochemical)과 전기유체역학적 현상(Electrohydrodynamics)을 연구 대상으로 삼습니다. 이 현상들을 이론과 실험으로 규명하고, 이온 추진, 절연재료 부분방전 진단, 전기집진, 오존 발생, 플라스틱 분해 등 다양한 고전압·플라즈마 응용 기술로 연결하는 것이 우리의 목표입니다.",
    en: "HVPAL investigates the electrophysicochemical effects of high-field discharges and electrostatic phenomena in air and water, as well as the electrohydrodynamic (EHD) phenomena they drive. We clarify these phenomena through theory and experiment, and translate them into applications including ion propulsion, partial-discharge diagnostics of insulating materials, electrostatic precipitation, ozone generation and plastic degradation."
  },

  // 메인 화면 숫자 (자동 계산되는 항목은 null로 두세요)
  stats: [
    { key: "research", label: { ko: "연구 주제", en: "Research topics" } },
    { key: "publications", label: { ko: "논문", en: "Publications" } },
    { key: "projects", label: { ko: "연구 과제", en: "Projects" } },
    { key: "alumni", label: { ko: "졸업생", en: "Alumni" } }
  ],

  contact: {
    address: {
      ko: "(41566) 대구광역시 북구 대학로 80 경북대학교 IT대학 3호관 403호",
      en: "Room 403, IT-3 Building, Kyungpook National University, 80 Daehak-ro, Buk-gu, Daegu 41566, Korea"
    },
    tel: "+82-53-950-7226",
    email: "lab.hvapl@gmail.com",
    professorEmail: "kjg@knu.ac.kr",
    maps: {
      naver: "https://map.naver.com/p/search/%EA%B2%BD%EB%B6%81%EB%8C%80%ED%95%99%EA%B5%90%20IT%EB%8C%80%ED%95%99%203%ED%98%B8%EA%B4%80",
      kakao: "https://map.kakao.com/?q=%EA%B2%BD%EB%B6%81%EB%8C%80%ED%95%99%EA%B5%90%20IT%EB%8C%80%ED%95%993%ED%98%B8%EA%B4%80",
      google: "https://www.google.com/maps/search/?api=1&query=Kyungpook+National+University+IT-3+Building"
    },
    directions: [
      { from: { ko: "대구국제공항", en: "Daegu International Airport" }, bus: "719, 동구2 (Dong-gu 2)", taxi: { ko: "약 15분", en: "about 15 min" } },
      { from: { ko: "동대구역", en: "Dongdaegu Station (KTX/SRT)" }, bus: "937", taxi: { ko: "약 10분", en: "about 10 min" } },
      { from: { ko: "대구역", en: "Daegu Station" }, bus: "410, 706, 503, 동구2, 북구2", taxi: { ko: "약 10분", en: "about 10 min" } },
      { from: { ko: "동대구 고속버스터미널", en: "Dongdaegu Express Bus Terminal" }, bus: "937", taxi: { ko: "약 15분", en: "about 15 min" } }
    ]
  },

  links: [
    { label: { ko: "경북대학교", en: "Kyungpook National University" }, url: "https://www.knu.ac.kr" },
    { label: { ko: "대학원 전자전기공학부", en: "Graduate School of EE" }, url: "https://gsee.knu.ac.kr" },
    { label: { ko: "IT대학 전기공학과", en: "Dept. of Electrical Engineering" }, url: "https://electric.knu.ac.kr" },
    { label: { ko: "KNU 연구자 DB (김진규 교수)", en: "KNU Research Portal (Prof. Kim)" }, url: "https://research.knu.ac.kr/en/persons/jingyu-kim/" }
  ]
};
