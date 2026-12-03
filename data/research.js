/* =========================================================
   연구 분야 / Research
   - categories: 큰 분류 (기체/액체/고체 방전 응용)
   - topics: 세부 주제. category 값은 categories의 id와 같아야 합니다.
   - figures: assets/img/research/ 폴더의 이미지 파일명
   ========================================================= */
HVPAL.researchCategories = [
  {
    id: "gas", color: "violet",
    title: { ko: "기체 방전 응용", en: "Gas Discharge Applications" },
    desc: { ko: "비열 플라즈마와 이온풍으로 플라스틱을 분해하고, 공기를 정화하고, 유동을 제어합니다.", en: "Using non-thermal plasma and ionic wind to degrade plastics, purify air and control flow." }
  },
  {
    id: "liquid", color: "blue",
    title: { ko: "액체 방전 응용", en: "Liquid Discharge Applications" },
    desc: { ko: "수중 방전으로 강전해수와 수소를 만들고, 절연유와 이종계면의 절연파괴 메커니즘을 밝힙니다.", en: "Producing electrolyzed water and hydrogen by underwater discharge, and revealing breakdown mechanisms in insulating oil and at interfaces." }
  },
  {
    id: "solid", color: "orange",
    title: { ko: "고체 방전 응용", en: "Solid Discharge Applications" },
    desc: { ko: "HVDC 고분자 절연재료의 열화를 진단하고, 부분방전 데이터와 딥러닝으로 잔존수명을 예측합니다.", en: "Diagnosing degradation of HVDC polymer insulation and predicting remaining life from partial-discharge data with deep learning." }
  }
];

HVPAL.research = [
  {
    id: "plastic-degradation", category: "gas",
    title: { ko: "비열 플라즈마를 활용한 플라스틱 분해", en: "Plastic Degradation by Non-thermal Plasma" },
    summary: {
      ko: "고반복 펄스 유전체 장벽 방전(DBD)으로 폴리에틸렌 미세플라스틱을 상온·대기압에서 분해합니다.",
      en: "Degrading polyethylene microplastics at room temperature and atmospheric pressure with high-repetition-rate pulsed DBD."
    },
    body: {
      ko: "플라스틱으로 인한 환경 문제를 줄이려면 효율적인 처리 방법이 시급합니다. 비열 플라즈마는 다른 방법에 비해 처리 효율이 높아 가능성이 크지만 관련 연구는 아직 부족합니다. 우리는 플라즈마 처리 전후 플라스틱의 분자 구조 변화를 FTIR로, 표면 형상 변화를 SEM으로 분석해 분해 메커니즘을 규명하고, 기체-고체 반응속도론에 기반한 모델로 최적 공정 조건을 찾고 있습니다.",
      en: "Efficient treatment methods are urgently needed to reduce the environmental burden of plastics. Non-thermal plasma offers high treatment efficiency, yet research on it remains limited. We track molecular-structure changes with FTIR and surface morphology with SEM before and after plasma treatment to clarify the degradation mechanism, and we build gas–solid reaction-kinetics models to find optimal process conditions."
    },
    keywords: ["DBD", "Microplastics", "FTIR", "SEM", "Reaction kinetics"],
    figures: [
      { src: "plastic-sem.webp", fit: "cover", cap: { ko: "플라즈마 처리 후 SEM 분석 결과", en: "SEM images after plasma treatment" } },
      { src: "plastic-ftir.webp", cap: { ko: "플라즈마 처리 후 FTIR 분석 결과", en: "FTIR spectra after plasma treatment" } },
      { src: "plastic-mol.webp", cap: { ko: "플라스틱 분자구조 변화", en: "Change in molecular structure" } },
      { src: "plastic-mech.webp", cap: { ko: "플라스틱 분해 메커니즘", en: "Degradation mechanism" } }
    ]
  },
  {
    id: "ehd", category: "gas",
    title: { ko: "전기유체역학(EHD)의 생성 및 응용", en: "Generation & Application of Electrohydrodynamics" },
    summary: {
      ko: "코로나 방전으로 만든 이온풍의 속도를 높여 냉각·추력·집진에 활용합니다.",
      en: "Boosting corona-driven ionic wind for cooling, thrust and particle collection."
    },
    body: {
      ko: "전기유체역학 현상 중 하나인 이온풍은 움직이는 부품 없이 공기를 밀어낼 수 있어 냉각, 추력, 집진 분야에서 연구되고 있습니다. 우리는 전극 구조, 전원 종류, 다단 가속전극, 자계 인가 등 다양한 조건에서 이온풍속과 추력을 향상시키는 연구를 하고 있으며, 이를 플라즈마 기반 이온 추진 시스템으로 확장하고 있습니다.",
      en: "Ionic wind, an EHD phenomenon, moves air without moving parts and is studied for cooling, thrust and particle collection. We improve ionic-wind velocity and thrust under varied electrode geometries, power sources, multi-stage accelerating electrodes and applied magnetic fields, and extend these results toward plasma-based ion propulsion."
    },
    keywords: ["Ionic wind", "Corona discharge", "Ion propulsion", "Accelerating electrode"],
    figures: [
      { src: "ehd-mech.webp", cap: { ko: "이온풍 발생 메커니즘", en: "Ionic wind generation mechanism" } },
      { src: "ehd-setup.webp", cap: { ko: "다단 가속전극 이온풍속 향상 실험", en: "Multi-stage accelerating electrode setup" } }
    ]
  },
  {
    id: "sdbd-airfoil", category: "gas",
    title: { ko: "SDBD 플라즈마 기반 에어포일 유동 박리 완화", en: "Airfoil Flow-Separation Control with SDBD Plasma" },
    summary: {
      ko: "표면 유전체 장벽 방전(SDBD)의 이온풍으로 날개 표면의 박리를 늦춥니다.",
      en: "Delaying flow separation on airfoils with ionic wind from surface DBD actuators."
    },
    body: {
      ko: "비행 중 에어포일에서 일어나는 유동 박리는 공력 성능을 떨어뜨리고 진동과 소음을 일으킵니다. 표면 유전체 장벽 방전(SDBD)은 구조가 단순하면서도 유동을 제어할 수 있습니다. SDBD 이온풍은 경계층의 운동량을 키워 박리 지점을 지연시키며, 우리는 최적 방전 조건과 전극 부착 위치를 찾는 연구를 하고 있습니다. SDBD를 켜면 박리 지점이 뒤로 밀리면서 표면 유동이 다시 부착 상태로 돌아옵니다.",
      en: "Flow separation on airfoils degrades aerodynamic performance and causes vibration and noise. Surface dielectric barrier discharge (SDBD) can control the flow with a simple structure. Its ionic wind adds momentum to the boundary layer and delays separation; we search for optimal discharge conditions and electrode placement. With SDBD on, the separation point moves downstream and the surface flow reattaches."
    },
    keywords: ["SDBD", "Flow control", "Boundary layer", "Airfoil"],
    figures: [
      { src: "sdbd-off.webp", fit: "cover", cap: { ko: "SDBD Off 시 에어포일 표면 유동", en: "Surface flow with SDBD off" } },
      { src: "sdbd-on.webp", cap: { ko: "SDBD On 시 에어포일 표면 유동", en: "Surface flow with SDBD on" } },
      { src: "sdbd-device.webp", cap: { ko: "SDBD 유동 제어 장치", en: "SDBD flow-control device" } },
      { src: "sdbd-velocity.webp", cap: { ko: "SDBD 전극 형상별 이온 풍속", en: "Ionic wind velocity by electrode geometry" } },
      { src: "sdbd-mech.webp", cap: { ko: "SDBD 이온풍 발생 메커니즘", en: "SDBD ionic wind mechanism" } }
    ]
  },
  {
    id: "microplastic-esp", category: "gas",
    title: { ko: "미세플라스틱 정전 집진", en: "Electrostatic Precipitation of Microplastics" },
    summary: {
      ko: "대기 중 미세플라스틱을 DC 코로나와 VDBD로 하전시켜 모으고, 분해·업사이클링으로 연결합니다.",
      en: "Charging and collecting airborne microplastics with DC corona and VDBD, then linking them to degradation and upcycling."
    },
    body: {
      ko: "최근 해양뿐 아니라 대기에서도 미세플라스틱이 검출되고 있습니다. 미세플라스틱은 초미세·미세먼지와 물성이 달라 기존 집진 방식만으로는 한계가 있습니다. 우리는 DC 코로나 방전과 체적 유전체 장벽 방전(VDBD)을 하전부에 적용해 입자를 하전시키고 집진 거동을 비교합니다. 40~100 mesh 입자의 크기와 인가 전압에 따른 집진효율을 도출하고, 모은 입자는 플라즈마 분해·업사이클링 연구로 이어갑니다.",
      en: "Microplastics are now detected not only in the ocean but also in the air. Because their properties differ from fine dust, conventional collection has limits. We charge particles with DC corona and volume DBD (VDBD) chargers and compare their collection behaviour, derive collection efficiency versus particle size (40–100 mesh) and applied voltage, and feed the collected particles into plasma degradation and upcycling."
    },
    keywords: ["ESP", "VDBD", "Corona charging", "Upcycling"],
    figures: [
      { src: "mp-dbd.webp", fit: "cover", cap: { ko: "VDBD 입자 하전 장치", en: "VDBD particle charger" } },
      { src: "mp-corona.webp", cap: { ko: "DC 코로나 정전 집진 장치", en: "DC corona electrostatic precipitator" } },
      { src: "mp-eff.webp", cap: { ko: "입자 크기별 집진효율", en: "Collection efficiency by particle size" } },
      { src: "mp-particles.webp", cap: { ko: "집진된 미세플라스틱 입자", en: "Collected microplastic particles" } },
      { src: "mp-flow.webp", cap: { ko: "집진·분해 기반 업사이클링 흐름", en: "Collection–degradation–upcycling flow" } },
      { src: "mp-setup.webp", cap: { ko: "DBD를 이용한 집진 실험", en: "DBD-based collection experiment" } }
    ]
  },
  {
    id: "ozone", category: "gas",
    title: { ko: "오존 생성 및 공기 정화", en: "Ozone Generation & Air Purification" },
    summary: {
      ko: "비열 플라즈마로 만든 오존과 정전 탄소필터로 차량 실내 공기를 정화합니다.",
      en: "Purifying in-cabin air with plasma-generated ozone and electrostatic carbon filters."
    },
    body: {
      ko: "비열 플라즈마로 발생하는 오존(O₃)은 강한 산화력으로 오염물질 제거, 살균, 탈취에 널리 쓰입니다. 우리는 전극 구조에 따른 오존 발생량을 분석하고, 차량용 필터와 결합해 차량 내 공기를 정화하는 공기청정 장치와 정전 탄소필터 전기집진 기술을 연구했습니다.",
      en: "Ozone (O₃) produced by non-thermal plasma is a strong oxidant used for pollutant removal, sterilization and deodorization. We analysed ozone yield by electrode structure and developed in-vehicle air purifiers combining plasma with cabin filters, as well as electrostatic carbon-filter precipitation."
    },
    keywords: ["Ozone", "Corona", "Air purifier", "Carbon filter"],
    figures: [
      { src: "ozone-device.webp", cap: { ko: "오존을 이용한 공기정화 장치", en: "Ozone-based air purifier" } },
      { src: "ozone-graph.webp", cap: { ko: "전극 구조에 따른 오존 발생량", en: "Ozone yield by electrode structure" } },
      { src: "ozone-filter.webp", cap: { ko: "정전탄소 필터를 이용한 전기 집진", en: "Electrostatic carbon-filter precipitation" } },
      { src: "ozone-dust.webp", cap: { ko: "입자 크기별 집진량", en: "Collection by particle size" } }
    ]
  },
  {
    id: "electrolyzed-water", category: "liquid",
    title: { ko: "강전해수 및 수소 생성", en: "Electrolyzed Water & Hydrogen Generation" },
    summary: {
      ko: "수중 방전과 이온 분리로 강산성·강알칼리 전해수와 수소를 만듭니다.",
      en: "Producing strongly acidic/alkaline electrolyzed water and hydrogen by underwater discharge and ion separation."
    },
    body: {
      ko: "수중 방전에 의한 오존 발생과 수중 이온의 분리·집속을 이용한 전해수 제조 방법을 연구합니다. 이온 분리막을 갖춘 강전해수 발생장치를 설계하고, 인가 전압·전류에 따른 I–V 특성과 수소이온 생성량을 분석해 무공해 농산물 재배와 살균 등에 활용할 수 있는 기술을 개발합니다.",
      en: "We study ozone generation by underwater discharge and electrolyzed-water production by separating and concentrating ions in water. We design electrolyzed-water generators with ion membranes and analyse their I–V characteristics and hydrogen-ion yield for applications such as sterilization and eco-friendly agriculture."
    },
    keywords: ["Underwater discharge", "Electrolyzed water", "Hydrogen", "Ion membrane"],
    figures: [
      { src: "water-device.webp", cap: { ko: "강전해수 발생장치", en: "Electrolyzed-water generator" } },
      { src: "water-iv.webp", cap: { ko: "강전해수 발생장치 I–V 특성", en: "I–V characteristics" } },
      { src: "water-h.webp", cap: { ko: "수소이온 생성량", en: "Hydrogen-ion generation" } }
    ]
  },
  {
    id: "interface-breakdown", category: "liquid",
    title: { ko: "이종계면에서의 절연파괴", en: "Dielectric Breakdown at Heterogeneous Interfaces" },
    summary: {
      ko: "고체-고체, 기체-액체, 액체-고체 계면에서 절연파괴가 시작되고 퍼지는 과정을 관찰합니다.",
      en: "Observing how breakdown initiates and propagates at solid–solid, gas–liquid and liquid–solid interfaces."
    },
    body: {
      ko: "고체-고체 계면에서는 트래핑 효과로 공간전하가 쌓여 절연파괴가 일어납니다. 기체-액체 계면에서는 두 물질의 유전율 차이로 기포에서 선행 방전이 생기고 수중으로 절연파괴가 번집니다. 액체 속 고체 입자는 유전분극에 의한 유전영동 힘을 받아 전극에서부터 조금씩 쌓이고, 전극 사이에 브리지를 만들며 절연파괴로 이어집니다.",
      en: "At solid–solid interfaces, trapped space charge accumulates and leads to breakdown. At gas–liquid interfaces, the permittivity mismatch triggers pre-discharges in bubbles that spread into the liquid. In liquids, solid particles experience dielectrophoretic forces, gradually pile up from the electrodes and form bridges that cause breakdown."
    },
    keywords: ["Space charge", "Dielectrophoresis", "Bubble discharge", "Interface"],
    figures: [
      { src: "iface-ls2.webp", fit: "cover", cap: { ko: "액체-고체 계면: 15 kV, 300초 후 브리지 형성", en: "Liquid–solid: bridge after 300 s at 15 kV" } },
      { src: "iface-ls1.webp", cap: { ko: "액체-고체 계면: 15 kV, 30초", en: "Liquid–solid: 30 s at 15 kV" } },
      { src: "iface-gl.webp", cap: { ko: "기체-액체 계면", en: "Gas–liquid interface" } },
      { src: "iface-ss.webp", cap: { ko: "고체-고체 계면의 공간전하", en: "Space charge at a solid–solid interface" } }
    ]
  },
  {
    id: "oil-breakdown", category: "liquid",
    title: { ko: "절연유 내에서의 절연파괴", en: "Breakdown in Insulating Oil" },
    summary: {
      ko: "DC 고전계에서 변압기 절연유와 OF 케이블 절연유가 파괴되는 과정을 연구합니다.",
      en: "Studying breakdown of transformer and oil-filled-cable insulating oil under high DC fields."
    },
    body: {
      ko: "DC 고전계에 의한 변압기 절연유의 절연파괴 현상을 연구합니다. 절연유 속 침전극 주변에서 생긴 산소·수소 기포가 전계 방향으로 이동하고 팽창하면서 절연파괴를 유도합니다. OF(Oil-Filled) 케이블의 절연유에서도 고전계 환경에서 미세 기포가 생겨 절연파괴로 진전됩니다.",
      en: "We study breakdown of transformer oil under high DC fields. Oxygen and hydrogen bubbles formed around a needle electrode migrate along the field and expand, inducing breakdown. Micro-bubbles likewise form in the oil of oil-filled (OF) cables under high fields and progress to breakdown."
    },
    keywords: ["Transformer oil", "HVDC", "Bubble", "OF cable"],
    figures: [
      { src: "oil-spark.webp", fit: "cover", cap: { ko: "전계 방향으로 이동한 기포에 의한 절연파괴 유도", en: "Breakdown induced by bubbles moving along the field" } },
      { src: "oil-setup.webp", cap: { ko: "절연유 절연파괴 실험장치", en: "Oil breakdown test setup" } },
      { src: "oil-bubble.webp", cap: { ko: "침전극 주변 기포 거동", en: "Bubble behaviour around the needle" } }
    ]
  },
  {
    id: "hvdc-lifetime", category: "solid",
    title: { ko: "HVDC 고분자 절연재료의 수명예측", en: "Lifetime Prediction of HVDC Polymer Insulation" },
    summary: {
      ko: "열분석(TGA·DSC)과 비파괴 측정으로 고분자 절연재료의 활성화에너지와 수명을 예측합니다.",
      en: "Predicting activation energy and lifetime of polymer insulation from thermal analysis (TGA, DSC) and non-destructive measurements."
    },
    body: {
      ko: "열중량 분석(TGA)과 시차주사 열량분석(DSC)으로 산화유도시간(OIT)을 측정해 고분자 절연재료의 활성화에너지를 구하고 수명을 예측합니다. 또한 활성화에너지를 측정하지 않고도 FT-IR 흡수 스펙트럼, 체적·표면 저항률, 표면 접촉각(θ)으로 수명을 예측하는 기법을 연구합니다.",
      en: "We measure oxidation induction time (OIT) by thermogravimetric analysis (TGA) and differential scanning calorimetry (DSC) to obtain activation energies and predict lifetime. We also develop methods that predict lifetime without measuring activation energy, using FT-IR absorption spectra, volume/surface resistivity and surface contact angle (θ)."
    },
    keywords: ["HVDC", "TGA", "DSC", "OIT", "FT-IR", "Contact angle"],
    figures: [
      { src: "hvdc-tga.webp", cap: { ko: "열중량 분석(TGA)", en: "Thermogravimetric analysis (TGA)" } },
      { src: "hvdc-dsc.webp", cap: { ko: "시차주사 열량분석(DSC)", en: "Differential scanning calorimetry (DSC)" } },
      { src: "hvdc-res.webp", cap: { ko: "체적 및 표면 저항률 측정", en: "Volume & surface resistivity" } },
      { src: "hvdc-ftir.webp", cap: { ko: "FT-IR 흡수 스펙트럼 분석", en: "FT-IR absorption spectra" } },
      { src: "hvdc-angle.webp", cap: { ko: "표면 접촉각(θ) 측정", en: "Surface contact angle (θ)" } }
    ]
  },
  {
    id: "pd-electrical-tree", category: "solid",
    title: { ko: "부분방전 기반 전기트리 열화 진단 및 잔존수명 예측", en: "PD-based Electrical-Tree Diagnosis & Remaining-Life Prediction" },
    summary: {
      ko: "전기트리 개시부터 절연파괴까지의 부분방전을 HFCT로 계측하고, LSTM으로 잔존수명을 예측합니다.",
      en: "Measuring partial discharge with an HFCT from tree inception to breakdown, and predicting remaining life with LSTM."
    },
    body: {
      ko: "침-평판 전극 시편(침 곡률반경 3 μm, 갭 2 mm)에 AC 고전압을 인가해 전기트리를 발생시키고, 개시부터 절연파괴까지의 부분방전(PD)을 HFCT로 연속 계측합니다. PD 파형에서 rise time, Vmax, 에너지 등의 파라미터를 추출해 시계열 패턴으로 열화 단계를 구분하고, LSTM 기반 모델로 잔존수명을 예측합니다. 연속 웨이블릿 변환(CWT)을 이용한 노이즈 분리와 결함 인식, UHF 부분방전 모니터링 시스템 연구도 함께 진행합니다.",
      en: "We apply AC high voltage to needle–plane specimens (needle tip radius 3 μm, gap 2 mm) to grow electrical trees, and continuously measure partial discharges (PD) with an HFCT from inception to breakdown. Rise time, Vmax, energy and other parameters are extracted from PD waveforms to classify degradation stages as time-series patterns, and an LSTM model predicts the remaining life. We also work on CWT-based noise separation and defect recognition, and UHF PD monitoring systems."
    },
    keywords: ["Partial discharge", "Electrical tree", "HFCT", "LSTM", "CWT", "UHF"],
    figures: [
      { src: "pd-wave.webp", fit: "cover", cap: { ko: "실측 PD 펄스 파형", en: "Measured PD pulse waveform" } },
      { src: "pd-system.webp", cap: { ko: "PD 계측 시스템 구성", en: "PD measurement system" } },
      { src: "pd-needle.webp", cap: { ko: "침 전극 선단부", en: "Needle electrode tip" } },
      { src: "pd-param.webp", cap: { ko: "파형 파라미터 정의", en: "Waveform parameter definitions" } }
    ]
  }
];
