/* =========================================================
   구성원 / People
   - group: "phd" | "ms" | "ug" (학부연구생)
   - photo: 사진 경로. 비워두면 이름 이니셜이 표시됩니다.
            예) "assets/img/people/seo-seungwan.jpg"
   - 졸업하면 members에서 지우고 alumni로 옮겨 주세요.
   ========================================================= */
HVPAL.professor = {
  name: { ko: "김진규", en: "Jin-Gyu Kim" },
  title: { ko: "교수", en: "Professor" },
  photo: "assets/img/people/kim-jingyu.webp",
  // 교수님 소개 그림 (구성원 페이지에서 교수님 소개 아래에 표시). 빼려면 이 줄을 지우세요.
  poster: { src: "assets/img/people/kim-jingyu-poster.webp", cap: { ko: "전기에너지로 미래를 밝히고, 연구와 교육으로 세상을 이롭게!", en: "Lighting the future with electrical energy, serving the world through research and education" } },
  dept: { ko: "경북대학교 IT대학 전기공학과 · 대학원 전자전기공학부", en: "Dept. of Electrical Engineering, College of IT Engineering, KNU" },
  office: { ko: "IT대학 3호관 403호", en: "Room 403, IT-3 Building" },
  tel: "+82-53-950-7226",
  email: "kjg@knu.ac.kr",
  interests: {
    ko: ["고전압 공학 및 플라즈마 응용", "전력기기 절연진단 · 부분방전(Partial Discharge)", "HVDC 케이블 진단", "친환경 가스 절연기술", "저온 플라즈마 환경 · 소재 응용 (미세플라스틱 집진 및 분해)", "전기유체역학(EHD) 추진 시스템"],
    en: ["High-voltage engineering & plasma applications", "Insulation diagnosis of power apparatus · partial discharge", "HVDC cable diagnostics", "Eco-friendly gas insulation", "Low-temperature plasma for environment & materials (microplastics)", "Electrohydrodynamic (EHD) propulsion"]
  },
  education: [
    { year: "1998", text: { ko: "공학박사, 경북대학교", en: "Ph.D., Kyungpook National University" } }
  ],
  career: [
    { year: "2023 – 2025", text: { ko: "경북대학교 전기에너지미래기술연구센터 센터장 (2023.8 – 2025.7)", en: "Director, Electrical Energy Future Technology Research Center, KNU (Aug 2023 – Jul 2025)" } },
    { year: "2012 –", text: { ko: "경북대학교 IT대학 전기공학과 교수", en: "Professor, Dept. of Electrical Engineering, KNU" } },
    { year: "2008 – 2012", text: { ko: "경북대학교 산업전자전기공학부", en: "School of Industrial Electronics & Electrical Eng., KNU" } },
    { year: "2001 – 2008", text: { ko: "상주대학교 전자전기공학부", en: "School of Electronic & Electrical Eng., Sangju National University" } },
    { year: "2000 – 2001", text: { ko: "경북대학교 BK21 연구조교수", en: "BK21 Research Assistant Professor, KNU" } }
  ]
};

HVPAL.members = [
  // ---- 박사과정 / Ph.D. ----
  { group: "phd", name: { ko: "김성훈", en: "Seonghun Kim" }, topic: { ko: "비열 플라즈마 미세플라스틱 분해", en: "Microplastic degradation by non-thermal plasma" }, email: "ksh880088@knu.ac.kr", note: { ko: "2026 박사과정생 연구장려금 선정", en: "2026 Doctoral Research Grant (MOE)" } },
  { group: "phd", name: { ko: "윤웅희", en: "Woonghee Yoon" }, topic: { ko: "고전압 방전, 플라즈마 응용", en: "High-voltage discharge, plasma applications" }, email: "mixpixmix@gmail.com" },
  { group: "phd", name: { ko: "김철규", en: "Cholgyu Kim" }, topic: { ko: "고전압 방전, 플라즈마 응용", en: "High-voltage discharge, plasma applications" }, affil: { ko: "한국폴리텍대학 인천캠퍼스 전기공학과 교수", en: "Professor, Korea Polytechnics (Incheon)" }, email: "kimcholgyu@naver.com" },
  { group: "phd", name: { ko: "신동화", en: "Donghwa Shin" }, affil: { ko: "한국폴리텍대학 구미캠퍼스 전기과 교수", en: "Professor, Korea Polytechnics (Gumi)" } },
  { group: "phd", name: { ko: "장현재", en: "Hyunjae Jang" }, affil: { ko: "한국전기연구원 선임연구원", en: "Senior Researcher, KERI" } },
  { group: "phd", name: { ko: "홍태윤", en: "Taeyun Hong" }, affil: { ko: "한국전기연구원", en: "KERI" } },

  // ---- 석사과정 / M.S. ----
  { group: "ms", name: { ko: "서승완", en: "Seungwan Seo" }, since: "2026", topic: { ko: "부분방전(PD) 기반 전기트리 열화 진단 및 잔존수명 예측", en: "PD-based electrical-tree diagnosis & remaining-life prediction" }, email: "tmddhkstj@knu.ac.kr" }

  // ---- 학부연구생 / Undergraduate ----
  // { group: "ug", name: { ko: "홍길동", en: "Gildong Hong" }, since: "2026", topic: { ko: "...", en: "..." }, email: "..." },
];

HVPAL.alumni = [
  { name: { ko: "이헌경", en: "Heonkyung Lee" }, degree: "Ph.D.", now: { ko: "LS전선 HVDC연구그룹 선임연구원", en: "Senior Researcher, HVDC Research Group, LS Cable & System" } },
  { name: { ko: "최진욱", en: "Jinwook Choi" }, degree: "Ph.D.", now: { ko: "한국전기연구원", en: "KERI" } },
  { name: { ko: "윤준", en: "Jun Yoon" }, degree: "M.S.", year: "2025", now: { ko: "LS전선", en: "LS Cable & System" } },
  { name: { ko: "김상준", en: "Sangjun Kim" }, degree: "M.S.", now: { ko: "한화시스템 항공시스템팀 연구원", en: "Researcher, Hanwha Systems" } },
  { name: { ko: "알샤마리 아흐메드 트라이힙", en: "Ahmed Traiheeb Alshammari" }, degree: "M.S." },
  { name: { ko: "장경민", en: "Kyungmin Jang" }, degree: "M.S." },
  { name: { ko: "김형섭", en: "Hyungseop Kim" }, degree: "M.S.", now: { ko: "한국전력기술", en: "KEPCO E&C" } },
  { name: { ko: "임은호", en: "Eunho Lim" }, degree: "M.S.", now: { ko: "(주)위드엔지니어링 대표", en: "CEO, With Engineering" } },
  { name: { ko: "강경두", en: "Kyungdoo Kang" }, now: { ko: "한국전력기술 차장", en: "KEPCO E&C" } },
  { name: { ko: "김부건", en: "Bugeon Kim" }, now: { ko: "(주)한화방산 과장", en: "Hanwha Aerospace" } },
  { name: { ko: "김대식", en: "Daesik Kim" }, now: { ko: "글로벌 일렉트릭 기술사사무소(주) 대표", en: "CEO, Global Electric Engineering" } },
  { name: { ko: "김득수", en: "Deuksu Kim" }, now: { ko: "(주)하나전기 사장", en: "President, Hana Electric" } }
];
