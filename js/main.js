/* =========================================================
   ПРОЕКТЫ — картинки лежат в images/projects/<slug>/:
     card.webp          обложка карточки
     01.webp, 02.webp…  галерея
     thumbs/01.webp…    миниатюры
   shots — сколько в галерее кадров каждого типа, по порядку номеров:
     render — рендеры, variant — варианты отделки,
     photo — фото застройки, drawing — чертежи
   ========================================================= */
const PROJECTS = [
  {
    slug: "miratorg-prime-meat",
    tag: "Prime Meat",
    brand: { ru: "Мираторг", en: "Miratorg" },
    shots: { render: 6, variant: 1, drawing: 5 },
    desc: {
      ru: "Открытый павильон с рестораном, пекарней и мясной витриной. Визуальный центр — красный бык высотой более трёх метров, собранный из слоёв. Над залом — плавный световой навес на колоннах-воронках.",
      en: "An open pavilion with a restaurant, a bakery and a meat display. Its focal point is a layered red bull more than three metres tall, set beneath a flowing illuminated canopy on funnel-shaped columns."
    }
  },
  {
    slug: "phosagro",
    tag: "Agro & Chemistry",
    brand: { ru: "ФосАгро", en: "PhosAgro" },
    shots: { render: 8, variant: 2, drawing: 4 },
    desc: {
      ru: "Стенд построен вокруг светящейся колонны-дерева с кроной из молекул. Белые скруглённые объёмы, сине-зелёная подсветка, стена с продуктами «От руды до еды», живая зелень и отдельная переговорная.",
      en: "The stand is built around a glowing tree-like column with a crown of molecules. White rounded volumes, blue and green lighting, an “ore to food” product wall, living greenery and a separate meeting room."
    }
  },
  {
    slug: "red-october",
    tag: "Steel Corporation",
    brand: { ru: "Красный Октябрь", en: "Red October" },
    shots: { render: 20, drawing: 7 },
    desc: {
      ru: "Пространство о металле: скульптурная рука сдвигает стальной фасад и открывает раскалённый цех. Стены из горизонтальных ламелей, зеркальная колонна, волнообразный подвес и две переговорные.",
      en: "A space about metal: a sculpted hand pulls back the steel façade to reveal a red-hot workshop. Walls of horizontal slats, a mirror-finish column, a wave-shaped suspended ring and two meeting rooms."
    }
  },
  {
    slug: "kiprino",
    tag: "Wild Herbs & Milk",
    brand: { ru: "Киприно", en: "Kiprino" },
    shots: { render: 9 },
    desc: {
      ru: "Тёплое пространство алтайского сыродела: древесные фактуры, гирлянда из полевых трав и горные пейзажи рассказывают о происхождении продукта. Карта сыроварен, дегустационная стойка, витрины и лаунж для переговоров.",
      en: "A warm space for an Altai cheesemaker: wood textures, a garland of wild herbs and mountain landscapes tell the story of the product's origin. A map of the dairies, a tasting counter, display cases and a lounge for meetings."
    }
  },
  {
    slug: "cargill-green-future",
    tag: "Green Future",
    brand: { ru: "Cargill", en: "Cargill" },
    shots: { render: 11, drawing: 4 },
    desc: {
      ru: "Стенд о кормлении животных и цифровых решениях: галерея арок с продуктовыми линейками, «живые» зелёные панели, инфографика и медиаэкран в природной раме. Над стендом — подвесная конструкция с логотипом.",
      en: "A stand about animal nutrition and digital solutions: an arched gallery of product lines, living green panels, infographics and a media screen in a natural frame, with a suspended logo structure above."
    }
  },
  {
    slug: "lukoil",
    tag: "ECO & Polymers",
    brand: { ru: "Лукойл", en: "LUKOIL" },
    shots: { render: 10, variant: 3 },
    desc: {
      ru: "Стенд производителя полимеров: белые пластичные формы с линейной подсветкой, подвесная инсталляция из сфер, вертикальное озеленение, бар и переговорная. Есть вариант в фирменном красном.",
      en: "A stand for a polymer producer: white sculptural forms with linear lighting, a suspended installation of spheres, vertical greenery, a bar and a meeting room. An alternative version uses the brand red."
    }
  },
  {
    slug: "wiberg",
    tag: "Meat Spices",
    brand: { ru: "Wiberg", en: "Wiberg" },
    shots: { render: 10, drawing: 5 },
    desc: {
      ru: "Стенд бренда специй в духе восточного базара: резные орнаментальные порталы, тёмное дерево, тканевый потолок с фонарями. Главный акцент — мозаичное панно в цветах пряностей.",
      en: "A spice brand's stand in the spirit of an oriental bazaar: carved ornamental portals, dark wood and a draped ceiling with lanterns. The main accent is a mosaic panel in the colours of spices."
    }
  },
  {
    slug: "cargill-foodservice",
    tag: "Foodservice & Minimalism",
    brand: { ru: "Cargill", en: "Cargill" },
    shots: { render: 8, photo: 4, drawing: 4 },
    desc: {
      ru: "Светлый минималистичный стенд для фудсервиса: открытая кухня, дерево, живая зелень и янтарные светильники, похожие на капли масла. Проект построен — в галерее есть фотографии с выставки.",
      en: "A light, minimalist foodservice stand: an open kitchen, wood, living greenery and amber lamps that recall drops of oil. The project was built, and the gallery includes photos from the exhibition."
    }
  },
  {
    slug: "miratorg-oil-light",
    tag: "Oil & Light",
    brand: { ru: "Мираторг", en: "Miratorg" },
    shots: { render: 8, drawing: 4 },
    desc: {
      ru: "Двухэтажный стенд о растительных маслах и зерне: поле подсолнухов на закате, сухоцветы, дерево и тёплый свет. На первом этаже — экспозиция и столики, на втором — переговорная с рельефным панно.",
      en: "A two-storey stand about vegetable oils and grain: a sunflower field at sunset, dried flowers, wood and warm light. The ground floor holds the display and tables, the upper floor a meeting room with a relief panel."
    }
  },
  {
    slug: "minsk-crystal",
    tag: "Beverage & Premium",
    brand: { ru: "Минск Кристалл Групп", en: "Minsk Crystal Group" },
    shots: { render: 1 },
    desc: {
      ru: "Стенд белорусского алкогольного холдинга: каменная фактура, ледяная подсветка и «кристальный дождь» под подвесной конструкцией. Барная зона, световые витрины-кубы и место для дегустации.",
      en: "A stand for a Belarusian spirits group: stone textures, icy lighting and a “crystal rain” beneath the suspended structure. A bar, illuminated cube displays and a tasting area."
    }
  }
];

const PER_PAGE = 4;

const SHOT_LABELS = {
  render: { ru: "Рендер", en: "Render" },
  variant: { ru: "Вариант отделки", en: "Alternative version" },
  photo: { ru: "Фото застройки", en: "Built stand" },
  drawing: { ru: "Чертёж", en: "Drawing" }
};

/* =========================================================
   ПЕРЕВОД — русский текст берётся прямо из HTML,
   здесь только английская версия
   ========================================================= */
const EN = {
  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.contacts": "Contacts",
  "hero.title": "I design spaces that become an extension of the brand.",
  "hero.lead": "Exhibition stands · Architecture ·<br>Spatial concepts",
  "hero.cta": "View<br>projects",
  "projects.title": "Selected<br>projects",
  "process.title": "From idea<br>to space.",
  "process.list": "Concept · 3D modeling · Space planning · Visualization",
  "process.cta": "Discuss a project",
  "feat.1": "Flexible approach<br>to every brief",
  "feat.2": "Aesthetics<br>and function",
  "feat.3": "Experience<br>across genres",
  "feat.4": "Full delivery<br>cycle",
  "about.title": "About",
  "about.name": "Arina Sugakova",
  "about.role": "Exhibition stand designer · Industrial designer",
  "about.bio": "Industrial designer skilled in 3D modeling and hand drawing. I'm drawn to futuristic, flowing forms in models made for 3D printing. Strong spatial thinking and imagination.",
  "about.exp": "Experience",
  "about.edu": "Education",
  "about.tools": "Software",
  "about.skills": "Skills",
  "exp.1.title": "Exhibition stand designer",
  "exp.2.title": "Industrial designer (engineering dept.)",
  "exp.2.place": "Idea advertising company · Full-time",
  "exp.3.title": "3D modeling instructor",
  "exp.3.place": "College of Murmansk Arctic University",
  "exp.4.date": "Freelance",
  "exp.4.title": "3D modeling for a variety of purposes",
  "edu.1.title": "Murmansk Arctic University",
  "edu.1.place": "Graphic designer",
  "edu.2.title": "Murmansk Technological College of Service",
  "edu.2.place": "Decorative artist",
  "skill.1": "3D modeling",
  "skill.2": "Modeling for 3D printing",
  "skill.3": "Working with AI tools",
  "skill.4": "Vector graphics",
  "skill.5": "Artistic anatomy",
  "skill.6": "Sketching",
  "contacts.title": "Let's create<br>your space",
  "footer.copy": "© 2026 Arina Sugakova",
  "footer.up": "Back to top ↑"
};

const UI = {
  ru: { title: "Арина Сугакова — дизайн выставочных стендов", open: "Открыть проект", close: "Закрыть", shot: "Кадр" },
  en: { title: "Arina Sugakova — Exhibition Design", open: "Open project", close: "Close", shot: "Image" }
};

let lang = "ru";
let page = 0;    // страница карточек на компьютере
let slide = 0;   // карточка в мобильной ленте
let current = 0; // открытый проект
let shot = 0;    // кадр в его галерее

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const pad = (n) => String(n).padStart(2, "0");

/* ---------- Язык ---------- */
const RU = {};
$$("[data-i18n]").forEach((el) => {
  RU[el.dataset.i18n] = el.hasAttribute("data-i18n-html") || el.innerHTML.includes("<br>") ? el.innerHTML : el.textContent;
});

function setLang(next) {
  lang = next;
  const dict = lang === "en" ? EN : RU;
  $$("[data-i18n]").forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val == null) return;
    if (val.includes("<")) el.innerHTML = val; else el.textContent = val;
  });
  document.documentElement.lang = lang;
  document.title = UI[lang].title;
  $$("#langToggle [data-lang]").forEach((s) => s.classList.toggle("is-active", s.dataset.lang === lang));
  renderCards();
  if ($("#viewer").open) fillViewer();
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

$("#langToggle").addEventListener("click", () => setLang(lang === "ru" ? "en" : "ru"));

/* ---------- Карточки ---------- */
const cards = $("#cards");
const carousel = window.matchMedia("(max-width: 860px)");
const pageCount = Math.ceil(PROJECTS.length / PER_PAGE);
const dir = (p) => `images/projects/${p.slug}`;

function renderCards() {
  cards.innerHTML = PROJECTS.map((p, i) => `
    <button class="card" type="button" data-index="${i}" aria-label="${UI[lang].open}: ${p.brand[lang]}, ${p.tag}">
      <img src="${dir(p)}/card.webp" alt="" loading="lazy">
      <span class="card__label">
        <span class="card__brand">${p.brand[lang]}</span>
        <span class="card__tag">${p.tag}</span>
      </span>
      <svg class="card__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
    </button>`).join("");
  updatePager();
}

// Последняя страница всегда полная: показывает последние четыре проекта
const pageStart = (n) => Math.max(0, Math.min(n * PER_PAGE, PROJECTS.length - PER_PAGE));

function updatePager() {
  const start = pageStart(page);
  $$(".card", cards).forEach((c, i) => c.classList.toggle("is-off", i < start || i >= start + PER_PAGE));
  $("#pagerCurrent").textContent = pad((carousel.matches ? slide : page) + 1);
  $("#pagerTotal").textContent = pad(carousel.matches ? PROJECTS.length : pageCount);
}

function scrollToSlide() {
  const card = cards.children[slide];
  cards.scrollTo({ left: card.offsetLeft - cards.offsetLeft - parseFloat(getComputedStyle(cards).paddingLeft), behavior: "smooth" });
}

function turn(d) {
  if (carousel.matches) {
    slide = (slide + d + PROJECTS.length) % PROJECTS.length;
    scrollToSlide();
  } else {
    page = (page + d + pageCount) % pageCount;
  }
  updatePager();
}

$("#prevBtn").addEventListener("click", () => turn(-1));
$("#nextBtn").addEventListener("click", () => turn(1));
carousel.addEventListener("change", updatePager);

cards.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openViewer(+card.dataset.index);
});

// В мобильной ленте счётчик следит за прокруткой
let scrollTimer;
cards.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    if (!carousel.matches) return;
    const w = cards.children[0].getBoundingClientRect().width + 12;
    const atEnd = cards.scrollLeft + cards.clientWidth >= cards.scrollWidth - 4;
    slide = atEnd ? PROJECTS.length - 1 : Math.round(cards.scrollLeft / w);
    updatePager();
  }, 80);
});

/* ---------- Просмотр проекта ---------- */
const viewer = $("#viewer");
const stage = $("#viewerStage");
const thumbs = $("#viewerThumbs");

// { render: 2, drawing: 1 } → ["render", "render", "drawing"]
const shotKinds = (p) => Object.entries(p.shots).flatMap(([kind, n]) => Array(n).fill(kind));

function fillViewer() {
  const p = PROJECTS[current];
  const kinds = shotKinds(p);
  $("#viewerTag").textContent = p.tag;
  $("#viewerTitle").textContent = p.brand[lang];
  $("#viewerDesc").textContent = p.desc[lang];
  $("#viewerCount").textContent = `${pad(current + 1)} / ${pad(PROJECTS.length)}`;
  $("#viewerClose").setAttribute("aria-label", UI[lang].close);
  viewer.classList.toggle("is-single", kinds.length < 2);
  thumbs.innerHTML = kinds.map((kind, i) => `
    <button class="thumb" type="button" data-shot="${i}" aria-label="${UI[lang].shot} ${i + 1}: ${SHOT_LABELS[kind][lang]}">
      <img src="${dir(p)}/thumbs/${pad(i + 1)}.webp" alt="" loading="lazy">
    </button>`).join("");
  showShot(0);
}

function showShot(i) {
  const p = PROJECTS[current];
  const kinds = shotKinds(p);
  shot = (i + kinds.length) % kinds.length;
  const label = SHOT_LABELS[kinds[shot]][lang];
  const img = $("#viewerImg");
  img.src = `${dir(p)}/${pad(shot + 1)}.webp`;
  img.alt = `${p.brand[lang]}, ${p.tag}: ${label}`;
  stage.classList.toggle("is-drawing", kinds[shot] === "drawing");
  $("#viewerShot").textContent = `${label} · ${shot + 1} / ${kinds.length}`;
  $$(".thumb", thumbs).forEach((t, n) => {
    t.classList.toggle("is-active", n === shot);
    if (n === shot) {
      t.setAttribute("aria-current", "true");
      thumbs.scrollTo({ left: t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
    } else {
      t.removeAttribute("aria-current");
    }
  });
  // следующий кадр подгружаем заранее
  if (kinds.length > 1) new Image().src = `${dir(p)}/${pad((shot + 1) % kinds.length + 1)}.webp`;
}

function openViewer(i) {
  current = i;
  viewer.showModal();
  fillViewer();
  viewer.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function stepProject(d) {
  current = (current + d + PROJECTS.length) % PROJECTS.length;
  fillViewer();
  viewer.scrollTop = 0;
}

$("#viewerClose").addEventListener("click", () => viewer.close());
$("#viewerPrev").addEventListener("click", () => stepProject(-1));
$("#viewerNext").addEventListener("click", () => stepProject(1));
$("#shotPrev").addEventListener("click", () => showShot(shot - 1));
$("#shotNext").addEventListener("click", () => showShot(shot + 1));
thumbs.addEventListener("click", (e) => {
  const t = e.target.closest(".thumb");
  if (t) showShot(+t.dataset.shot);
});
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => { document.body.style.overflow = ""; });
document.addEventListener("keydown", (e) => {
  if (!viewer.open) return;
  if (e.key === "ArrowLeft") { e.preventDefault(); showShot(shot - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); showShot(shot + 1); }
});

// Свайп по кадру на телефоне
let touchX = null;
stage.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
stage.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showShot(shot + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ---------- Мобильное меню ---------- */
const burger = $("#burger");
const nav = $("#nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Появление при прокрутке ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Старт ---------- */
let saved = "ru";
try { saved = localStorage.getItem("lang") || "ru"; } catch (e) {}
setLang(saved);
