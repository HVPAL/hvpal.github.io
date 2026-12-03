# HVPAL 홈페이지

경북대학교 고전압 및 플라즈마 응용 연구실(HVPAL) 홈페이지입니다.
빌드 과정이 없는 정적 사이트라서 파일만 올리면 바로 동작합니다.
`index.html`을 더블클릭해서 컴퓨터에서 바로 열어볼 수도 있습니다.

---

## 1. 내용 수정하기 (대부분 여기만 보면 됩니다)

화면에 나오는 내용은 전부 `data/` 폴더에 들어 있습니다. HTML은 건드리지 않아도 됩니다.

| 파일 | 내용 |
| --- | --- |
| `data/lab.js` | 연구실 이름, 메인 문구, 소개글, 주소, 연락처, 교통편, 하단 링크 |
| `data/research.js` | 연구 분야 3개 분류와 세부 주제 10개 (설명, 키워드, 그림) |
| `data/people.js` | 교수님, 재학생(박사/석사/학부연구생), 졸업생 |
| `data/publications.js` | 논문 목록 |
| `data/projects.js` | 연구 과제 |
| `data/news.js` | 공지, 수상, 학회, 행사, 갤러리 사진 |
| `data/join.js` | 모집 안내 (`open: false`로 바꾸면 '모집중' 표시가 사라집니다) |

### 작성 규칙
- 한/영 텍스트는 `{ ko: "한국어", en: "English" }` 형태로 씁니다. 영어를 비워두면 한국어가 대신 나옵니다.
- 항목 사이에는 쉼표(`,`)가 있어야 합니다. 저장 후 화면이 하얗게 나오면 대부분 쉼표나 따옴표가 빠진 경우입니다.
- 새 논문이나 새 소식은 목록의 **맨 위**에 추가합니다.

### 자주 하는 작업
**새 구성원 추가** → `data/people.js`의 `HVPAL.members`에 한 줄 추가
```js
{ group: "ms", name: { ko: "홍길동", en: "Gildong Hong" }, since: "2027", topic: { ko: "이온풍 추진", en: "Ionic wind propulsion" }, email: "hong@knu.ac.kr" },
```
`group`은 `"phd"`(박사), `"ms"`(석사), `"ug"`(학부연구생) 중 하나입니다. 사진은 `assets/img/people/`에 넣고 `photo: "assets/img/people/hong.jpg"`를 추가합니다.

**졸업** → `members`에서 지우고 `HVPAL.alumni`에 추가합니다.

**논문 추가** → `data/publications.js` 맨 위에 추가
```js
{ year: 2027, tag: "plasma", title: "논문 제목", authors: "S. Seo, J.-G. Kim", venue: "IEEE Access", doi: "10.1109/ACCESS.2027.xxxxx" },
```

**소식/갤러리 추가** → 사진을 `assets/img/gallery/`에 넣고 `data/news.js` 맨 위에 추가
```js
{ date: "2027-03-02", type: "event", title: { ko: "2027 신입생 환영회", en: "Welcome party 2027" }, photos: ["assets/img/gallery/2027-welcome-1.jpg"] },
```

---

## 2. GitHub Pages로 공개하기 (처음 한 번만)

1. GitHub에 연구실 계정(예: `hvpal-knu`)을 만들고, 새 저장소(repository)를 만듭니다.
   - 저장소 이름을 `hvpal-knu.github.io`로 하면 주소가 `https://hvpal-knu.github.io`가 됩니다.
2. 이 폴더의 파일을 **모두** 저장소에 올립니다 (Add file → Upload files → 끌어다 놓기 → Commit).
   - `index.html`이 저장소 맨 위에 있어야 합니다.
3. 저장소의 **Settings → Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 정하고 Save.
4. 1~2분 뒤 주소로 들어가 확인합니다.

이후 수정은 GitHub 웹에서 `data/` 파일을 열고 연필(✏️) 아이콘으로 고친 뒤 **Commit changes**를 누르면 됩니다.

### hvpal.knu.ac.kr 주소 연결
지금 `hvpal.knu.ac.kr`은 학교 정보화본부가 관리하고, 학교 홈페이지 빌더 페이지(home.knu.ac.kr/HOME/hvpal)를 프레임으로 감싸서 보여주고 있습니다. 둘 중 하나를 정보화본부에 요청하면 됩니다.
- **(간단) 프레임/리다이렉트 대상 변경**: "hvpal.knu.ac.kr이 `https://hvpal-knu.github.io`를 가리키도록 바꿔달라"
- **(권장) DNS CNAME 설정**: `hvpal.knu.ac.kr CNAME hvpal-knu.github.io`로 등록 → GitHub Settings → Pages → Custom domain에 `hvpal.knu.ac.kr` 입력 → Enforce HTTPS 체크

---

## 3. 꼭 확인할 것 (2026.12 기준)

- [ ] **사진 옮기기**: 교수님 사진과 갤러리 사진은 아직 옛 홈페이지(home.knu.ac.kr) 주소를 그대로 불러옵니다. 옛 사이트가 없어지면 사진도 사라지니 `assets/img/gallery/`, `assets/img/people/`에 내려받아 경로를 바꿔주세요.
- [ ] **구성원 영문 이름**: 서승완 외 구성원의 영문 표기는 추정한 것입니다. 본인 표기로 고쳐주세요.
- [ ] **박사과정 6명 재학 여부**: 옛 홈페이지 명단을 그대로 옮겼습니다.
- [ ] **모집 안내 문구**(`data/join.js`): 지원 조건 문구는 초안입니다. 교수님께 확인을 받아주세요.
- [ ] **연구 과제**: 지원기관과 기간을 아는 대로 채워주세요.
- [ ] **논문**: 저자, 저널, DOI를 채우면 목록에 함께 표시됩니다. 전체 실적은 KNU 연구자 DB(61건)에서 확인할 수 있습니다.
- [ ] **연구실 메일 주소**: `lab.hvapl@gmail.com`(옛 사이트 표기 그대로)이 맞는지 확인해주세요.

---

## 폴더 구조
```
index.html            페이지 뼈대 (수정할 일 거의 없음)
data/                 ← 내용은 여기서 수정
assets/css/style.css  디자인 (색, 글꼴, 레이아웃)
assets/js/app.js      화면 구성과 페이지 이동
assets/js/plasma.js   메인 화면 플라즈마 애니메이션
assets/img/brand/     로고, 파비콘
assets/img/research/  연구 그림 (연구실 소개 PPT에서 추출)
```
