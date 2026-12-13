(() => {
  'use strict';

  const doc = document.documentElement;
  doc.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CONFIG = window.DS_CONFIG || {};
  const BASE = (() => {
    const s = document.currentScript || $('script[src*="assets/js/main.js"]');
    return s ? new URL('../../', s.src).href : '/';
  })();

  /* ---------- UTM-мітки: зберігаємо на сесію ---------- */
  try {
    const q = new URLSearchParams(location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'].forEach((k) => {
      if (q.get(k)) utm[k] = q.get(k);
    });
    if (Object.keys(utm).length) sessionStorage.setItem('ds_utm', JSON.stringify(utm));
  } catch (e) { /* приватний режим */ }

  /* ---------- Хедер ---------- */
  const hdr = $('[data-hdr]');
  const onScroll = () => hdr && hdr.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Мега-меню ---------- */
  $$('[data-mega]').forEach((btn) => {
    const item = btn.closest('.nav__item--mega');
    const set = (open) => {
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!item.classList.contains('is-open')));
    item.addEventListener('mouseenter', () => btn.setAttribute('aria-expanded', 'true'));
    item.addEventListener('mouseleave', () => set(false));
    document.addEventListener('click', (e) => { if (!item.contains(e.target)) set(false); });
    item.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  });

  /* ---------- Мобільне меню ---------- */
  const drawer = $('[data-drawer]');
  const burger = $('[data-burger]');
  let lastFocus = null;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('has-modal');
    setTimeout(() => $('[data-drawer-close]', drawer).focus(), 50);
  };
  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('has-modal');
    setTimeout(() => { drawer.hidden = true; }, reduceMotion ? 0 : 320);
    if (lastFocus) lastFocus.focus();
  };
  if (drawer && burger) {
    burger.addEventListener('click', openDrawer);
    $('[data-drawer-close]', drawer).addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'Tab') {
        const f = $$('a, button', drawer).filter((el) => el.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => { if (a.getAttribute('href').startsWith('#')) closeDrawer(); }));
    window.addEventListener('resize', () => { if (window.innerWidth > 1024 && !drawer.hidden) closeDrawer(); });
  }

  /* ---------- Модальне вікно заявки ---------- */
  const modal = $('#lead-modal');
  const openModal = (opts = {}) => {
    if (!modal) return;
    if (drawer && !drawer.hidden) closeDrawer();
    const form = $('form', modal);
    resetForm(form);
    $$('input[name="category"]', form).forEach((r) => { r.checked = !!opts.cat && r.value.toLowerCase() === String(opts.cat).toLowerCase(); });
    const sel = $('select[name="branch"]', form);
    if (sel) sel.value = opts.branch && $$('option', sel).some((o) => o.value === opts.branch) ? opts.branch : '';
    $('input[name="source"]', form).value = 'modal:' + (opts.from || location.pathname);
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    document.body.classList.add('has-modal');
    setTimeout(() => $('input[name="name"]', form).focus(), 60);
  };
  const closeModal = () => { if (modal.open) modal.close(); };
  if (modal) {
    modal.addEventListener('close', () => document.body.classList.remove('has-modal'));
    $('[data-modal-close]', modal).addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    openModal({ cat: t.dataset.cat, branch: t.dataset.branch, from: location.pathname });
  });

  /* ---------- Форми ---------- */
  const digits = (v) => v.replace(/\D/g, '');
  const formatPhone = (v) => {
    let d = digits(v);
    if (d.startsWith('380')) d = d.slice(3);
    else if (d.startsWith('80') && d.length >= 11) d = d.slice(2);
    // код оператора не починається з 0: «+380 067…» або «067…» → «67…»
    if (d.startsWith('0')) d = d.slice(1);
    d = d.slice(0, 9);
    if (!d.length) return '';
    let out = '+380';
    if (d.length > 0) out += ' ' + d.slice(0, 2);
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += ' ' + d.slice(5, 7);
    if (d.length > 7) out += ' ' + d.slice(7, 9);
    return out;
  };
  const phoneValid = (v) => /^380\d{9}$/.test(digits(v));

  const setErr = (input, msg) => {
    const field = input.closest('.field');
    field.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const err = $('.field__err', field);
    if (err) err.textContent = msg || '';
    if (msg && err) { err.id = err.id || input.id + '-err'; input.setAttribute('aria-describedby', err.id); }
  };
  const validate = (form) => {
    let ok = true;
    const name = form.elements.name;
    const phone = form.elements.phone;
    if (name.value.trim().length < 2) { setErr(name, 'Вкажіть, будь ласка, ваше ім’я'); ok = false; } else setErr(name, '');
    if (!phoneValid(phone.value)) { setErr(phone, 'Перевірте номер: +380 XX XXX XX XX'); ok = false; } else setErr(phone, '');
    return ok;
  };
  function resetForm(form) {
    if (!form) return;
    form.reset();
    $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
    $$('.field__err', form).forEach((e) => { e.textContent = ''; });
    const st = $('.lead-form__status', form);
    st.textContent = ''; st.className = 'lead-form__status';
  }

  $$('[data-phone]').forEach((input) => {
    const toEnd = () => { const n = input.value.length; try { input.setSelectionRange(n, n); } catch (e) { /* ignore */ } };
    input.addEventListener('focus', () => {
      if (!input.value) input.value = '+380 ';
      toEnd();
      requestAnimationFrame(toEnd);
    });
    input.addEventListener('blur', () => { if (digits(input.value) === '380') input.value = ''; });
    input.addEventListener('input', () => {
      const pos = input.selectionStart === input.value.length;
      let raw = input.value;
      // символ, вставлений перед автопрефіксом («0+380 »), — прибираємо префікс
      if (raw.indexOf('+380') > 0) raw = raw.replace('+380', '');
      input.value = formatPhone(raw) || (raw ? '+380 ' : '');
      if (pos) input.setSelectionRange(input.value.length, input.value.length);
      if (input.closest('.field').classList.contains('is-invalid') && phoneValid(input.value)) setErr(input, '');
    });
  });
  $$('[data-lead-form] input[name="name"]').forEach((i) => i.addEventListener('input', () => {
    if (i.closest('.field').classList.contains('is-invalid') && i.value.trim().length >= 2) setErr(i, '');
  }));

  $$('[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) {
        const bad = $('.is-invalid input', form);
        if (bad) bad.focus();
        return;
      }
      const btn = $('button[type="submit"]', form);
      const status = $('.lead-form__status', form);
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.website) return; // бот
      delete data.website;
      data.phone = '+' + digits(data.phone);
      data.page = location.href;
      data.title = document.title;
      data.sentAt = new Date().toISOString();
      try { Object.assign(data, JSON.parse(sessionStorage.getItem('ds_utm') || '{}')); } catch (err) { /* ignore */ }

      btn.setAttribute('aria-busy', 'true');
      btn.disabled = true;
      status.className = 'lead-form__status';
      status.textContent = 'Надсилаємо…';
      try {
        if (CONFIG.endpoint) {
          const res = await fetch(CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        } else {
          console.info('[DS] Заявку сформовано, але endpoint не налаштовано (assets/js/config.js):', data);
          await new Promise((r) => setTimeout(r, 500));
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'lead_submit', lead_category: data.category || '', lead_branch: data.branch || '', lead_source: data.source || '' });
        try { sessionStorage.setItem('ds_lead_name', data.name); } catch (err) { /* ignore */ }
        status.classList.add('is-ok');
        status.textContent = 'Дякуємо! Заявку надіслано.';
        location.href = BASE + (CONFIG.thankYouPath || 'dyakuyemo/');
      } catch (err) {
        status.classList.add('is-err');
        status.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380687780077">068 778 00 77</a>';
        btn.removeAttribute('aria-busy');
        btn.disabled = false;
      }
    });
  });

  /* ---------- Таби категорій ---------- */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      if (window.innerWidth <= 1024) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = e.key;
        let n = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- Пошук філій ---------- */
  const plural = (n) => {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'адреса';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'адреси';
    return 'адрес';
  };
  $$('[data-finder]').forEach((root) => {
    const input = $('[data-finder-input]', root);
    const items = $$('[data-branch-item]', root);
    const count = $('[data-finder-count]', root);
    const word = $('[data-finder-word]', root);
    const empty = $('[data-finder-empty]', root);
    const norm = (s) => s.toLowerCase().replace(/[’'ʼ`«»".,]/g, '').replace(/\s+/g, ' ').trim();
    const limit = Number(root.dataset.limit || 0);
    const more = $('[data-finder-more]', root);
    if (limit && more) {
      items.forEach((it, i) => it.classList.toggle('is-extra', i >= limit));
      root.classList.add('is-collapsed');
      more.addEventListener('click', () => {
        root.classList.remove('is-collapsed');
        more.hidden = true;
        more.setAttribute('aria-expanded', 'true');
        const next = items[limit] && $('a, button', items[limit]);
        if (next) next.focus({ preventScroll: true });
      });
    }
    const run = () => {
      if (limit && more && input.value.trim()) { root.classList.remove('is-collapsed'); more.hidden = true; }
      else if (limit && more && more.getAttribute('aria-expanded') !== 'true') { root.classList.add('is-collapsed'); more.hidden = false; }
      const q = norm(input.value);
      let n = 0;
      items.forEach((it) => {
        const hit = !q || q.split(' ').every((w) => norm(it.dataset.search).includes(w));
        it.hidden = !hit;
        if (hit) n++;
      });
      count.textContent = n;
      word.textContent = plural(n);
      empty.hidden = n > 0;
    };
    input.addEventListener('input', run);
    run();
  });

  /* ---------- Карта (завантаження за кліком) ---------- */
  $$('[data-map-load]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = btn.closest('[data-map]');
      const f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(box.dataset.map + ', Україна') + '&output=embed';
      f.title = 'Карта: ' + box.dataset.map;
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      box.innerHTML = '';
      box.appendChild(f);
    });
  });

  /* ---------- Поява блоків ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el, i) => {
      if (!el.style.getPropertyValue('--d')) {
        const sib = Array.from(el.parentElement.children).indexOf(el);
        el.style.setProperty('--d', String(sib));
      }
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Мобільна панель: ховаємо, коли видно форму або футер ---------- */
  const mbar = $('[data-mbar]');
  if (mbar && 'IntersectionObserver' in window) {
    const visible = new Set();
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      mbar.classList.toggle('is-hidden', visible.size > 0);
    }, { threshold: 0.15 });
    $$('main [data-lead-form], .ftr__bottom').forEach((el) => io2.observe(el));
  }

  /* ---------- Сторінка подяки: персоналізація ---------- */
  if (/\/dyakuyemo\/?$/.test(location.pathname)) {
    try {
      const n = sessionStorage.getItem('ds_lead_name');
      const h = $('main h1');
      if (n && h) h.textContent = `Дякуємо, ${n}! Заявку отримано`;
    } catch (e) { /* ignore */ }
  }
})();
