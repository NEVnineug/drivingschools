import { mkdirSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, branches, services, cities, fleet } from './data.mjs';
import {
  esc, fmt, nb, icon, layout, leadBtn, leadForm, phoneLink, steps, faqBlock, faqLd, branchFinder, branchRow,
  ctaBand, pageHero, fleetBlock, otherCats, crumbsLd, mapsUrl, branchLabel,
} from './components.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const pages = [];

// Очищаємо згенеровані HTML-директорії, залишаючи assets
for (const f of readdirSync(ROOT)) {
  if (f === 'assets') continue;
  rmSync(join(ROOT, f), { recursive: true, force: true });
}

const out = (path, html) => {
  const file = path === '' ? join(ROOT, 'index.html') : path.endsWith('.html') ? join(ROOT, path) : join(ROOT, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!path.endsWith('.html') || path === '') pages.push(path);
};
const depthOf = (path) => (path === '' ? 0 : path.replace(/\/$/, '').split('/').length);
const P = (path) => (depthOf(path) === 0 ? './' : '../'.repeat(depthOf(path)));

const priceLabel = (c) => (c.key === 'd' || c.key === 'e' ? `${fmt(c.priceFrom)} грн` : `від ${fmt(c.priceFrom)} грн`);
const kharkivCount = branches.filter((b) => b.city === 'Харків').length;

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'DrivingSchool',
  name: site.name,
  slogan: site.slogan,
  url: site.domain + '/',
  telephone: site.phoneIntl,
  areaServed: ['Харків', 'Харківська область'],
  department: branches.map((b) => ({
    '@type': 'DrivingSchool',
    name: `${site.name} — ${branchLabel(b)}`,
    telephone: site.phoneIntl,
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: 'Харківська область', addressCountry: 'UA' },
    ...(b.slug ? { url: `${site.domain}/${b.slug}/` } : {}),
  })),
  makesOffer: categories.map((c) => ({
    '@type': 'Offer',
    name: `Навчання: ${c.title}`,
    priceCurrency: 'UAH',
    priceSpecification: { '@type': 'PriceSpecification', minPrice: c.priceFrom, priceCurrency: 'UAH' },
  })),
};

/* ======================= ГОЛОВНА ======================= */
const homeFaq = [
  ['Скільки коштує навчання на категорію B?', 'Ціна — від 6000 грн, повний курс теорії та практики — від 11 000 грн. Точну вартість для вашого формату та філії підкаже менеджер.'],
  ['Скільки триває навчання?', 'На категорію B — 2,5–3 місяці. На категорії C та D — 3–3,5 місяці.'],
  ['Як проходить онлайн-теорія?', 'Теоретичні заняття проходять у вебінарній кімнаті в режимі реального часу. Ви можете ставити запитання викладачу в прямому ефірі.'],
  ['Чи можна навчатися у вихідні?', 'Так. Є група вихідного дня, а в частині філій заняття проходять увечері в будні та зранку у вихідні.'],
  ['На яких автомобілях проходить практика?', `Механічна коробка — ${fleet.manual.join(' та ')}. Автоматична — ${fleet.auto.join(' та ')} (електромобіль).`],
  ['Де складати іспити?', 'Теоретичний і практичний іспити ви складаєте в сервісному центрі МВС, після чого отримуєте посвідчення водія.'],
  ['З якого віку можна навчатися на категорію D?', 'Для навчання на категорії D та D1 ваш вік має бути не менше 21 року.'],
  ['Чи потрібно перескладати іспити під час обміну посвідчення?', 'Під час планового обміну посвідчення водія складати теоретичний або практичний іспити заново не потрібно (постанова КМУ № 1007 від 22.09.2021).'],
];

{
  const path = '';
  const p = P(path);
  const body = `
<section class="hero">
  <div class="hero__lane" aria-hidden="true"></div>
  <div class="container hero__grid">
    <div class="hero__copy">
      <p class="eyebrow eyebrow--inv"><span class="pulse" aria-hidden="true"></span>Автошкола у Харкові та області · онлайн-теорія</p>
      <h1 class="hero__title">Права категорій A–E з&nbsp;класом <span class="hl">поруч із&nbsp;домом</span></h1>
      <p class="hero__lead">${branches.length} адрес у Харкові та Мерефі. Теорія онлайн у прямому ефірі або в класі, практика на механіці, автоматі чи електромобілі — і підготовка до іспитів у сервісному центрі МВС.</p>
      <div class="hero__actions">
        ${leadBtn('Записатися на навчання', { cls: 'btn--primary btn--lg' })}
        <a class="btn btn--ghost-inv btn--lg" href="#filii">${icon('pin')}<span>Знайти філію поруч</span></a>
      </div>
      <dl class="hero__facts">
        <div><dt>від 11 000 грн</dt><dd>теорія + практика, категорія B</dd></div>
        <div><dt>2,5–3 міс.</dt><dd>тривалість курсу категорії B</dd></div>
        <div><dt>${branches.length} філій</dt><dd>у Харкові та Мерефі</dd></div>
      </dl>
    </div>
    <div class="hero__form card card--float">
      ${leadForm({ heading: 'Запишіться на навчання', sub: 'Передзвонимо та підберемо філію, формат і розклад', source: 'hero', cat: '' })}
    </div>
  </div>
  <div class="container">
    <ul class="plates" aria-label="Категорії навчання">
      ${categories.map((c) => `<li><a class="plates__item" href="${p}${c.slug}/"><span class="plate plate--lg">${c.letter}</span><span class="plates__txt"><b>${c.kind}</b><small>${priceLabel(c)}</small></span>${icon('arrow')}</a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section why" aria-labelledby="why-h">
  <div class="container why__grid">
    <div class="why__intro">
      <p class="eyebrow">Чому з нами зручно</p>
      <h2 class="h2" id="why-h">Навчання, яке підлаштовується під ваше життя</h2>
      <blockquote class="why__quote">
        <p>«Наша мета — зробити навчання зручним і ефективним. Ми хочемо, щоб на наших дорогах було більше відповідальних водіїв».</p>
        <footer>— ${site.name}</footer>
      </blockquote>
    </div>
    <ol class="why__list" data-reveal-group>
      <li data-reveal><span class="why__n">01</span><div><h3>Клас у вашому районі</h3><p>Філії в різних районах Харкова — біля метро «Майдан Конституції», «Київська», «Наукова», «Тракторний завод», на Салтівці, в Олексіївці, на Рогані — та в Мерефі.</p></div></li>
      <li data-reveal><span class="why__n">02</span><div><h3>Теорія онлайн у прямому ефірі</h3><p>Заняття у вебінарній кімнаті в режимі реального часу: слухаєте з дому та ставите запитання викладачу наживо.</p></div></li>
      <li data-reveal><span class="why__n">03</span><div><h3>Будні ввечері або вихідні</h3><p>Вечірні заняття в будні та група вихідного дня — для тих, хто працює чи навчається.</p></div></li>
      <li data-reveal><span class="why__n">04</span><div><h3>Механіка, автомат чи електромобіль</h3><p>Практика на ${fleet.manual.join(', ')}, ${fleet.auto.join(' та ')}.</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--paper" id="kategorii" aria-labelledby="cat-h">
  <div class="container">
    <div class="sec-head">
      <div><p class="eyebrow">Категорії та ціни</p><h2 class="h2" id="cat-h">Оберіть, що хочете водити</h2></div>
      <p class="sec-head__aside">Ціни — як на сторінках категорій. Точна вартість залежить від формату навчання та філії.</p>
    </div>
    <div class="explorer" data-tabs>
      <div class="explorer__tabs" role="tablist" aria-label="Категорії">
        ${categories.map((c, i) => `<button type="button" role="tab" class="explorer__tab" id="tab-${c.key}" aria-controls="panel-${c.key}" aria-selected="${c.key === 'b'}" tabindex="${c.key === 'b' ? 0 : -1}"><span class="plate">${c.letter}</span><span class="explorer__tab-txt"><b>${c.kind}</b><small>${priceLabel(c)}</small></span>${c.popular ? '<em class="tag">Популярне</em>' : ''}</button>`).join('')}
      </div>
      ${categories.map((c) => `
      <div class="explorer__panel" role="tabpanel" id="panel-${c.key}" aria-labelledby="tab-${c.key}" ${c.key === 'b' ? '' : 'hidden'}>
        <div class="explorer__head">
          <span class="plate plate--xl" aria-hidden="true">${c.letter}</span>
          <div>
            <h3 class="h3">${c.title}</h3>
            <p class="explorer__lead">${c.lead}</p>
          </div>
        </div>
        <dl class="kv">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${nb(v)}</dd></div>`).join('')}</dl>
        <ul class="defs">${c.defs.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>
        ${c.fleet ? fleetBlock() : ''}
        <div class="explorer__act">
          ${leadBtn(`Записатися на ${c.letter === 'E' ? 'категорію з причепом' : `категорію ${c.letter}`}`, { cat: c.letter })}
          <a class="link" href="${p}${c.slug}/">Усе про ${c.letter === 'E' ? 'категорії з причепом' : `категорію ${c.letter}`} ${icon('arrow')}</a>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="road-h">
  <div class="container">
    <div class="sec-head">
      <div><p class="eyebrow">Як це працює</p><h2 class="h2" id="road-h">Від заявки до посвідчення — 5 кроків</h2></div>
      ${leadBtn('Зробити перший крок', { cls: 'btn--dark' })}
    </div>
    ${steps()}
  </div>
</section>

<section class="section section--paper" id="formaty" aria-labelledby="fmt-h">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Формати навчання</p><h2 class="h2" id="fmt-h">Навчайтеся так, як вам зручно</h2></div></div>
    <div class="formats">
      <a class="fmt fmt--feature" href="${p}onlajn-obuchenie/">
        <span class="fmt__ico">${icon('monitor')}</span>
        <h3>Онлайн-теорія</h3>
        <p>Теоретичні заняття у вебінарній кімнаті в режимі реального часу. Запитання викладачу — у прямому ефірі. Корпорація Автошкіл відкриває онлайн-школу по всій Україні.</p>
        <span class="link link--inv">Як це працює ${icon('arrow')}</span>
        <span class="fmt__live" aria-hidden="true"><i></i>LIVE</span>
      </a>
      <a class="fmt" href="${p}filialy/">
        <span class="fmt__ico">${icon('pin')}</span>
        <h3>У класі біля дому</h3>
        <p>Оберіть філію у своєму районі. Заняття проходять увечері в будні.</p>
        <span class="link">Обрати філію ${icon('arrow')}</span>
      </a>
      <a class="fmt" href="${p}gruppa-vyhodnogo-dnja/">
        <span class="fmt__ico">${icon('calendar')}</span>
        <h3>Група вихідного дня</h3>
        <p>Заняття у вихідні — якщо в будні ви зайняті роботою чи навчанням.</p>
        <span class="link">Детальніше ${icon('arrow')}</span>
      </a>
    </div>
  </div>
</section>

<section class="section fleet-sec" aria-labelledby="fleet-h">
  <div class="container fleet-sec__grid">
    <div>
      <p class="eyebrow">Автопарк · категорія B</p>
      <h2 class="h2" id="fleet-h">Механіка чи автомат — вирішуєте ви</h2>
      <p class="muted">Практика проходить на автомобілях із механічною або автоматичною коробкою передач. Серед них — електромобіль Nissan Leaf.</p>
      ${leadBtn('Записатися на категорію B', { cat: 'B', cls: 'btn--dark' })}
    </div>
    ${fleetBlock()}
  </div>
</section>

<section class="section section--paper" id="filii" aria-labelledby="br-h">
  <div class="container">
    <div class="sec-head">
      <div><p class="eyebrow">Філії</p><h2 class="h2" id="br-h">${branches.length} адрес — оберіть найближчу</h2></div>
      <p class="sec-head__aside">${kharkivCount} класів у Харкові та філія в Мерефі. Не знайшли свій район — навчайтеся теорії онлайн.</p>
    </div>
    ${branchFinder(p, { limit: 6 })}
  </div>
</section>

<section class="section" aria-labelledby="srv-h">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Інші послуги</p><h2 class="h2" id="srv-h">Не лише нові права</h2></div><a class="link" href="${p}posluhy/">Усі послуги ${icon('arrow')}</a></div>
    <ul class="srv">
      ${services.map((s) => `<li><a class="srv__row" href="${p}${s.slug}/"><span class="srv__ico">${icon(s.icon)}</span><span class="srv__txt"><b>${s.title}</b><small>${s.short}</small></span><span class="srv__go">${icon('arrow')}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--paper" aria-labelledby="faq-h">
  <div class="container faq-sec">
    <div>
      <p class="eyebrow">Питання та відповіді</p>
      <h2 class="h2" id="faq-h">Часті запитання</h2>
      <p class="muted">Не знайшли відповідь? Зателефонуйте — пояснимо все про навчання, ціни та розклад.</p>
      ${phoneLink('btn btn--ghost')}
    </div>
    ${faqBlock(homeFaq)}
  </div>
</section>

${ctaBand(p, { source: 'home' })}
`;
  out(path, layout({
    title: 'Автошкола у Харкові — Корпорація Автошкіл | Права категорій A, B, C, D, E',
    desc: `Автошкола у Харкові та області: ${branches.length} філій, теорія онлайн або в класі, практика на механіці, автоматі й електромобілі. Категорія B — від 6000 грн.`,
    path, depth: 0, body, bodyClass: 'page-home', schema: [orgLd, faqLd(homeFaq)],
  }));
}

/* ======================= КАТЕГОРІЇ ======================= */
for (const c of categories) {
  const path = `${c.slug}/`;
  const p = P(path);
  const faq = [
    c.duration ? ['Скільки триває навчання?', `Тривалість навчання — ${c.duration}.`] : null,
    ['Чи можна вивчати теорію онлайн?', 'Так. Теоретичні заняття проходять у вебінарній кімнаті в режимі реального часу — запитання можна ставити в прямому ефірі. Або обирайте клас у найближчій філії.'],
    ['Де складати іспити?', 'Теоретичний і практичний іспити — у сервісному центрі МВС. Після успішного складання ви отримуєте посвідчення водія.'],
    c.key === 'd' ? ['Які вимоги до віку?', 'Ваш вік має бути не менше 21 року.'] : null,
    c.key === 'b' ? ['Механіка чи автомат?', `Обирайте самі: механіка — ${fleet.manual.join(' та ')}, автомат — ${fleet.auto.join(' та ')}.`] : null,
  ].filter(Boolean);
  const aside = `
  <div class="pricecard card">
    <span class="plate plate--xl" aria-hidden="true">${c.letter}</span>
    <p class="pricecard__label">${c.priceNote === 'ціна від' ? 'Ціна' : c.priceNote === 'вартість курсу' ? 'Вартість курсу' : 'Теоретичний курс'}</p>
    <p class="pricecard__price">${priceLabel(c)}</p>
    <dl class="kv kv--stack">${c.facts.filter(([k]) => k !== 'Ціна').map(([k, v]) => `<div><dt>${k}</dt><dd>${nb(v)}</dd></div>`).join('')}</dl>
    ${leadBtn(`Записатися на ${c.letter === 'E' ? 'категорію з причепом' : `категорію ${c.letter}`}`, { cat: c.letter, cls: 'btn--primary btn--block' })}
  </div>`;
  const body = `
${pageHero(p, { eyebrow: `${c.kind} · Харків та область`, title: c.short, lead: c.lead, crumbsItems: [[c.title, path]], aside, cat: c.letter })}
<section class="section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">Що відкриває категорія</p>
      <h2 class="h2">${c.title}</h2>
      <ul class="defs defs--lg">${c.defs.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>
    </div>
    <div>
      <p class="eyebrow">Як проходить навчання</p>
      <ul class="ticks">
        <li>${icon('check')}<span><b>Теорія</b> — онлайн у вебінарній кімнаті або в класі${c.key === 'b' ? ', 2 рази на тиждень' : ''}</span></li>
        <li>${icon('check')}<span><b>Практика</b> — водіння з інструктором${c.key === 'b' ? ' на механіці або автоматі' : ''}</span></li>
        <li>${icon('check')}<span><b>Іспити</b> — теоретичний і практичний у сервісному центрі МВС</span></li>
        ${c.duration ? `<li>${icon('check')}<span><b>Тривалість</b> — ${c.duration}</span></li>` : ''}
        ${c.key === 'd' ? `<li>${icon('check')}<span><b>Вік</b> — не менше 21 року</span></li>` : ''}
      </ul>
    </div>
  </div>
</section>
${c.fleet ? `<section class="section section--paper"><div class="container fleet-sec__grid"><div><p class="eyebrow">Автопарк</p><h2 class="h2">Навчання на механіці або автоматі</h2><p class="muted">Навчання на механічній коробці передач відбувається на автомобілях Chevrolet Aveo і Volkswagen Passat. На автоматичній — Nissan Leaf і Renault Scenic.</p></div>${fleetBlock()}</div></section>` : ''}
<section class="section${c.fleet ? '' : ' section--paper'}">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Шлях до посвідчення</p><h2 class="h2">5 кроків до прав категорії ${c.letter === 'E' ? 'з причепом' : c.letter}</h2></div></div>
    ${steps()}
  </div>
</section>
<section class="section${c.fleet ? ' section--paper' : ''}">
  <div class="container faq-sec">
    <div><p class="eyebrow">Питання</p><h2 class="h2">Часті запитання</h2></div>
    ${faqBlock(faq)}
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Інші категорії</p><h2 class="h2">Можливо, вас зацікавить</h2></div></div>
    ${otherCats(p, c.key)}
  </div>
</section>
${ctaBand(p, { title: `Запишіться на ${c.letter === 'E' ? 'категорію з причепом' : `категорію ${c.letter}`}`, cat: c.letter, source: c.slug })}`;
  out(path, layout({
    title: `${c.metaTitle} | ${site.name}`,
    desc: c.metaDesc,
    path, depth: depthOf(path), body,
    schema: [crumbsLd([[c.title, path]]), faqLd(faq), {
      '@context': 'https://schema.org', '@type': 'Course', name: c.short, description: c.metaDesc,
      provider: { '@type': 'DrivingSchool', name: site.name, url: site.domain + '/' },
      offers: { '@type': 'Offer', category: 'Paid', priceCurrency: 'UAH', price: c.priceFrom },
    }],
  }));
}

/* ======================= ФІЛІЇ ======================= */
{
  const path = 'filialy/';
  const p = P(path);
  const body = `
${pageHero(p, {
  eyebrow: 'Філії',
  title: 'Автошкола поруч із вами — у Харкові та Мерефі',
  lead: `Корпорація Автошкіл — навчальний заклад, класи якого розташовані в різних районах міста: оберіть найближчий. ${branches.length} адрес, а теорію можна проходити й онлайн.`,
  crumbsItems: [['Філії', path]],
  actions: true,
})}
<section class="section section--paper pt-0">
  <div class="container">${branchFinder(p, { heading: 'Адреси філій' })}</div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Інші міста</p><h2 class="h2">Корпорація Автошкіл в інших містах</h2></div></div>
    <ul class="cities">${cities.map((c) => `<li><a href="${c.url}" rel="noopener" class="cities__item"><span>${c.name}</span>${icon('out')}</a></li>`).join('')}
      <li><a href="${p}onlajn-obuchenie/" class="cities__item cities__item--accent"><span>Онлайн по всій Україні</span>${icon('arrow')}</a></li>
    </ul>
  </div>
</section>
${ctaBand(p, { title: 'Не впевнені, яка філія ближча?', sub: 'Залиште номер — підберемо клас за вашою адресою або запропонуємо онлайн-теорію.', source: 'filialy' })}`;
  out(path, layout({
    title: `Філії автошколи у Харкові — ${branches.length} адрес | ${site.name}`,
    desc: `Адреси філій Корпорації Автошкіл у Харкові та Мерефі: Майдан Конституції, Шевченка, Космічна, ХТЗ, Салтівка, Олексіївка, Рогань та інші. Оберіть клас поруч із домом.`,
    path, depth: depthOf(path), body, active: 'filialy', schema: [crumbsLd([['Філії', path]]), orgLd],
  }));
}

for (const b of branches.filter((x) => x.slug)) {
  const path = `${b.slug}/`;
  const p = P(path);
  const label = branchLabel(b);
  const idx = branches.indexOf(b);
  const others = [1, 2, 3].map((k) => branches[(idx + k) % branches.length]);
  const aside = `
  <div class="mapcard card">
    <div class="mapcard__map" data-map="${esc(`${b.street}, ${b.city}`)}">
      <div class="mapcard__ph" aria-hidden="true"><span class="mapcard__pin">${icon('pin')}</span></div>
      <button type="button" class="btn btn--light btn--sm mapcard__btn" data-map-load>${icon('pin')}<span>Показати на карті</span></button>
    </div>
    <dl class="kv kv--stack">
      <div><dt>Адреса</dt><dd>${esc(label)}</dd></div>
      ${b.metro ? `<div><dt>Метро</dt><dd>«${esc(b.metro)}»</dd></div>` : ''}
      ${b.landmark ? `<div><dt>Орієнтир</dt><dd>${esc(b.landmark)}</dd></div>` : ''}
      ${b.room ? `<div><dt>Клас</dt><dd>${esc(b.room)}</dd></div>` : ''}
      ${b.schedule ? `<div><dt>Заняття</dt><dd>${esc(b.schedule)}</dd></div>` : ''}
    </dl>
    <a class="btn btn--ghost btn--block" href="${mapsUrl(b)}" target="_blank" rel="noopener">${icon('route')}<span>Прокласти маршрут</span></a>
  </div>`;
  const title = b.city === 'Харків' ? `Автошкола на ${b.street}` : `Автошкола в Мерефі`;
  const body = `
${pageHero(p, {
  eyebrow: `${b.area}${b.metro ? ` · метро «${b.metro}»` : ''}`,
  title,
  lead: `Очне та онлайн-навчання з досвідченими інструкторами. Навчання на категорії A, B, C, D, E${b.schedule ? `. ${b.schedule}` : ''}.`,
  crumbsItems: [['Філії', 'filialy/'], [label, path]],
  aside,
  extraCls: 'phero--branch',
})}
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Навчання в цій філії</p><h2 class="h2">Категорії та ціни</h2></div></div>
    <div class="catnav">
      ${categories.map((c) => `<a class="catnav__item" href="${p}${c.slug}/"><span class="plate">${c.letter}</span><span class="catnav__txt"><b>${c.title}</b><small>${c.kind} · ${priceLabel(c)}</small></span>${icon('arrow')}</a>`).join('')}
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Шлях до посвідчення</p><h2 class="h2">Як проходить навчання</h2></div></div>
    ${steps()}
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Поруч</p><h2 class="h2">Інші філії</h2></div><a class="link" href="${p}filialy/">Усі ${branches.length} адрес ${icon('arrow')}</a></div>
    <ul class="finder__list">${others.map((o) => branchRow(p, o)).join('')}</ul>
  </div>
</section>
${ctaBand(p, { title: `Запишіться до філії на ${b.street}`, branch: label, source: b.slug })}`;
  out(path, layout({
    title: ((t) => (t.length + 22 <= 70 ? `${t} | ${site.name}` : t))(`${title}${b.metro ? ` — метро ${b.metro}` : ''}`),
    desc: `Філія Корпорації Автошкіл: ${b.city}, ${b.street}. Навчання на категорії A, B, C, D, E — очно та онлайн. Тел. ${site.phoneHuman}.`,
    path, depth: depthOf(path), body, active: 'filialy',
    schema: [crumbsLd([['Філії', 'filialy/'], [label, path]]), {
      '@context': 'https://schema.org', '@type': 'DrivingSchool', name: `${site.name} — ${label}`, telephone: site.phoneIntl,
      url: `${site.domain}/${path}`, parentOrganization: { '@type': 'Organization', name: site.name },
      address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: 'Харківська область', addressCountry: 'UA' },
    }],
  }));
}

/* ======================= ФОРМАТИ ======================= */
{
  const path = 'onlajn-obuchenie/';
  const p = P(path);
  const aside = `
  <div class="livecard card card--dark" aria-hidden="true">
    <div class="livecard__top"><span class="fmt__live"><i></i>LIVE</span><span>Вебінарна кімната</span></div>
    <div class="livecard__screen"><span class="plate plate--xl">B</span><p>Тема заняття:<br><b>Правила дорожнього руху</b></p></div>
    <div class="livecard__chat"><span>${icon('chat')}</span><p>Запитання викладачу — у прямому ефірі</p></div>
  </div>`;
  const body = `
${pageHero(p, {
  eyebrow: 'Онлайн-навчання',
  title: 'Теорія онлайн — у прямому ефірі',
  lead: 'Теоретичні заняття проходять у вебінарній кімнаті в режимі реального часу. Ви можете ставити запитання у прямому ефірі — як у класі, тільки з дому.',
  crumbsItems: [['Онлайн-теорія', path]], aside,
})}
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Переваги формату</p><h2 class="h2">Чому онлайн-теорія зручна</h2></div></div>
    <ol class="why__list why__list--grid" data-reveal-group>
      <li data-reveal><span class="why__n">01</span><div><h3>Не треба їхати на заняття</h3><p>Підключайтеся з дому, роботи чи з дороги.</p></div></li>
      <li data-reveal><span class="why__n">02</span><div><h3>Живий викладач, а не запис</h3><p>Заняття в режимі реального часу, запитання — у прямому ефірі.</p></div></li>
      <li data-reveal><span class="why__n">03</span><div><h3>З будь-якого міста України</h3><p>Корпорація Автошкіл відкриває онлайн-школу по всій Україні.</p></div></li>
    </ol>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Як це працює</p><h2 class="h2">Від заявки до посвідчення</h2></div></div>
    ${steps()}
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Регіональні школи</p><h2 class="h2">Навчання в інших містах</h2></div></div>
    <ul class="cities">${cities.map((c) => `<li><a href="${c.url}" rel="noopener" class="cities__item"><span>${c.name}</span>${icon('out')}</a></li>`).join('')}
    <li><a href="${p}filialy/" class="cities__item cities__item--accent"><span>Харків та Мерефа</span>${icon('arrow')}</a></li></ul>
  </div>
</section>
${ctaBand(p, { title: 'Запишіться на онлайн-теорію', branch: 'online', source: 'online' })}`;
  out(path, layout({
    title: `Автошкола онлайн — теорія в прямому ефірі | ${site.name}`,
    desc: 'Онлайн-теорія в автошколі: заняття у вебінарній кімнаті в режимі реального часу, запитання в прямому ефірі. Онлайн-школа по всій Україні.',
    path, depth: depthOf(path), body, schema: [crumbsLd([['Онлайн-теорія', path]])],
  }));
}

{
  const path = 'gruppa-vyhodnogo-dnja/';
  const p = P(path);
  const weekend = branches.filter((b) => b.schedule && b.schedule.includes('вихідні'));
  const aside = `
  <div class="weekcard card" aria-hidden="true">
    <p class="weekcard__label">Тиждень учня групи вихідного дня</p>
    <ol class="week">${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'].map((d, i) => `<li class="${i > 4 ? 'is-on' : ''}"><span>${d}</span><i>${i > 4 ? 'Заняття' : 'Робота'}</i></li>`).join('')}</ol>
  </div>`;
  const body = `
${pageHero(p, {
  eyebrow: 'Група вихідного дня',
  title: 'Навчання у вихідні — без відриву від роботи',
  lead: 'Працюєте чи навчаєтеся в будні? Займайтеся у вихідні дні: заняття групи вихідного дня проходять у суботу та неділю.',
  crumbsItems: [['Група вихідного дня', path]], aside,
})}
<section class="section section--paper">
  <div class="container two-col">
    <div>
      <p class="eyebrow">Кому підходить</p>
      <h2 class="h2">Для тих, у кого будні розписані</h2>
      <ul class="ticks">
        <li>${icon('check')}<span>Працюєте за графіком 5/2 і не встигаєте на вечірні заняття</span></li>
        <li>${icon('check')}<span>Навчаєтеся в університеті чи коледжі</span></li>
        <li>${icon('check')}<span>Хочете поєднати теорію онлайн із заняттями у вихідні</span></li>
      </ul>
    </div>
    <div>
      <p class="eyebrow">Філії з заняттями у вихідні</p>
      <ul class="finder__list finder__list--tight">${weekend.map((b) => branchRow(p, b)).join('')}</ul>
      <p class="muted small">Розклад груп в інших філіях уточнюйте за телефоном <a href="tel:${site.phone}">${site.phoneHuman}</a>.</p>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Категорії</p><h2 class="h2">На що можна навчатися</h2></div></div>
    ${otherCats(p, null)}
  </div>
</section>
${ctaBand(p, { title: 'Запишіться до групи вихідного дня', source: 'weekend' })}`;
  out(path, layout({
    title: `Група вихідного дня — автошкола у вихідні, Харків | ${site.name}`,
    desc: 'Автошкола у вихідні дні в Харкові: група вихідного дня для тих, хто працює чи навчається в будні. Категорії A, B, C, D, E.',
    path, depth: depthOf(path), body, schema: [crumbsLd([['Група вихідного дня', path]])],
  }));
}

/* ======================= ПОСЛУГИ ======================= */
const svcPages = {
  'zamena-vostanovlenye-vodytelskoho-udostoverenyia': {
    eyebrow: 'Посвідчення водія',
    h1: 'Заміна та відновлення посвідчення водія',
    lead: 'Хочете замінити посвідчення через два роки після отримання, після зміни прізвища або відновити його у разі втрати? Корпорація Автошкіл допоможе вам у вирішенні цих завдань.',
    meta: 'Заміна та відновлення посвідчення водія в Харкові: через два роки після отримання, після зміни прізвища, у разі втрати. Допомога Корпорації Автошкіл.',
    content: `
    <div class="two-col">
      <div>
        <p class="eyebrow">Коли це потрібно</p>
        <h2 class="h2">Три типові ситуації</h2>
        <ul class="cases">
          <li><span class="cases__n">01</span><div><h3>Минуло два роки</h3><p>Заміна посвідчення через два роки після його отримання.</p></div></li>
          <li><span class="cases__n">02</span><div><h3>Змінили прізвище</h3><p>Оновлення документа після зміни персональних даних.</p></div></li>
          <li><span class="cases__n">03</span><div><h3>Втратили посвідчення</h3><p>Відновлення документа у разі втрати.</p></div></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow">Важливо знати</p>
        <h2 class="h2">Чи потрібні іспити?</h2>
        <div class="note">
          <p><b>Під час планового обміну — ні.</b> Складати теоретичний або практичний іспити заново не потрібно (постанова КМУ № 1007 від 22.09.2021).</p>
          <p><b>Після позбавлення права керування</b> поновлення здійснюється після підготовки в навчальному закладі та успішного складання теоретичного і практичного іспитів у СЦ МВС.</p>
        </div>
        <a class="link" href="../kabmin-onovyv-pravyla-otrymannia-posvidchen-vodiia-ta-dopusku-do-keruvannia-transportom/">Детальніше про зміни правил ${icon('arrow')}</a>
      </div>
    </div>`,
  },
  'pereoformlenye-transportnoho-sredstva': {
    eyebrow: 'Транспортний засіб',
    h1: 'Переоформлення транспортного засобу',
    lead: 'Корпорація Автошкіл допоможе провести процедуру переоформлення транспортного засобу швидко та якісно.',
    meta: 'Допомога з переоформленням транспортного засобу в Харкові — швидко та якісно. Корпорація Автошкіл.',
    content: `
    <div class="two-col">
      <div>
        <p class="eyebrow">Як ми працюємо</p>
        <h2 class="h2">Розкажіть про свою ситуацію</h2>
        <p class="muted">Залиште заявку або зателефонуйте — фахівець уточнить деталі вашої ситуації, підкаже, які документи знадобляться, і пояснить наступні кроки.</p>
      </div>
      <div>
        <ul class="ticks">
          <li>${icon('check')}<span>Консультація щодо вашої ситуації</span></li>
          <li>${icon('check')}<span>Допомога з процедурою переоформлення</span></li>
          <li>${icon('check')}<span>Зв’язок за телефоном <a href="tel:${site.phone}">${site.phoneHuman}</a></span></li>
        </ul>
      </div>
    </div>`,
  },
  'vosstanovlenie-navykov-vozhdenia': {
    eyebrow: 'Для тих, хто вже має права',
    h1: 'Відновлення навичок водіння',
    lead: 'Маєте посвідчення, але давно не сідали за кермо? Ми допоможемо вам відновити навички водіння з досвідченим інструктором.',
    meta: 'Відновлення навичок водіння з досвідченим інструктором у Харкові. Для тих, хто має посвідчення, але давно не водив. Механіка або автомат.',
    content: `
    <div class="two-col">
      <div>
        <p class="eyebrow">Кому підходить</p>
        <h2 class="h2">Знову впевнено за кермом</h2>
        <ul class="ticks">
          <li>${icon('check')}<span>Отримали права давно й майже не водили</span></li>
          <li>${icon('check')}<span>Мали тривалу перерву у водінні</span></li>
          <li>${icon('check')}<span>Пересідаєте з механіки на автомат або навпаки</span></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow">Автомобілі</p>
        <h2 class="h2">Механіка або автомат</h2>
        ${fleetBlock()}
      </div>
    </div>`,
  },
  'kod-95': {
    eyebrow: 'Для професійних водіїв',
    h1: 'Курс «Код 95» для водіїв-міжнародників',
    lead: 'Курс підвищення кваліфікації водіїв-міжнародників «Код 95», що дозволяє працювати в країнах Євросоюзу.',
    meta: 'Курс підвищення кваліфікації водіїв-міжнародників «Код 95» — дозволяє працювати в країнах ЄС. Корпорація Автошкіл.',
    content: `
    <div class="two-col">
      <div>
        <p class="eyebrow">Що це</p>
        <h2 class="h2">Професійна кваліфікація для роботи в ЄС</h2>
        <p class="muted">«Код 95» — відмітка про професійну кваліфікацію водія, яку вимагають у країнах Євросоюзу від водіїв вантажного та пасажирського транспорту.</p>
      </div>
      <div>
        <p class="eyebrow">Кому підходить</p>
        <ul class="ticks">
          <li>${icon('check')}<span>Водіям вантажних автомобілів (категорії C, CE)</span></li>
          <li>${icon('check')}<span>Водіям автобусів (категорії D, DE)</span></li>
          <li>${icon('check')}<span>Тим, хто планує працювати на міжнародних перевезеннях</span></li>
        </ul>
        <p class="muted small">Тривалість курсу, вартість і дати найближчого набору уточнюйте в менеджера.</p>
      </div>
    </div>`,
  },
  'shkola-instruktoriv-z-vodinnia-iak-staty-instruktorom': {
    eyebrow: 'Кар’єра інструктора',
    h1: 'Школа інструкторів з водіння',
    lead: 'Хочете офіційно навчати водінню? Ми забезпечуємо повний супровід на кожному етапі — без зайвої бюрократії та складних схем.',
    meta: 'Як стати інструктором з водіння: програма «під ключ» — підготовка до іспитів, навички викладання, документи для державної атестації. Корпорація Автошкіл.',
    content: `
    <div>
      <p class="eyebrow">Програма «під ключ»</p>
      <h2 class="h2">Що входить у підготовку</h2>
      <ol class="why__list why__list--grid why__list--4">
        <li><span class="why__n">01</span><div><h3>Теоретичні іспити</h3><p>Підготовка до теоретичних іспитів.</p></div></li>
        <li><span class="why__n">02</span><div><h3>Навички викладання</h3><p>Практичні навички роботи з учнями.</p></div></li>
        <li><span class="why__n">03</span><div><h3>Документи</h3><p>Оформлення документів для державної атестації.</p></div></li>
        <li><span class="why__n">04</span><div><h3>Автомобіль</h3><p>Поради щодо підготовки авто для навчання.</p></div></li>
      </ol>
    </div>`,
  },
};

for (const s of services) {
  const d = svcPages[s.slug];
  const path = `${s.slug}/`;
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: d.eyebrow, title: d.h1, lead: d.lead, crumbsItems: [['Послуги', 'posluhy/'], [s.title, path]] })}
<section class="section section--paper"><div class="container">${d.content}</div></section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Інші послуги</p><h2 class="h2">Також допоможемо</h2></div></div>
    <ul class="srv">${services.filter((x) => x !== s).map((x) => `<li><a class="srv__row" href="${p}${x.slug}/"><span class="srv__ico">${icon(x.icon)}</span><span class="srv__txt"><b>${x.title}</b><small>${x.short}</small></span><span class="srv__go">${icon('arrow')}</span></a></li>`).join('')}</ul>
  </div>
</section>
${ctaBand(p, { title: 'Залиште заявку — проконсультуємо', sub: 'Передзвонимо, уточнимо деталі та пояснимо наступні кроки.', cat: 'other', source: s.slug })}`;
  out(path, layout({
    title: `${d.h1} | ${site.name}`, desc: d.meta, path, depth: depthOf(path), body, active: 'posluhy',
    schema: [crumbsLd([['Послуги', 'posluhy/'], [s.title, path]])],
  }));
}

{
  const path = 'posluhy/';
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: 'Послуги', title: 'Усе, що пов’язано з правами — в одному місці', lead: 'Окрім навчання на нові категорії, допомагаємо із заміною та відновленням посвідчення, переоформленням транспортного засобу, відновленням навичок водіння та професійною підготовкою.', crumbsItems: [['Послуги', path]] })}
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Навчання</p><h2 class="h2">Нові категорії</h2></div></div>
    ${otherCats(p, null)}
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Інші послуги</p><h2 class="h2">Документи та професійна підготовка</h2></div></div>
    <ul class="srv">${services.map((x) => `<li><a class="srv__row" href="${p}${x.slug}/"><span class="srv__ico">${icon(x.icon)}</span><span class="srv__txt"><b>${x.title}</b><small>${x.short}</small></span><span class="srv__go">${icon('arrow')}</span></a></li>`).join('')}</ul>
  </div>
</section>
${ctaBand(p, { source: 'posluhy' })}`;
  out(path, layout({ title: `Послуги автошколи у Харкові | ${site.name}`, desc: 'Навчання на категорії A–E, заміна та відновлення посвідчення водія, переоформлення ТЗ, відновлення навичок водіння, «Код 95», школа інструкторів.', path, depth: depthOf(path), body, active: 'posluhy', schema: [crumbsLd([['Послуги', path]])] }));
}

/* ======================= ПРО НАС ======================= */
{
  const path = 'o-nas/';
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: 'Про нас', title: 'Мета Корпорації Автошкіл', lead: 'Наша мета — зробити навчання зручним і ефективним, щоб ви не лише успішно склали іспити в сервісному центрі, а й отримали посвідчення водія.', crumbsItems: [['Про нас', path]], actions: false })}
<section class="section section--paper">
  <div class="container about">
    <blockquote class="bigquote"><p>Ми хочемо, щоб на наших дорогах було більше відповідальних водіїв.</p></blockquote>
    <div class="about__txt">
      <p>Корпорація Автошкіл — це навчальний заклад, класи якого розташовані в різних районах міста. Ви можете обрати клас поблизу та програму навчання, яка підходить саме вам.</p>
      <p>Ми навчаємо на категорії A, B, C, D та E — очно та онлайн. Теоретичні заняття проходять у класі або у вебінарній кімнаті в режимі реального часу, практичні — з інструктором на механіці чи автоматі.</p>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <dl class="stats" data-reveal-group>
      <div data-reveal><dt>${branches.length}</dt><dd>адрес у Харкові та Мерефі</dd></div>
      <div data-reveal><dt>A–E</dt><dd>категорії: від мотоцикла до автопоїзда</dd></div>
      <div data-reveal><dt>3</dt><dd>формати: онлайн, у класі, у вихідні</dd></div>
      <div data-reveal><dt>${cities.length + 1}</dt><dd>міста: Харків, Київ, Полтава, Черкаси</dd></div>
    </dl>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="sec-head"><div><p class="eyebrow">Як ми навчаємо</p><h2 class="h2">Шлях до посвідчення</h2></div></div>
    ${steps()}
  </div>
</section>
${ctaBand(p, { source: 'o-nas' })}`;
  out(path, layout({ title: `Про нас — мета Корпорації Автошкіл`, desc: 'Корпорація Автошкіл — навчальний заклад із класами в різних районах Харкова. Наша мета — зробити навчання зручним і ефективним.', path, depth: depthOf(path), body, active: 'o-nas', schema: [crumbsLd([['Про нас', path]])] }));
}

/* ======================= КОНТАКТИ ======================= */
{
  const path = 'kontakty/';
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: 'Контакти', title: 'Зв’яжіться з нами', lead: 'Зателефонуйте або залиште заявку — відповімо на запитання про навчання, ціни та розклад і підберемо найближчу філію.', crumbsItems: [['Контакти', path]], actions: false })}
<section class="section section--paper pt-0">
  <div class="container contacts">
    <div class="contacts__info">
      <a class="contacts__phone" href="tel:${site.phone}" data-track="phone"><small>Телефон</small><b>${site.phoneIntl}</b></a>
      <div class="contacts__block">
        <p class="eyebrow">Філії у Харкові та Мерефі</p>
        <ul class="contacts__list">${branches.map((b) => `<li>${b.slug ? `<a href="${p}${b.slug}/">${esc(branchLabel(b))}</a>` : esc(branchLabel(b))}${b.metro ? ` <span class="muted">· м. ${esc(b.metro)}</span>` : ''}</li>`).join('')}</ul>
      </div>
      <div class="contacts__block">
        <p class="eyebrow">Інші міста</p>
        <ul class="cities cities--inline">${cities.map((c) => `<li><a href="${c.url}" rel="noopener" class="cities__item"><span>${c.name}</span>${icon('out')}</a></li>`).join('')}</ul>
      </div>
    </div>
    <div class="card contacts__form">${leadForm({ heading: 'Напишіть нам', sub: 'Передзвонимо найближчим часом', source: 'kontakty' })}</div>
  </div>
</section>`;
  out(path, layout({ title: `Контакти автошколи у Харкові | ${site.name}`, desc: `Телефон Корпорації Автошкіл: ${site.phoneIntl}. Адреси ${branches.length} філій у Харкові та Мерефі, регіональні школи в Києві, Полтаві та Черкасах.`, path, depth: depthOf(path), body, active: 'kontakty', schema: [crumbsLd([['Контакти', path]]), orgLd] }));
}

/* ======================= НОВИНИ ======================= */
const articleSlug = 'kabmin-onovyv-pravyla-otrymannia-posvidchen-vodiia-ta-dopusku-do-keruvannia-transportom';
{
  const path = 'novosti/';
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: 'Новини', title: 'Новини та корисні матеріали', lead: 'Зміни в правилах, поради та новини Корпорації Автошкіл.', crumbsItems: [['Новини', path]], actions: false })}
<section class="section section--paper pt-0">
  <div class="container">
    <ul class="news">
      <li><a class="news__item" href="${p}${articleSlug}/"><span class="tag">Законодавство</span><h2 class="h3">Кабмін оновив правила отримання посвідчень водія та допуску до керування транспортом</h2><p>Що змінила постанова № 1007 від 22 вересня 2021 року: обмін посвідчення та поновлення права керування.</p><span class="link">Читати ${icon('arrow')}</span></a></li>
      <li><a class="news__item" href="${p}shkola-instruktoriv-z-vodinnia-iak-staty-instruktorom/"><span class="tag">Кар’єра</span><h2 class="h3">Школа інструкторів з водіння: як стати інструктором</h2><p>Програма «під ключ»: підготовка до іспитів, навички викладання, документи для державної атестації.</p><span class="link">Читати ${icon('arrow')}</span></a></li>
    </ul>
  </div>
</section>
${ctaBand(p, { source: 'novosti' })}`;
  out(path, layout({ title: `Новини — ${site.name}`, desc: 'Новини Корпорації Автошкіл: зміни правил отримання посвідчень водія, поради та корисні матеріали.', path, depth: depthOf(path), body, schema: [crumbsLd([['Новини', path]])] }));
}
{
  const path = `${articleSlug}/`;
  const p = P(path);
  const body = `
${pageHero(p, { eyebrow: 'Законодавство', title: 'Кабмін оновив правила отримання посвідчень водія та допуску до керування транспортом', lead: 'Постанова Кабінету Міністрів України від 22 вересня 2021 року № 1007 змінює порядок видачі посвідчень водія.', crumbsItems: [['Новини', 'novosti/'], ['Зміни правил', path]], actions: false })}
<section class="section section--paper pt-0">
  <div class="container prose">
    <h2>Чи потрібно складати іспити під час обміну посвідчення?</h2>
    <p><b>Ні.</b> Під час планового обміну посвідчення водія складати теоретичний або практичний іспити заново не потрібно.</p>
    <h2>Як поновити право керування після позбавлення?</h2>
    <p>Поновлення права керування транспортними засобами в такому випадку здійснюється після підготовки в навчальному закладі та після успішного складання теоретичного і практичного іспитів у сервісному центрі МВС.</p>
    <div class="note"><p>Потрібна допомога із заміною чи відновленням посвідчення? <a href="${p}zamena-vostanovlenye-vodytelskoho-udostoverenyia/">Дізнайтеся більше про послугу</a> або зателефонуйте <a href="tel:${site.phone}">${site.phoneHuman}</a>.</p></div>
  </div>
</section>
${ctaBand(p, { source: 'article' })}`;
  out(path, layout({ title: `Кабмін оновив правила отримання посвідчень водія | ${site.name}`, desc: 'Постанова КМУ № 1007 від 22.09.2021: під час планового обміну посвідчення іспити не потрібні; поновлення права після позбавлення — після навчання та іспитів у СЦ МВС.', path, depth: depthOf(path), body, schema: [crumbsLd([['Новини', 'novosti/'], ['Зміни правил', path]]), { '@context': 'https://schema.org', '@type': 'Article', headline: 'Кабмін оновив правила отримання посвідчень водія та допуску до керування транспортом', publisher: { '@type': 'Organization', name: site.name } }] }));
}

/* ======================= СЛУЖБОВІ ======================= */
{
  const path = 'dyakuyemo/';
  const p = P(path);
  const body = `
<section class="state">
  <div class="container state__in">
    <span class="state__ico">${icon('check')}</span>
    <h1 class="h1">Дякуємо! Заявку отримано</h1>
    <p class="phero__lead">Ми зателефонуємо вам найближчим часом, щоб підібрати філію, формат і розклад. Якщо хочете швидше — телефонуйте самі.</p>
    <div class="phero__actions">${phoneLink('btn btn--primary btn--lg')}<a class="btn btn--ghost btn--lg" href="${p}">На головну</a></div>
    <div class="state__more"><p class="eyebrow">Поки чекаєте</p>
      <ul class="state__links"><li><a class="link" href="${p}filialy/">Подивитися філії ${icon('arrow')}</a></li><li><a class="link" href="${p}onlajn-obuchenie/">Як проходить онлайн-теорія ${icon('arrow')}</a></li><li><a class="link" href="${p}kategorija-b/">Категорія B: ціни та автопарк ${icon('arrow')}</a></li></ul>
    </div>
  </div>
</section>`;
  out(path, layout({ title: `Дякуємо за заявку — ${site.name}`, desc: 'Заявку отримано. Ми зателефонуємо найближчим часом.', path, depth: depthOf(path), body, noindex: true }));
}
{
  // 404 — абсолютні шляхи, бо сервер віддає її з будь-якої глибини
  const body = `
<section class="state">
  <div class="container state__in">
    <span class="plate plate--xl state__plate">404</span>
    <h1 class="h1">Схоже, ви з’їхали з маршруту</h1>
    <p class="phero__lead">Такої сторінки немає. Поверніться на головну або оберіть потрібний розділ.</p>
    <div class="phero__actions"><a class="btn btn--primary btn--lg" href="/">На головну</a><a class="btn btn--ghost btn--lg" href="/filialy/">Філії</a></div>
  </div>
</section>`;
  const html = layout({ title: `Сторінку не знайдено — ${site.name}`, desc: 'Сторінку не знайдено.', path: '404.html', depth: 0, body, noindex: true })
    .replaceAll('href="./', 'href="/').replaceAll('src="./', 'src="/');
  out('404.html', html);
}

/* ======================= SEO-файли ======================= */
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((x) => x !== 'dyakuyemo/').map((x) => `  <url><loc>${site.domain}/${x}</loc><lastmod>${today}</lastmod><priority>${x === '' ? '1.0' : x.startsWith('kategorija') ? '0.9' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nDisallow: /dyakuyemo/\n\nSitemap: ${site.domain}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages + 404 → ${ROOT}`);
