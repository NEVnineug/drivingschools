import { site, categories, branches, services, cities, fleet } from './data.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const fmt = (n) => n.toLocaleString('uk-UA').replace(/\s/g, '\u00a0');
// нерозривні пробіли в цінах і тривалості: «6 000 грн», «2,5–3 місяці»
export const nb = (s = '') => String(s).replace(/(\d) (\d)/g, '$1\u00a0$2').replace(/(\d) (грн|міс)/g, '$1\u00a0$2').replace(/^від /, 'від\u00a0');

export const mapsUrl = (b) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${b.street}, ${b.city}, Україна`);

export const branchLabel = (b) => (b.city === 'Харків' ? b.street : `${b.city}, ${b.street}`);

/* ---------- Іконки (SVG sprite) ---------- */
const ICONS = {
  phone: '<path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  out: '<path d="M7 17 17 7M9 7h8v8"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/><path d="m10.5 8.5 4 2-4 2Z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  car: '<path d="M4 16.5V12l2-5h12l2 5v4.5"/><path d="M3 12h18v4.5H3z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6Z"/>',
  gear: '<circle cx="6" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="18" cy="6" r="1.8"/><circle cx="6" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><path d="M6 8v8M12 8v8M18 8v4H6"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  doc: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><circle cx="8.5" cy="11.5" r="2"/><path d="M13 10h4.5M13 13.5h3M6 15.5h5"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4v4.5H15"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  chat: '<path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  metro: '<path d="M4 18 8.2 6l3.8 8 3.8-8L20 18"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="i ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const sprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`)
    .join('')}</defs></svg>`;

/* ---------- Логотип ---------- */
export const logo = (p, inverse = false) => `
<a class="logo${inverse ? ' logo--inv' : ''}" href="${p}">
  <span class="logo__mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9"/><path d="M11 30 18.4 10h3.2L29 30h-4.3l-1.6-4.6h-6.3L15.2 30Zm7-8.3h4l-2-6Z"/></svg></span>
  <span class="logo__text"><span>Корпорація</span><b>Автошкіл</b></span><span class="sr"> — на головну</span>
</a>`;

/* ---------- Кнопки запису ---------- */
export const leadBtn = (label = 'Записатися на навчання', { cat = '', branch = '', cls = 'btn--primary', ico = 'arrow' } = {}) =>
  `<button type="button" class="btn ${cls}" data-lead${cat ? ` data-cat="${cat}"` : ''}${branch ? ` data-branch="${esc(branch)}"` : ''}><span>${label}</span>${ico ? icon(ico) : ''}</button>`;

export const phoneLink = (cls = '') =>
  `<a class="${cls}" href="tel:${site.phone}" data-track="phone">${icon('phone')}<span>${site.phoneHuman}</span></a>`;

/* ---------- Форма заявки ---------- */
let formSeq = 0;
export const leadForm = ({ heading = '', sub = '', cat = '', branch = '', submit = 'Записатися на навчання', compact = false, source = '' } = {}) => {
  const id = `f${++formSeq}`;
  const catOpts = [
    ['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['other', 'Інше'],
  ];
  return `
<form class="lead-form${compact ? ' lead-form--compact' : ''}" data-lead-form novalidate action="#" method="post">
  ${heading ? `<div class="lead-form__head"><p class="lead-form__title">${heading}</p>${sub ? `<p class="lead-form__sub">${sub}</p>` : ''}</div>` : ''}
  <div class="lead-form__grid">
    <div class="field">
      <label for="${id}-name">Ваше ім’я</label>
      <input id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Як до вас звертатися" required minlength="2" maxlength="60">
      <p class="field__err" aria-live="polite"></p>
    </div>
    <div class="field">
      <label for="${id}-phone">Телефон</label>
      <input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 __ ___ __ __" required data-phone>
      <p class="field__err" aria-live="polite"></p>
    </div>
  </div>
  <fieldset class="field chips">
    <legend>Категорія</legend>
    <div class="chips__row">
      ${catOpts
        .map(([v, l]) => `<label class="chip"><input type="radio" name="category" value="${v}"${cat.toUpperCase() === v ? ' checked' : ''}><span>${l}</span></label>`)
        .join('')}
    </div>
  </fieldset>
  ${compact ? '' : `<div class="field">
    <label for="${id}-branch">Зручна філія <span class="opt">необов’язково</span></label>
    <div class="select"><select id="${id}-branch" name="branch">
      <option value="">Допоможіть підібрати</option>
      <option value="online"${branch === 'online' ? ' selected' : ''}>Онлайн-теорія (будь-яке місто)</option>
      ${branches.map((b) => `<option value="${esc(branchLabel(b))}"${branch === branchLabel(b) ? ' selected' : ''}>${esc(branchLabel(b))}${b.metro ? ` · м. ${esc(b.metro)}` : ''}</option>`).join('')}
    </select>${icon('chevron')}</div>
  </div>`}
  <input type="hidden" name="source" value="${esc(source)}">
  <div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <button type="submit" class="btn btn--primary btn--block btn--lg"><span>${submit}</span>${icon('arrow')}</button>
  <p class="lead-form__note">${icon('shield')}<span>Передзвонимо, допоможемо обрати філію, формат і розклад. Надсилаючи заявку, ви погоджуєтеся на обробку персональних даних.</span></p>
  <p class="lead-form__status" role="status" aria-live="polite"></p>
</form>`;
};

/* ---------- Хедер ---------- */
export const header = (p, active = '') => {
  const cats = categories
    .map(
      (c) => `<li><a href="${p}${c.slug}/" class="mega__cat"><span class="plate plate--sm">${c.letter}</span><span><b>${c.title}</b><small>${c.kind} · ${c.key === 'd' || c.key === 'e' ? '' : 'від '}${fmt(c.priceFrom)} грн</small></span></a></li>`
    )
    .join('');
  const is = (k) => (active === k ? ' aria-current="page"' : '');
  return `
<a class="skip" href="#main">Перейти до змісту</a>
<header class="hdr" data-hdr>
  <div class="container hdr__in">
    ${logo(p)}
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        <li class="nav__item nav__item--mega">
          <button type="button" class="nav__link" aria-expanded="false" aria-controls="mega-edu" data-mega>Навчання ${icon('chevron')}</button>
          <div class="mega" id="mega-edu">
            <div class="mega__col">
              <p class="mega__label">Категорії</p>
              <ul class="mega__cats">${cats}</ul>
            </div>
            <div class="mega__col mega__col--aside">
              <p class="mega__label">Формати</p>
              <ul class="mega__links">
                <li><a href="${p}onlajn-obuchenie/">${icon('monitor')}<span><b>Онлайн-теорія</b><small>Прямий ефір у вебінарній кімнаті</small></span></a></li>
                <li><a href="${p}gruppa-vyhodnogo-dnja/">${icon('calendar')}<span><b>Група вихідного дня</b><small>Заняття у вихідні дні</small></span></a></li>
                <li><a href="${p}vosstanovlenie-navykov-vozhdenia/">${icon('refresh')}<span><b>Відновлення навичок</b><small>Для тих, хто давно не водив</small></span></a></li>
              </ul>
            </div>
          </div>
        </li>
        <li class="nav__item"><a class="nav__link" href="${p}filialy/"${is('filialy')}>Філії</a></li>
        <li class="nav__item"><a class="nav__link" href="${p}posluhy/"${is('posluhy')}>Послуги</a></li>
        <li class="nav__item"><a class="nav__link" href="${p}o-nas/"${is('o-nas')}>Про нас</a></li>
        <li class="nav__item"><a class="nav__link" href="${p}kontakty/"${is('kontakty')}>Контакти</a></li>
      </ul>
    </nav>
    <div class="hdr__cta">
      ${phoneLink('hdr__phone')}
      ${leadBtn('Записатися', { cls: 'btn--primary btn--sm', ico: '' })}
      <button type="button" class="burger" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer" data-burger>${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" data-drawer hidden>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню">
    <div class="drawer__top">${logo(p)}<button type="button" class="drawer__close" aria-label="Закрити меню" data-drawer-close>${icon('close')}</button></div>
    <p class="drawer__label">Навчання</p>
    <ul class="drawer__cats">
      ${categories.map((c) => `<li><a href="${p}${c.slug}/"><span class="plate plate--sm">${c.letter}</span><span>${c.kind}</span></a></li>`).join('')}
    </ul>
    <ul class="drawer__links">
      <li><a href="${p}onlajn-obuchenie/">Онлайн-теорія</a></li>
      <li><a href="${p}gruppa-vyhodnogo-dnja/">Група вихідного дня</a></li>
      <li><a href="${p}filialy/">Філії</a></li>
      <li><a href="${p}posluhy/">Послуги</a></li>
      <li><a href="${p}o-nas/">Про нас</a></li>
      <li><a href="${p}novosti/">Новини</a></li>
      <li><a href="${p}kontakty/">Контакти</a></li>
    </ul>
    <div class="drawer__foot">
      ${phoneLink('btn btn--ghost btn--block')}
      ${leadBtn('Записатися на навчання', { cls: 'btn--primary btn--block' })}
    </div>
  </div>
</div>`;
};

/* ---------- Футер ---------- */
export const footer = (p) => `
<footer class="ftr">
  <div class="container">
    <div class="ftr__grid">
      <div class="ftr__brand">
        ${logo(p, true)}
        <p class="ftr__claim">${esc(site.slogan)}</p>
        <p>Автошкола у Харкові та Харківській області. Навчання на категорії A, B, C, D, E — онлайн та в класі.</p>
        ${phoneLink('ftr__phone')}
      </div>
      <nav class="ftr__col" aria-label="Навчання">
        <p class="ftr__h">Навчання</p>
        <ul>${categories.map((c) => `<li><a href="${p}${c.slug}/">${c.title}</a></li>`).join('')}
          <li><a href="${p}onlajn-obuchenie/">Онлайн-теорія</a></li>
          <li><a href="${p}gruppa-vyhodnogo-dnja/">Група вихідного дня</a></li>
        </ul>
      </nav>
      <nav class="ftr__col" aria-label="Послуги">
        <p class="ftr__h">Послуги</p>
        <ul>${services.map((s) => `<li><a href="${p}${s.slug}/">${s.title}</a></li>`).join('')}</ul>
      </nav>
      <nav class="ftr__col" aria-label="Компанія">
        <p class="ftr__h">Компанія</p>
        <ul>
          <li><a href="${p}o-nas/">Про нас</a></li>
          <li><a href="${p}filialy/">Філії</a></li>
          <li><a href="${p}novosti/">Новини</a></li>
          <li><a href="${p}kontakty/">Контакти</a></li>
        </ul>
        <p class="ftr__h ftr__h--gap">Інші міста</p>
        <ul>${cities.map((c) => `<li><a href="${c.url}" rel="noopener">${c.name} ${icon('out', 'i--xs')}</a></li>`).join('')}</ul>
      </nav>
    </div>
    <div class="ftr__bottom">
      <p>© ${new Date().getFullYear()} ${esc(site.name)}</p>
      <p><a href="tel:${site.phone}">${site.phoneIntl}</a></p>
    </div>
  </div>
</footer>
<div class="mbar" data-mbar>
  <a class="mbar__btn mbar__btn--ghost" href="tel:${site.phone}" data-track="phone">${icon('phone')}<span>Подзвонити</span></a>
  <button type="button" class="mbar__btn mbar__btn--primary" data-lead>${icon('arrow')}<span>Записатися</span></button>
</div>
<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal__box">
    <button type="button" class="modal__close" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    <p class="eyebrow">Запис на навчання</p>
    <h2 class="modal__title" id="lead-modal-title">Залиште номер — передзвонимо</h2>
    <p class="modal__sub">Підкажемо найближчу філію, формат і розклад групи. Або телефонуйте: <a href="tel:${site.phone}">${site.phoneHuman}</a></p>
    ${leadForm({ compact: false, source: 'modal' })}
  </div>
</dialog>`;

/* ---------- Каркас сторінки ---------- */
export const layout = ({ title, desc, path, depth, body, active = '', schema = [], bodyClass = '', noindex = false }) => {
  const p = depth === 0 ? './' : '../'.repeat(depth);
  const canonical = `${site.domain}/${path}`;
  const ld = schema.length ? schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n') : '';
  return `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.domain}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F1B2D">
<link rel="icon" href="${p}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${p}assets/img/apple-touch-icon.png">
<link rel="preload" href="${p}assets/fonts/Onest-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/css/main.css?v=${BUILD}">
${ld}
</head>
<body class="${bodyClass}">
${sprite()}
${header(p, active)}
<main id="main">
${body}
</main>
${footer(p)}
<script src="${p}assets/js/config.js?v=${BUILD}"></script>
<script src="${p}assets/js/main.js?v=${BUILD}" defer></script>
</body>
</html>`;
};

export const BUILD = Date.now().toString(36);

/* ---------- Спільні блоки ---------- */
export const crumbs = (p, items) => `
<nav class="crumbs" aria-label="Хлібні крихти"><ol>
  <li><a href="${p}">Головна</a></li>
  ${items.map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(it[0])}</li>` : `<li><a href="${p}${it[1]}">${esc(it[0])}</a></li>`)).join('')}
</ol></nav>`;

export const crumbsLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Головна', ''], ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it[0],
    item: `${site.domain}/${it[1]}`,
  })),
});

export const steps = () => {
  const s = [
    ['Заявка', 'Залиште заявку або зателефонуйте. Допоможемо обрати категорію, філію та формат навчання.'],
    ['Теорія', 'Онлайн у вебінарній кімнаті в прямому ефірі або в класі поруч із домом — за розкладом вашої групи.'],
    ['Практика', 'Водіння з інструктором на механіці або автоматі.'],
    ['Іспити в СЦ МВС', 'Теоретичний і практичний іспити ви складаєте в сервісному центрі МВС.'],
    ['Посвідчення водія', 'Після успішних іспитів ви отримуєте посвідчення водія.'],
  ];
  return `<ol class="road" data-reveal-group>
    ${s.map(([t, d], i) => `<li class="road__stop" data-reveal style="--d:${i}"><span class="road__num">${String(i + 1).padStart(2, '0')}</span><h3 class="road__t">${t}</h3><p>${d}</p></li>`).join('')}
  </ol>`;
};

export const faqBlock = (items) => `
<div class="faq">
  ${items.map(([q, a]) => `<details class="faq__item"><summary><span>${q}</span>${icon('chevron')}</summary><div class="faq__a">${a}</div></details>`).join('')}
</div>`;

export const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') },
  })),
});

export const branchRow = (p, b) => `
<li class="br" data-branch-item data-search="${esc([b.street, b.area, b.metro, b.city, b.landmark].filter(Boolean).join(' ').toLowerCase())}">
  <p class="br__meta">${b.metro ? `<span class="metro">${icon('metro')}${esc(b.metro)}</span><span class="br__area">${esc(b.area)}</span>` : `<span class="metro metro--none">${icon('pin')}${esc(b.area)}</span>`}</p>
  <h3 class="br__street">${b.slug ? `<a href="${p}${b.slug}/">${esc(branchLabel(b))}</a>` : esc(branchLabel(b))}</h3>
  ${b.landmark || b.room ? `<p class="br__note">${[b.landmark, b.room].filter(Boolean).map(esc).join(' · ')}</p>` : ''}
  ${b.schedule ? `<p class="br__sched">${icon('clock')}${esc(b.schedule)}</p>` : ''}
  <div class="br__act">
    <a class="br__btn" href="${mapsUrl(b)}" target="_blank" rel="noopener">${icon('route')}<span>Маршрут</span><span class="sr"> (відкриється Google Maps)</span></a>
    <button type="button" class="br__btn br__btn--lead" data-lead data-branch="${esc(branchLabel(b))}"><span>Записатися</span>${icon('arrow')}</button>
  </div>
</li>`;

export const branchFinder = (p, { limit = 0, heading = '' } = {}) => `
<div class="finder" data-finder${limit ? ` data-limit="${limit}"` : ''}>
  ${heading ? `<h2 class="sr">${heading}</h2>` : ''}
  <div class="finder__bar">
    <label class="finder__search">${icon('search')}<span class="sr">Пошук філії</span><input type="search" placeholder="Вулиця, район або метро — наприклад, «Салтівка»" data-finder-input autocomplete="off"></label>
    <p class="finder__count" aria-live="polite"><b data-finder-count>${branches.length}</b> <span data-finder-word>адрес</span></p>
  </div>
  <ul class="finder__list">${branches.map((b) => branchRow(p, b)).join('')}</ul>
  ${limit ? `<button type="button" class="btn btn--ghost finder__more" data-finder-more aria-expanded="false"><span>Показати всі ${branches.length} адрес</span>${icon('chevron')}</button>` : ''}
  <p class="finder__empty" data-finder-empty hidden>Нічого не знайшли за цим запитом. Зателефонуйте <a href="tel:${site.phone}">${site.phoneHuman}</a> — підберемо найближчий клас або онлайн-формат.</p>
</div>`;

export const ctaBand = (p, { title = 'Почніть навчання вже з найближчою групою', sub = 'Залиште заявку — передзвонимо, підберемо філію поруч, формат і розклад.', cat = '', branch = '', source = '' } = {}) => `
<section class="cta-band" aria-labelledby="cta-${source}">
  <div class="container cta-band__grid">
    <div class="cta-band__copy">
      <p class="eyebrow eyebrow--inv">Запис на навчання</p>
      <h2 class="h2" id="cta-${source}">${title}</h2>
      <p class="cta-band__sub">${sub}</p>
      <ul class="ticks ticks--inv">
        <li>${icon('check')}Філії в різних районах Харкова та в Мерефі</li>
        <li>${icon('check')}Теорія онлайн або в класі</li>
        <li>${icon('check')}Заняття в будні ввечері або у вихідні</li>
      </ul>
      <p class="cta-band__call">Або телефонуйте: <a href="tel:${site.phone}">${site.phoneIntl}</a></p>
    </div>
    <div class="cta-band__form card">${leadForm({ cat, branch, source })}</div>
  </div>
</section>`;

export const pageHero = (p, { eyebrow, title, lead, crumbsItems, aside = '', actions = true, cat = '', extraCls = '' }) => `
<section class="phero ${extraCls}">
  <div class="container">
    ${crumbs(p, crumbsItems)}
    <div class="phero__grid">
      <div class="phero__copy">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h1 class="h1">${title}</h1>
        ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
        ${actions ? `<div class="phero__actions">${leadBtn('Записатися на навчання', { cat })}${phoneLink('btn btn--ghost')}</div>` : ''}
      </div>
      ${aside ? `<div class="phero__aside">${aside}</div>` : ''}
    </div>
  </div>
</section>`;

export const fleetBlock = () => `
<div class="fleet">
  <div class="fleet__col">
    <p class="fleet__label">${icon('gear')}Механічна коробка</p>
    <ul>${fleet.manual.map((m) => `<li><span>${m}</span></li>`).join('')}</ul>
  </div>
  <div class="fleet__col">
    <p class="fleet__label">${icon('car')}Автоматична коробка</p>
    <ul>${fleet.auto.map((m) => `<li><span>${m}</span>${m === fleet.electric ? `<em class="tag tag--ev">${icon('bolt')}Електромобіль</em>` : ''}</li>`).join('')}</ul>
  </div>
</div>`;

export const otherCats = (p, exceptKey) => `
<div class="catnav">
  ${categories
    .filter((c) => c.key !== exceptKey)
    .map((c) => `<a class="catnav__item" href="${p}${c.slug}/"><span class="plate">${c.letter}</span><span class="catnav__txt"><b>${c.title}</b><small>${c.kind}</small></span>${icon('arrow')}</a>`)
    .join('')}
</div>`;
