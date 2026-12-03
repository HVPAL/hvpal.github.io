/* HVPAL site — hash-routed static app (works on GitHub Pages and by opening index.html directly) */
(function () {
  var D = window.HVPAL;
  var lang = "ko";
  try { lang = localStorage.getItem("hvpal-lang") || lang; } catch (e) {}
  var qp = new URLSearchParams(location.search).get("lang");
  if (qp === "en" || qp === "ko") lang = qp;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(x) { if (x == null) return ""; if (typeof x === "string" || typeof x === "number") return String(x); return x[lang] != null ? x[lang] : (x.ko != null ? x.ko : ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function L(ko, en) { return lang === "en" ? en : ko; }
  var IMG = "assets/img/research/";

  var UI = {
    nav: [
      ["about", "연구실 소개", "About"], ["research", "연구 분야", "Research"], ["people", "구성원", "People"],
      ["publications", "논문", "Publications"], ["projects", "연구 과제", "Projects"], ["news", "소식", "News"],
      ["contact", "오시는 길", "Contact"], ["join", "모집", "Join"]
    ]
  };

  var ICON = {
    gas: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    liquid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/><path d="m11 11-2 4h3l-1 4"/></svg>',
    solid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="4" rx="1"/><rect x="5" y="8" width="14" height="3" rx="1"/><rect x="6" y="13" width="12" height="3" rx="1"/><path d="M12 16v6"/></svg>',
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    tel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
  };

  function arrow() { return '<span class="arr" aria-hidden="true">→</span>'; }
  function catOf(id) { return D.researchCategories.filter(function (c) { return c.id === id; })[0]; }
  function cnt(key) {
    return { research: D.research.length, publications: D.publications.length, projects: D.projects.length, alumni: D.alumni.length }[key];
  }

  /* ---------- shared parts ---------- */
  var destroyers = [];
  function mountPlasma(sel, mode) {
    var c = $(sel); if (c && window.HVPALPlasma) destroyers.push(window.HVPALPlasma.mount(c, { mode: mode }));
  }
  function pageHero(title, sub, crumbs) {
    var cr = '<a href="#home">Home</a>' + (crumbs || []).map(function (c) { return " / " + (c[1] ? '<a href="' + c[1] + '">' + esc(c[0]) + "</a>" : esc(c[0])); }).join("");
    return '<section class="page-hero"><canvas id="miniPlasma" aria-hidden="true"></canvas><div class="wrap"><div class="crumb">' + cr + "</div><h1>" + esc(title) + "</h1>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div></section>";
  }
  function rcard(r) {
    var c = catOf(r.category);
    return '<a class="rcard reveal" href="#r-' + r.id + '"><div class="thumb' + (r.figures[0].fit === "cover" ? "" : " contain") + '"><img loading="lazy" src="' + IMG + r.figures[0].src + '" alt="' + esc(t(r.figures[0].cap)) + '"></div><div class="body"><span class="chip ' + c.color + '">' + esc(t(c.title)) + "</span><h3>" + esc(t(r.title)) + "</h3><p>" + esc(t(r.summary)) + "</p></div></a>";
  }
  function newsThumb(n) {
    var p = n.photos && n.photos[0];
    return p ? '<img loading="lazy" src="' + esc(p) + '" alt="" onerror="this.remove()">' + (n.photos.length > 1 ? '<span class="n">+' + (n.photos.length - 1) + "</span>" : "") : '<span class="ph">HVPAL · ' + esc(t(D.newsTypes[n.type])) + "</span>";
  }
  function newsCard(n, i) {
    return '<button class="ncard reveal" data-news="' + i + '"><div class="thumb">' + newsThumb(n) + '</div><div class="body"><span class="type ' + n.type + '">' + esc(t(D.newsTypes[n.type])) + "</span><h3>" + esc(t(n.title)) + "</h3><time>" + n.date.replace(/-/g, ".") + "</time></div></button>";
  }

  /* ---------- pages ---------- */
  var pages = {};

  pages.home = function () {
    var lab = D.lab;
    var stats = lab.stats.map(function (s) { return '<div class="stat"><b data-count="' + cnt(s.key) + '">0</b><span>' + esc(t(s.label)) + "</span></div>"; }).join("");
    var cats = D.researchCategories.map(function (c) {
      var items = D.research.filter(function (r) { return r.category === c.id; });
      return '<a class="cat reveal ' + c.color + '" href="#research-' + c.id + '"><div class="ico">' + ICON[c.id] + "</div><h3>" + esc(t(c.title)) + "</h3><p>" + esc(t(c.desc)) + "</p><ul>" + items.map(function (r) { return "<li>" + esc(t(r.title)) + "</li>"; }).join("") + "</ul></a>";
    }).join("");
    var feat = ["plastic-degradation", "microplastic-esp", "sdbd-airfoil", "ehd", "oil-breakdown", "pd-electrical-tree"];
    var rc = feat.map(function (id) { return D.research.filter(function (r) { return r.id === id; })[0]; }).filter(Boolean).map(rcard).join("");
    var notices = D.news.slice(0, 5).map(function (n, i) {
      return '<button class="nrow" data-news="' + i + '"><time>' + n.date.replace(/-/g, ".") + '</time><span class="t">' + (n.pin ? '<span class="pin">●</span>' : "") + esc(t(n.title)) + '</span><span class="type ' + n.type + '">' + esc(t(D.newsTypes[n.type])) + "</span></button>";
    }).join("");
    var gal = D.news.map(function (n, i) { return [n, i]; }).filter(function (x) { return x[0].photos && x[0].photos.length; }).slice(0, 6).map(function (x) {
      return '<button data-news="' + x[1] + '" aria-label="' + esc(t(x[0].title)) + '"><img loading="lazy" src="' + esc(x[0].photos[0]) + '" alt="" onerror="this.parentNode.style.display=\'none\'"><span>' + esc(t(x[0].title)) + "</span></button>";
    }).join("");
    var j = D.join;
    return '<section class="hero"><canvas id="heroPlasma" aria-hidden="true"></canvas><div class="wrap"><div class="hero-text">' +
      '<div class="kicker">High Voltage &amp; Plasma Application Lab · KNU</div>' +
      "<h1>" + t(lab.heroTitle) + '</h1><p class="lead">' + esc(t(lab.heroLead)) + '</p><div class="btns"><a class="btn btn-bolt" href="#research">' + L("연구 분야 보기", "Explore research") + arrow() + '</a><a class="btn btn-ghost" href="#join">' + L("대학원생·학부연구생 모집", "Join the lab") + "</a></div></div></div></section>" +
      '<div class="stats"><div class="wrap"><div class="stats-card">' + stats + "</div></div></div>" +
      '<section class="block"><div class="wrap"><div class="about-grid"><div class="reveal"><div class="eyebrow">About HVPAL</div><h2 style="font-size:clamp(26px,3vw,36px);letter-spacing:-.02em;line-height:1.3;margin:10px 0 18px">' + L("방전 현상을 이해하고,<br>공학의 언어로 바꿉니다", "Understanding discharge,<br>turning it into engineering") + '</h2><p class="big">' + esc(t(lab.overview)) + '</p><a class="btn btn-line" href="#about">' + L("연구실 소개", "About the lab") + arrow() + '</a></div><div class="about-figure reveal"><img src="' + IMG + 'mp-dbd.webp" alt="' + L("VDBD 입자 하전 장치에서 발생한 보라색 방전", "Purple discharge in a VDBD particle charger") + '"><span class="tag">' + L("VDBD 입자 하전 장치", "VDBD particle charger") + "</span></div></div></div></section>" +
      '<section class="block soft"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Research Areas</div><h2>' + L("기체 · 액체 · 고체, 세 가지 방전 무대", "Three arenas of discharge: gas, liquid, solid") + '</h2></div><a class="more" href="#research">' + L("전체 연구 분야", "All research") + " →</a></div><div class=\"cats\">" + cats + "</div></div></section>" +
      '<section class="block"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Highlights</div><h2>' + L("지금 진행 중인 연구", "What we are working on") + '</h2></div><a class="more" href="#research">' + L("10개 주제 모두 보기", "See all 10 topics") + " →</a></div><div class=\"rgrid\">" + rc + "</div></div></section>" +
      '<section class="block soft"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">News</div><h2>' + L("연구실 소식", "Lab news") + '</h2></div><a class="more" href="#news">' + L("전체 소식", "All news") + ' →</a></div><div class="home-news"><div class="nlist">' + notices + '</div><div class="gal-strip">' + gal + "</div></div></div></section>" +
      (j.open ? '<section class="block"><div class="wrap"><div class="cta reveal"><div><div class="kicker">' + L("모집 중", "Now recruiting") + "</div><h2>" + esc(t(j.headline)) + "</h2><p>" + esc(t(j.intro)) + '</p></div><a class="btn btn-bolt" href="#join">' + L("모집 안내 보기", "How to apply") + arrow() + "</a></div></div></section>" : "");
  };

  pages.about = function () {
    var lab = D.lab;
    var methods = [
      [L("고전압 전원", "High-voltage sources"), L("DC · AC · 고반복 바이폴라 펄스 전원", "DC, AC and high-repetition bipolar pulse supplies")],
      [L("방전 계측", "Discharge diagnostics"), L("고속 오실로스코프, HFCT·UHF 부분방전 계측, 전압·전류·전력 측정", "High-speed oscilloscopes, HFCT/UHF partial-discharge sensing, V–I–P measurement")],
      [L("재료 분석", "Material analysis"), L("FT-IR, SEM, TGA, DSC, 체적·표면 저항률, 표면 접촉각", "FT-IR, SEM, TGA, DSC, volume/surface resistivity, contact angle")],
      [L("유동·입자", "Flow & particles"), L("이온 풍속 측정, 파티클 카운터, 오존 농도 측정, 유동 가시화", "Ionic-wind anemometry, particle counters, ozone monitors, flow visualization")],
      [L("데이터·AI", "Data & AI"), L("PD 파형 파라미터 추출, 웨이블릿 변환, LSTM 기반 수명예측", "PD waveform features, wavelet transforms, LSTM life prediction")]
    ];
    return pageHero(L("연구실 소개", "About HVPAL"), t(lab.university), [[L("연구실 소개", "About")]]) +
      '<section class="block"><div class="wrap"><div class="about-grid"><div class="reveal"><div class="eyebrow">Mission</div><h2 style="font-size:clamp(24px,2.6vw,32px);letter-spacing:-.02em;line-height:1.35;margin:10px 0 18px">' + esc(t(lab.name)) + '</h2><p class="big">' + esc(t(lab.overview)) + '</p><div class="btns"><a class="btn btn-line" href="#people">' + L("지도교수 소개", "Meet the professor") + arrow() + '</a><a class="btn btn-line" href="#publications">' + L("논문 실적", "Publications") + arrow() + '</a></div></div><div class="about-figure reveal"><img src="' + IMG + 'oil-spark.webp" alt="' + L("절연유 속 침전극에서 발생한 방전", "Discharge at a needle electrode in insulating oil") + '"><span class="tag">' + L("절연유 내 침전극 방전", "Needle discharge in insulating oil") + "</span></div></div></div></section>" +
      '<section class="block soft"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Research Areas</div><h2>' + L("연구 영역", "Research areas") + '</h2></div></div><div class="cats">' +
      D.researchCategories.map(function (c) { return '<a class="cat reveal ' + c.color + '" href="#research-' + c.id + '"><div class="ico">' + ICON[c.id] + "</div><h3>" + esc(t(c.title)) + "</h3><p>" + esc(t(c.desc)) + "</p></a>"; }).join("") +
      '</div></div></section><section class="block"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Methods &amp; Facilities</div><h2>' + L("연구 방법과 장비", "Methods & facilities") + "</h2><p>" + L("장치 설계부터 방전 생성, 계측, 재료 분석, 데이터 기반 예측까지 연구실 안에서 직접 수행합니다.", "From device design and discharge generation to diagnostics, material analysis and data-driven prediction — all in-house.") + '</p></div></div><div class="mgrid">' +
      methods.map(function (m, i) { return '<div class="member reveal"><div class="avatar" style="background:linear-gradient(140deg,' + ["#0b1f4d,#7b4dff", "#1f56d8,#2e7bff", "#ff7a1a,#ffb020", "#0f7a55,#2fbf8a", "#142c6b,#b38bff"][i] + ');font-size:15px;font-family:var(--mono)">0' + (i + 1) + "</div><div><h3>" + esc(m[0]) + "</h3><p>" + esc(m[1]) + "</p></div></div>"; }).join("") +
      "</div></div></section>";
  };

  pages.research = function (arg, q) {
    if (arg) return researchDetail(arg);
    var cat = q.get("cat") || "all";
    var f = '<div class="filters" role="tablist">' + [["all", L("전체", "All"), D.research.length]].concat(D.researchCategories.map(function (c) { return [c.id, t(c.title), D.research.filter(function (r) { return r.category === c.id; }).length]; })).map(function (x) {
      return '<button role="tab" data-cat="' + x[0] + '" class="' + (cat === x[0] ? "on" : "") + '">' + esc(x[1]) + '<span class="count">' + x[2] + "</span></button>";
    }).join("") + "</div>";
    var groups = D.researchCategories.filter(function (c) { return cat === "all" || c.id === cat; }).map(function (c) {
      return '<div class="group-title" style="margin-top:44px"><span class="chip ' + c.color + '">' + esc(t(c.title)) + '</span></div><p style="color:var(--ink-2);margin:-8px 0 22px">' + esc(t(c.desc)) + '</p><div class="rgrid">' + D.research.filter(function (r) { return r.category === c.id; }).map(rcard).join("") + "</div>";
    }).join("");
    return pageHero(L("연구 분야", "Research"), L("고전압 방전과 플라즈마, 전기유체역학을 이용한 10개 세부 연구", "Ten research topics built on high-voltage discharge, plasma and electrohydrodynamics"), [[L("연구 분야", "Research")]]) +
      '<section class="block" style="padding-top:48px"><div class="wrap">' + f + groups + "</div></section>";
  };

  function researchDetail(id) {
    var r = D.research.filter(function (x) { return x.id === id; })[0];
    if (!r) return pages.notfound();
    var c = catOf(r.category);
    var rel = D.publications.filter(function (p) {
      var map = { "plastic-degradation": "plasma", "ehd": "ehd", "sdbd-airfoil": "ehd", "microplastic-esp": "esp", "ozone": "esp", "hvdc-lifetime": "insulation", "pd-electrical-tree": "insulation", "oil-breakdown": "insulation", "interface-breakdown": "insulation" };
      return p.tag === map[r.id];
    }).slice(0, 5);
    var figs = r.figures.map(function (f, i) { return '<figure data-lb="' + i + '"><img loading="lazy" src="' + IMG + f.src + '" alt="' + esc(t(f.cap)) + '"><figcaption>' + esc(t(f.cap)) + "</figcaption></figure>"; }).join("");
    var others = D.research.map(function (x) { return '<li><a class="' + (x.id === r.id ? "cur" : "") + '" href="#r-' + x.id + '">' + esc(t(x.title)) + "</a></li>"; }).join("");
    return pageHero(t(r.title), t(r.summary), [[L("연구 분야", "Research"), "#research"], [t(c.title), "#research-" + c.id]]) +
      '<section class="block" style="padding-top:56px"><div class="wrap"><div class="detail"><div><span class="chip ' + c.color + '">' + esc(t(c.title)) + '</span><div class="prose" style="margin-top:16px"><p>' + esc(t(r.body)) + '</p></div><div class="kw">' + r.keywords.map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("") + '</div><div class="figs" id="figs">' + figs + '</div></div><aside class="side">' +
      (rel.length ? '<div class="box"><h4>' + L("관련 논문", "Related papers") + '</h4><ul class="pubs">' + rel.map(function (p) { return "<li>" + p.year + " · " + esc(p.title) + "</li>"; }).join("") + '</ul><p style="margin:12px 0 0"><a href="#publications-' + rel[0].tag + '">' + L("더 보기", "More") + " →</a></p></div>" : "") +
      '<div class="box"><h4>' + L("다른 연구", "Other topics") + "</h4><ul>" + others + "</ul></div></aside></div></div></section>";
  }

  pages.people = function () {
    var p = D.professor;
    var groups = [["phd", L("박사과정", "Ph.D. Students")], ["ms", L("석사과정", "M.S. Students")], ["ug", L("학부연구생", "Undergraduate Researchers")]];
    var g = groups.map(function (gr) {
      var list = D.members.filter(function (m) { return m.group === gr[0]; });
      var cards = list.map(function (m) {
        var nm = t(m.name), alt = lang === "en" ? m.name.ko : m.name.en;
        var ini = (lang === "en" ? (m.name.en || "").split(" ").map(function (s) { return s[0]; }).join("") : (m.name.ko || "").slice(-2)) || "?";
        return '<div class="member reveal"><div class="avatar">' + (m.photo ? '<img src="' + esc(m.photo) + '" alt="">' : esc(ini)) + '</div><div><span class="role">' + esc(gr[1]) + (m.since ? " · " + esc(m.since) : "") + "</span><h3>" + esc(nm) + "<small>" + esc(alt || "") + "</small></h3>" +
          (m.topic ? "<p>" + esc(t(m.topic)) + "</p>" : "") + (m.affil ? '<p class="affil">' + esc(t(m.affil)) + "</p>" : "") +
          (m.email ? '<p><a class="mail" href="mailto:' + esc(m.email) + '">' + esc(m.email) + "</a></p>" : "") + (m.note ? '<span class="note">' + esc(t(m.note)) + "</span>" : "") + "</div></div>";
      }).join("");
      if (!list.length) cards = '<div class="empty-slot">' + L("함께할 " + gr[1] + "을(를) 모집하고 있습니다. ", "We are looking for " + gr[1].toLowerCase() + ". ") + '<a href="#join">' + L("모집 안내", "How to join") + " →</a></div>";
      return '<h2 class="group-title">' + esc(gr[1]) + ' <span class="n">' + list.length + "</span></h2><div class=\"mgrid\">" + cards + "</div>";
    }).join("");
    var al = D.alumni.map(function (a) { return '<div class="alum"><span><b>' + esc(t(a.name)) + "</b>" + (a.degree ? '<span class="deg">' + esc(a.degree) + "</span>" : "") + '</span><span class="now">' + esc(t(a.now)) + "</span></div>"; }).join("");
    return pageHero(L("구성원", "People"), L("HVPAL을 이끄는 사람들", "The people behind HVPAL"), [[L("구성원", "People")]]) +
      '<section class="block" style="padding-top:56px"><div class="wrap"><div class="prof reveal"><div class="photo"><img src="' + esc(p.photo) + '" alt="' + esc(t(p.name)) + '" onerror="this.remove()"></div><div><div class="eyebrow">Principal Investigator</div><h2 style="margin-top:6px">' + esc(t(p.name)) + "<small>" + esc(t(p.title)) + '</small></h2><p class="dept">' + esc(t(p.dept)) + '</p><div class="meta"><span><b>Office</b>' + esc(t(p.office)) + '</span><span><b>Tel</b><a href="tel:' + p.tel.replace(/[^+\d]/g, "") + '">' + esc(p.tel) + '</a></span><span><b>Email</b><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></span></div><div class="cols2"><div><h4>Research Interests</h4><ul class="dots">' + (p.interests[lang] || p.interests.ko).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div><div><h4>" + L("학력 · 경력", "Education & Career") + '</h4><ul class="tl">' +
      p.career.concat(p.education).map(function (c) { return "<li><span>" + esc(c.year) + "</span><span>" + esc(t(c.text)) + "</span></li>"; }).join("") + "</ul></div></div></div></div>" + (p.poster ? '<figure class="poster reveal" id="profPoster"><img loading="lazy" src="' + esc(p.poster.src) + '" alt="' + esc(t(p.name) + ' ' + t(p.title) + ' ' + L('소개 그림', 'illustration')) + '"><figcaption><span class="eyebrow">' + L('교수님 소개', 'About the professor') + '</span><b>' + esc(t(p.poster.cap)) + '</b><span>' + L('그림을 누르면 크게 볼 수 있습니다.', 'Click to enlarge.') + '</span></figcaption></figure>' : '') + g +
      '<h2 class="group-title">' + L("졸업생", "Alumni") + ' <span class="n">' + D.alumni.length + '</span></h2><div class="agrid">' + al + "</div></div></section>";
  };

  pages.publications = function (arg, q) {
    var years = D.publications.map(function (p) { return p.year; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return b - a; });
    var tags = Object.keys(D.pubTags);
    var tag = q.get("tag") || "all";
    return pageHero(L("논문", "Publications"), L("학술지 및 학술대회 논문", "Journal and conference papers"), [[L("논문", "Publications")]]) +
      '<section class="block" style="padding-top:48px"><div class="wrap"><div class="toolbar"><label class="search">' + ICON.search + '<input id="pq" type="search" placeholder="' + L("제목·저널·키워드 검색 (예: DBD, 이온풍, partial discharge)", "Search title, venue, keyword (e.g. DBD, ionic wind)") + '" aria-label="search"></label><select id="py" aria-label="year"><option value="all">' + L("전체 연도", "All years") + "</option>" + years.map(function (y) { return "<option>" + y + "</option>"; }).join("") + '</select></div><div class="filters" id="ptags">' +
      [["all", L("전체", "All")]].concat(tags.map(function (k) { return [k, t(D.pubTags[k])]; })).map(function (x) { return '<button data-tag="' + x[0] + '" class="' + (x[0] === tag ? "on" : "") + '">' + esc(x[1]) + "</button>"; }).join("") +
      '</div><div class="result-n" id="pn"></div><div id="plist"></div><p style="margin-top:36px;color:var(--ink-3);font-size:14px">' + L("전체 연구 실적은 ", "The full record is available on the ") + '<a href="https://research.knu.ac.kr/en/persons/jingyu-kim/" target="_blank" rel="noopener">' + L("KNU 연구자 DB", "KNU Research Portal") + "</a>" + L("에서도 확인할 수 있습니다.", ".") + "</p></div></section>";
  };
  function renderPubs() {
    var qv = ($("#pq").value || "").trim().toLowerCase(), yv = $("#py").value, tv = ($("#ptags .on") || {}).dataset.tag || "all";
    var list = D.publications.filter(function (p) {
      if (yv !== "all" && String(p.year) !== yv) return false;
      if (tv !== "all" && p.tag !== tv) return false;
      if (qv && (p.title + " " + (p.venue || "") + " " + (p.authors || "") + " " + t(D.pubTags[p.tag])).toLowerCase().indexOf(qv) < 0) return false;
      return true;
    });
    $("#pn").textContent = L("총 " + list.length + "편", list.length + " paper" + (list.length === 1 ? "" : "s"));
    var hl = function (s) { s = esc(s); if (!qv) return s; var i = s.toLowerCase().indexOf(esc(qv)); return i < 0 ? s : s.slice(0, i) + "<mark>" + s.slice(i, i + esc(qv).length) + "</mark>" + s.slice(i + esc(qv).length); };
    var html = "", cur = null, total = D.publications.length;
    list.forEach(function (p) {
      if (p.year !== cur) { cur = p.year; html += '<div class="year-h">' + p.year + "<span>" + list.filter(function (x) { return x.year === p.year; }).length + "</span></div>"; }
      var no = total - D.publications.indexOf(p);
      html += '<div class="pub"><span class="no">[' + no + ']</span><div><div class="t">' + hl(p.title) + "</div>" + (p.authors ? '<div style="font-size:14px;color:var(--ink-2)">' + esc(p.authors) + "</div>" : "") + (p.venue || p.doi ? '<div class="v">' + hl(p.venue || "") + (p.doi ? '<a href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener">DOI</a>' : "") + "</div>" : "") + '</div><span class="chip ' + p.tag + '">' + esc(t(D.pubTags[p.tag])) + "</span></div>";
    });
    $("#plist").innerHTML = html || '<p style="color:var(--ink-3)">' + L("검색 결과가 없습니다.", "No results.") + "</p>";
  }

  pages.projects = function () {
    var ong = D.projects.filter(function (p) { return p.status === "ongoing"; }), done = D.projects.filter(function (p) { return p.status !== "ongoing"; });
    var row = function (p) {
      return '<div class="proj reveal"><span class="st ' + p.status + '">' + (p.status === "ongoing" ? L("진행 중", "Ongoing") : L("완료", "Completed")) + "</span><div><h3>" + esc(t(p.title)) + '</h3><div class="sub"><span class="chip ' + p.tag + '">' + esc(t(D.pubTags[p.tag])) + "</span>" + (p.agency ? "<span>" + esc(t(p.agency)) + "</span>" : "") + (p.period ? '<span style="font-family:var(--mono);font-size:13px">' + esc(p.period) + "</span>" : "") + "</div></div></div>";
    };
    return pageHero(L("연구 과제", "Projects"), L("정부·산업체 지원 연구 과제", "Government- and industry-funded projects"), [[L("연구 과제", "Projects")]]) +
      '<section class="block" style="padding-top:40px"><div class="wrap"><h2 class="group-title">' + L("진행 중인 과제", "Ongoing") + ' <span class="n">' + ong.length + "</span></h2>" + ong.map(row).join("") +
      '<h2 class="group-title">' + L("완료된 과제", "Completed") + ' <span class="n">' + done.length + "</span></h2>" + done.map(row).join("") + "</div></section>";
  };

  pages.news = function (arg, q) {
    var type = q.get("type") || "all";
    var types = Object.keys(D.newsTypes);
    return pageHero(L("소식", "News"), L("공지사항, 수상, 학회 참석, 연구실 행사", "Notices, awards, conferences and lab events"), [[L("소식", "News")]]) +
      '<section class="block" style="padding-top:48px"><div class="wrap"><div class="filters" id="ntypes">' +
      [["all", L("전체", "All")]].concat(types.map(function (k) { return [k, t(D.newsTypes[k])]; })).map(function (x) { return '<button data-type="' + x[0] + '" class="' + (x[0] === type ? "on" : "") + '">' + esc(x[1]) + '<span class="count">' + (x[0] === "all" ? D.news.length : D.news.filter(function (n) { return n.type === x[0]; }).length) + "</span></button>"; }).join("") +
      '</div><div class="ngrid" id="ngrid"></div></div></section>';
  };
  function renderNews() {
    var tv = ($("#ntypes .on") || {}).dataset.type || "all";
    $("#ngrid").innerHTML = D.news.map(function (n, i) { return [n, i]; }).filter(function (x) { return tv === "all" || x[0].type === tv; }).map(function (x) { return newsCard(x[0], x[1]); }).join("");
    reveal();
  }

  pages.contact = function () {
    var c = D.lab.contact;
    return pageHero(L("오시는 길", "Contact"), t(c.address), [[L("오시는 길", "Contact")]]) +
      '<section class="block" style="padding-top:56px"><div class="wrap"><div class="contact-grid"><div class="infobox reveal"><h3>' + L("연락처", "Get in touch") + "</h3>" +
      '<div class="info-row"><span class="i">' + ICON.pin + "</span><div><small>" + L("주소", "Address") + "</small>" + esc(t(c.address)) + "</div></div>" +
      '<div class="info-row"><span class="i">' + ICON.tel + "</span><div><small>" + L("전화 (연구실)", "Phone (Lab)") + '</small><a href="tel:' + c.tel.replace(/[^+\d]/g, "") + '">' + esc(c.tel) + "</a></div></div>" +
      '<div class="info-row"><span class="i">' + ICON.mail + "</span><div><small>" + L("이메일", "Email") + '</small><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a> · " + L("교수님 ", "Prof. ") + '<a href="mailto:' + esc(c.professorEmail) + '">' + esc(c.professorEmail) + "</a></div></div>" +
      '<div class="maplinks"><a class="btn btn-line" href="' + c.maps.naver + '" target="_blank" rel="noopener">' + L("네이버 지도", "Naver Map") + '</a><a class="btn btn-line" href="' + c.maps.kakao + '" target="_blank" rel="noopener">' + L("카카오맵", "Kakao Map") + '</a><a class="btn btn-line" href="' + c.maps.google + '" target="_blank" rel="noopener">Google Maps</a></div>' +
      '<div class="map-art"><b>' + L("경북대학교 IT대학 3호관 403호", "KNU IT-3 Building, Room 403") + "</b><span>" + L("북문에서 도보 약 5분 · 대학로 80", "About 5 min walk from the North Gate · 80 Daehak-ro") + '</span></div></div><div class="infobox reveal"><h3>' + L("대중교통", "Getting here") + '</h3><table class="dir"><thead><tr><th>' + L("출발", "From") + "</th><th>" + L("버스", "Bus") + "</th><th>" + L("택시", "Taxi") + "</th></tr></thead><tbody>" +
      c.directions.map(function (d) { return "<tr><td><b>" + esc(t(d.from)) + "</b></td><td>" + esc(d.bus) + "</td><td>" + esc(t(d.taxi)) + "</td></tr>"; }).join("") + "</tbody></table></div></div></div></section>";
  };

  pages.join = function () {
    var j = D.join;
    return pageHero(L("모집 안내", "Join us"), t(j.headline), [[L("모집", "Join")]]) +
      '<section class="block" style="padding-top:56px"><div class="wrap"><p style="font-size:18px;color:var(--ink-2);max-width:820px;margin:0 0 36px">' + esc(t(j.intro)) + '</p><div class="positions">' +
      j.positions.map(function (p, i) { return '<div class="cat reveal ' + (i ? "orange" : "violet") + '"><div class="ico">' + (i ? ICON.solid : ICON.gas) + "</div><h3>" + esc(t(p.title)) + "</h3><p>" + esc(t(p.desc)) + "</p></div>"; }).join("") +
      '</div><div class="contact-grid"><div class="infobox reveal"><h3>' + L("이런 분을 찾습니다", "Who we are looking for") + '</h3><ul class="dots">' + j.skills[lang].map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul></div><div class="infobox reveal"><h3>' + L("지원 방법", "How to apply") + '</h3><p style="color:var(--ink-2);margin-top:0">' + esc(t(j.howto)) + '</p><div class="btns"><a class="btn btn-bolt" href="mailto:' + esc(D.lab.contact.professorEmail) + "?subject=" + encodeURIComponent(L("[HVPAL] 연구실 지원 문의", "[HVPAL] Application inquiry")) + '">' + L("교수님께 메일 보내기", "Email the professor") + arrow() + '</a><a class="btn btn-line" href="#research">' + L("연구 분야 먼저 보기", "Browse research first") + "</a></div></div></div></div></section>";
  };

  pages.notfound = function () {
    return pageHero(L("페이지를 찾을 수 없습니다", "Page not found"), "", []) + '<section class="block"><div class="wrap"><a class="btn btn-line" href="#home">' + L("홈으로", "Home") + "</a></div></section>";
  };

  /* ---------- chrome ---------- */
  function renderNav(route) {
    $("#nav").innerHTML = UI.nav.map(function (n) {
      return '<a href="#' + n[0] + '" class="' + (route === n[0] ? "active" : "") + '">' + L(n[1], n[2]) + (n[0] === "join" && D.join.open ? '<span class="badge">' + L("모집중", "Open") + "</span>" : "") + "</a>";
    }).join("");
    $$(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
  }
  function renderFooter() {
    var c = D.lab.contact;
    $("#footer").innerHTML = '<div class="wrap"><div class="foot"><div><img src="assets/img/brand/logo-full-900.png" alt="HVPAL"><p style="margin:0">' + esc(t(D.lab.name)) + "<br>" + esc(t(D.lab.university)) + "</p></div><div><h4>Contact</h4><ul><li>" + esc(t(c.address)) + '</li><li>Tel. <a href="tel:' + c.tel.replace(/[^+\d]/g, "") + '">' + esc(c.tel) + '</a></li><li>Mail. <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li></ul></div><div><h4>Links</h4><ul>" +
      D.lab.links.map(function (l) { return '<li><a href="' + l.url + '" target="_blank" rel="noopener">' + esc(t(l.label)) + "</a></li>"; }).join("") +
      '</ul></div></div><div class="copy"><span>© ' + new Date().getFullYear() + " HVPAL, Kyungpook National University. All rights reserved.</span><span>" + L("마지막 업데이트", "Last updated") + " 2026.12</span></div></div>";
  }

  /* ---------- interactions ---------- */
  function reveal() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  function countUp() {
    $$("[data-count]").forEach(function (el) {
      var target = +el.dataset.count, start = performance.now(), dur = 1100;
      (function step(now) { var k = Math.min(1, (now - start) / dur); el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(start);
    });
  }

  var lb = { items: [], i: 0 };
  function openLB(items, i) {
    lb.items = items; lb.i = i; var box = $("#lightbox"); box.hidden = false; showLB(); $(".lb-close", box).focus();
    document.body.style.overflow = "hidden";
  }
  function showLB() { var it = lb.items[lb.i]; var box = $("#lightbox"); $("img", box).src = it.src; $("img", box).alt = it.cap || ""; $("figcaption", box).textContent = it.cap || ""; $(".lb-prev", box).style.display = $(".lb-next", box).style.display = lb.items.length > 1 ? "" : "none"; }
  function closeLB() { $("#lightbox").hidden = true; if (!$(".modal:not([hidden])")) document.body.style.overflow = ""; }

  function openNews(i) {
    var n = D.news[i]; if (!n) return;
    var m = $("#newsModal");
    if (!m) { m = document.createElement("div"); m.className = "modal"; m.id = "newsModal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); document.body.appendChild(m); }
    m.innerHTML = '<div class="card"><div class="head"><div><span class="type ' + n.type + '">' + esc(t(D.newsTypes[n.type])) + '</span> <time style="font-family:var(--mono);font-size:13px;color:var(--ink-3);margin-left:6px">' + n.date.replace(/-/g, ".") + "</time><h3>" + esc(t(n.title)) + '</h3></div><button class="x" aria-label="close">×</button></div><div class="content">' + (n.body ? "<p>" + esc(t(n.body)) + "</p>" : "") +
      (n.photos && n.photos.length ? '<div class="photos">' + n.photos.map(function (p, k) { return '<button data-ph="' + k + '"><img src="' + esc(p) + '" alt="" onerror="this.parentNode.remove()"></button>'; }).join("") + "</div>" : "") + "</div></div>";
    m.hidden = false; document.body.style.overflow = "hidden"; $(".x", m).focus();
    m.onclick = function (e) {
      if (e.target === m || e.target.closest(".x")) { m.hidden = true; document.body.style.overflow = ""; return; }
      var b = e.target.closest("[data-ph]"); if (b) openLB(n.photos.map(function (p) { return { src: p, cap: t(n.title) }; }), +b.dataset.ph);
    };
  }

  document.addEventListener("click", function (e) {
    var pp = e.target.closest("#profPoster"); if (pp) { openLB([{ src: D.professor.poster.src, cap: t(D.professor.poster.cap) }], 0); return; }
    var nb = e.target.closest("[data-news]"); if (nb) { openNews(+nb.dataset.news); return; }
    var fg = e.target.closest("#figs figure"); if (fg) {
      var id = parse().arg; var r = D.research.filter(function (x) { return x.id === id; })[0];
      openLB(r.figures.map(function (f) { return { src: IMG + f.src, cap: t(f.cap) }; }), +fg.dataset.lb); return;
    }
    var cb = e.target.closest("[data-cat]"); if (cb) { location.hash = "#research" + (cb.dataset.cat === "all" ? "" : "-" + cb.dataset.cat); return; }
    var tb = e.target.closest("#ptags button"); if (tb) { $$("#ptags button").forEach(function (b) { b.classList.toggle("on", b === tb); }); renderPubs(); return; }
    var ty = e.target.closest("#ntypes button"); if (ty) { $$("#ntypes button").forEach(function (b) { b.classList.toggle("on", b === ty); }); renderNews(); return; }
    var lg = e.target.closest(".lang button"); if (lg) { setLang(lg.dataset.lang); return; }
    if (e.target.closest(".nav a")) document.body.classList.remove("menu-open");
  });
  $("#menuBtn").addEventListener("click", function () { var o = document.body.classList.toggle("menu-open"); this.setAttribute("aria-expanded", o); });
  $("#lightbox").addEventListener("click", function (e) {
    if (e.target.closest(".lb-close") || e.target === this) closeLB();
    else if (e.target.closest(".lb-prev")) { lb.i = (lb.i - 1 + lb.items.length) % lb.items.length; showLB(); }
    else if (e.target.closest(".lb-next")) { lb.i = (lb.i + 1) % lb.items.length; showLB(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!$("#lightbox").hidden) {
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") { lb.i = (lb.i - 1 + lb.items.length) % lb.items.length; showLB(); }
      if (e.key === "ArrowRight") { lb.i = (lb.i + 1) % lb.items.length; showLB(); }
      return;
    }
    var m = $(".modal:not([hidden])"); if (m && e.key === "Escape") { m.hidden = true; document.body.style.overflow = ""; }
  });
  window.addEventListener("scroll", function () { $(".site-header").classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  function setLang(l) {
    lang = l; try { localStorage.setItem("hvpal-lang", l); } catch (e) {}
    document.documentElement.lang = l; render(true);
  }

  /* ---------- router ---------- */
  function parse() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, "")), m;
    var q = new URLSearchParams();
    if (!h || h === "home") return { route: "home", q: q };
    if ((m = h.match(/^r-(.+)$/)) || (m = h.match(/^research\/(.+)$/))) return { route: "research", arg: m[1], q: q };
    if ((m = h.match(/^research-(gas|liquid|solid)$/))) { q.set("cat", m[1]); return { route: "research", q: q }; }
    if ((m = h.match(/^publications-(\w+)$/))) { q.set("tag", m[1]); return { route: "publications", q: q }; }
    if ((m = h.match(/^news-(\w+)$/))) { q.set("type", m[1]); return { route: "news", q: q }; }
    return { route: h.split(/[\/?]/)[0], q: q };
  }
  var lastRoute = null;
  function render(keepScroll) {
    destroyers.forEach(function (d) { try { d(); } catch (e) {} }); destroyers = [];
    var p = parse(), fn = pages[p.route] || pages.notfound;
    $("#main").innerHTML = fn(p.arg, p.q);
    renderNav(p.route); renderFooter();
    document.title = (p.route === "home" ? "HVPAL | " + t(D.lab.name) : (L(({ about: "연구실 소개", research: "연구 분야", people: "구성원", publications: "논문", projects: "연구 과제", news: "소식", contact: "오시는 길", join: "모집 안내" })[p.route] || "", (UI.nav.filter(function (n) { return n[0] === p.route; })[0] || [0, 0, ""])[2]) + " | HVPAL")) + L(" · 경북대학교", " · KNU");
    if (p.route === "home") { mountPlasma("#heroPlasma", "hero"); countUp(); } else mountPlasma("#miniPlasma", "mini");
    if (p.route === "publications") { renderPubs(); $("#pq").addEventListener("input", renderPubs); $("#py").addEventListener("change", renderPubs); }
    if (p.route === "news") renderNews();
    var routeKey = p.route + "/" + (p.arg || "");
    if (!keepScroll && routeKey !== lastRoute) { window.scrollTo(0, 0); }
    lastRoute = routeKey;
    reveal();
  }
  document.documentElement.lang = lang;
  window.addEventListener("hashchange", function () { if (location.hash === "#main") { $("#main").focus(); return; } render(false); document.body.classList.remove("menu-open"); });
  render(false);
})();
