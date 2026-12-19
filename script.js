'use strict';

/* ================= DATA — edit here ================= */
// id: latin letters, digits, dashes. tags: keys from TAGS below (or any plain text).
// Сторонние игры должны жить на ОТДЕЛЬНОМ домене (другой origin), иначе они смогут добраться до данных сайта.
// Например: 'https://metior-games.pages.dev'. Пока пусто — игры берутся с этого же сайта (безопасный режим без localStorage).
const GAMES_ORIGIN = '';
// url, icon и cover — пути внутри GAMES_ORIGIN (или сайта, если он пустой).
// icon — квадратная иконка (плитка в каталоге), cover — широкая обложка (шапка карточки игры), desc — описание {en, ru}, абзацы через пустую строку.
// coverRatio — пропорции обложки (ширина/высота, по умолчанию 2.2). perms — разрешения для игры в iframe (camera, microphone, screen-wake-lock).
// trusted: true — только для СВОИХ игр: даёт игре доступ к localStorage и камере (allow-same-origin). Чужие игры так не помечайте.
// Необязательные поля: plays — число запусков (потом придёт из статистики), featured: true — закрепить в «Популярном».
// Если icon нет, иконка рисуется сама: цветной градиент и первая буква названия.
const GAMES = [
  {
    id: 'box-parkour', title: 'Box Parkour', author: 'Metior', tags: ['parkour', '3d', 'adventure'],
    icon: 'games/box-parkour/icon.webp', cover: 'games/box-parkour/cover.webp', coverRatio: 2.5, url: 'games/box-parkour/index.html',
    desc: {
      en: 'Run, jump and climb through colorful 3D obstacle courses as a box-headed hero.\n\nBeat levels in Adventure mode or see how far you can get in Endless Run. Collect coins and spend them in the shop on outfits, hats, pets, trails and emotes.\n\nControls: WASD to run, Shift to sprint, Space to jump, E for emotes. On a phone use the on-screen stick and buttons. Best played in landscape.',
      ru: 'Бегай, прыгай и взбирайся по яркой 3D-полосе препятствий за героя с коробкой вместо головы.\n\nПроходи уровни в режиме Adventure или проверь, как далеко сможешь убежать в Endless Run. Собирай монеты и покупай в магазине одежду, шляпы, питомцев, следы и эмоции.\n\nУправление: WASD — бег, Shift — ускорение, пробел — прыжок, E — эмоция. На телефоне — стик и кнопки на экране. Лучше играть в горизонтальном режиме.'
    }
  },
  {
    id: 'tracear', title: 'TraceAR', author: 'Metior', tags: ['tool', 'art'], perms: ['camera', 'screen-wake-lock'], trusted: true,
    icon: 'games/tracear/icon.webp', cover: 'games/tracear/cover.webp', coverRatio: 1.78, url: 'games/tracear/index.html',
    desc: {
      en: 'Trace any picture by hand with your phone camera. Pick a photo, point the camera at a sheet of paper, and the image appears on screen at the opacity you choose. Just draw over it with a pencil.\n\nMove the image with one finger, scale and rotate it with two, double-tap to reset. You can flip it, switch to outline mode, turn on a grid or lock the image in place.\n\nThe camera only shows the picture live. Nothing is recorded or uploaded. Works best with the phone held steady over the paper, for example on a stand.',
      ru: 'Обводи любую картинку от руки с помощью камеры телефона. Выбери фото, наведи камеру на лист бумаги, и изображение появится на экране с нужной прозрачностью. Остаётся обвести его карандашом.\n\nДвигай картинку одним пальцем, масштабируй и поворачивай двумя, двойной тап сбрасывает положение. Можно отразить изображение, включить режим контура или сетку и зафиксировать картинку.\n\nКамера нужна только для живого изображения: ничего не записывается и не отправляется. Лучше всего держать телефон неподвижно над листом, например на подставке.'
    }
  },
  // Пример новой игры — скопируйте блок и поправьте:
  // { id: 'my-game', title: 'My Game', author: 'Имя автора', tags: ['arcade'], icon: 'games/my-game/icon.webp', cover: 'games/my-game/cover.webp', url: 'games/my-game/index.html', desc: { en: '…', ru: '…' } },
];
const TAGS = {
  arcade: { en: 'Arcade', ru: 'Аркада' }, space: { en: 'Space', ru: 'Космос' },
  adventure: { en: 'Adventure', ru: 'Приключения' }, pixel: { en: 'Pixel art', ru: 'Пиксель-арт' },
  classic: { en: 'Classic', ru: 'Классика' }, parkour: { en: 'Parkour', ru: 'Паркур' }, '3d': { en: '3D', ru: '3D' }, tool: { en: 'Tool', ru: 'Инструмент' }, art: { en: 'Drawing', ru: 'Рисование' }
};
// Slider: новости и анонсы. href — ссылка, куда ведёт слайд.
const NEWS = [
  { tag: { en: 'News', ru: 'Новости' }, title: { en: 'Welcome to Metior', ru: 'Добро пожаловать в Metior' }, text: { en: 'Play HTML5 games right in your browser — no install needed.', ru: 'Играйте в HTML5-игры прямо в браузере — без установки.' }, href: '#games' },
  { tag: { en: 'Update', ru: 'Обновление' }, title: { en: 'New games every week', ru: 'Новые игры каждую неделю' }, text: { en: 'Follow the catalog: we add fresh projects.', ru: 'Следите за каталогом: добавляем свежие проекты.' }, href: '#games' }
];
/* ================= Languages (English by default) ================= */
const I18N = {
  en: {
    title_home: 'Metior — HTML5 games in your browser', title_privacy: 'Privacy Policy — Metior',
    search_ph: 'Search games…', search_aria: 'Search games', menu_aria: 'Menu', sections: 'Sections',
    catalog: 'Catalog', news: 'News', recent: 'Recently played', popular: 'Popular', new_games: 'New', recent_empty: "You haven't played anything yet.", about: 'About', privacy: 'Privacy Policy',
    contacts: 'Contacts', settings: 'Settings', esc_note: 'Press Esc to close', games: 'Games',
    filter_aria: 'Filter by tag', all: 'All', favorites: 'Favorites', empty: 'Nothing found. Try another search or tag.',
    play: 'Play', about_game: 'About the game', by: 'By', fav_aria: 'Add to favorites', back: 'Back to catalog', fullscreen: 'Fullscreen',
    about_title: 'About the author',
    about_text: 'Metior is a small showcase of browser HTML5 games. Play free, with no install or sign-up. Want to submit your game or suggest an idea? Write to',
    rights: 'Games belong to their authors.', language: 'Language',
    news_aria: 'News and announcements', close: 'Close', slide: 'Slide', coming_soon: 'No games yet — new ones are coming soon.'
  },
  ru: {
    title_home: 'Metior — HTML5-игры в браузере', title_privacy: 'Политика конфиденциальности — Metior',
    search_ph: 'Поиск игр…', search_aria: 'Поиск игр', menu_aria: 'Меню', sections: 'Разделы',
    catalog: 'Каталог', news: 'Новости', recent: 'Недавно играли', popular: 'Популярное', new_games: 'Новинки', recent_empty: 'Вы пока ничего не запускали.', about: 'Об авторе', privacy: 'Политика конфиденциальности',
    contacts: 'Контакты', settings: 'Настройки', esc_note: 'Нажмите Esc, чтобы закрыть', games: 'Игры',
    filter_aria: 'Фильтр по тегам', all: 'Все', favorites: 'Избранное', empty: 'Ничего не найдено. Попробуйте другой запрос или тег.',
    play: 'Играть', about_game: 'Об игре', by: 'Автор', fav_aria: 'В избранное', back: 'Назад в каталог', fullscreen: 'На весь экран',
    about_title: 'Об авторе',
    about_text: 'Metior — небольшая витрина браузерных HTML5-игр. Играйте бесплатно, без установки и регистрации. Хотите разместить свою игру или предложить идею — напишите на',
    rights: 'Игры принадлежат их авторам.', language: 'Язык',
    news_aria: 'Новости и анонсы', close: 'Закрыть', slide: 'Слайд', coming_soon: 'Игр пока нет — скоро появятся новые.'
  }
};
const LKEY = 'metior_lang';
let lang = 'en';
try { if (localStorage.getItem(LKEY) === 'ru') lang = 'ru'; } catch { /* нет доступа к хранилищу */ }
const langHooks = []; // функции, перерисовывающие динамический контент при смене языка
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const L = o => (typeof o === 'string' ? o : (o[lang] || o.en));
const tagName = k => (TAGS[k] ? TAGS[k][lang] : k);

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); });
  document.querySelectorAll('[data-t-ph]').forEach(n => { n.placeholder = t(n.dataset.tPh); });
  document.querySelectorAll('[data-t-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.tAria)));
  document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langBtn === lang));
  if (document.body.dataset.title && !location.hash.startsWith('#/game/')) document.title = t(document.body.dataset.title);
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem(LKEY, l); } catch { /* приватный режим */ }
  applyLang();
  langHooks.forEach(f => f());
}

/* ================= Утилиты ================= */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text; // только textContent — защита от XSS
  return e;
};

/* ================= SVG-иконки ================= */
const ICONS = {
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  gamepad: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
function icon(name, cls) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'ico' + (cls ? ' ' + cls : ''));
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICONS[name] || ''; // строки из константы выше, не пользовательский ввод
  return s;
}
function initIcons() {
  document.querySelectorAll('[data-i]').forEach(n => n.replaceWith(icon(n.dataset.i)));
}

/* ================= Избранное и недавние (только localStorage) ================= */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* приватный режим */ } }
};
const isFav = id => store.get('metior_fav').includes(id);
function toggleFav(id) {
  const f = store.get('metior_fav');
  store.set('metior_fav', f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
}
function pushRecent(id) {
  store.set('metior_recent', [id, ...store.get('metior_recent').filter(x => x !== id)].slice(0, 24));
}

/* ================= Меню ================= */
function initMenu() {
  const btn = $('#menuBtn');
  if (!btn) return;
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  $('#scrim').addEventListener('click', () => set(false));
  $('#drawer').addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('menu-open')) set(false);
    else if (location.hash.startsWith('#/play/')) leavePlayer();
    else if (location.hash.startsWith('#/game/')) closeSheet();
    else if (location.hash === '#/recent') location.hash = '#games';
  });
}

/* ================= Иконки игр, популярное ================= */
const TILE = 100, GAP = 16; // должны совпадать с --tile и --gap в style.css
const assetUrl = p => { try { return new URL(p, GAMES_ORIGIN || location.href).href; } catch { return p; } };
const hue = id => { let h = 2166136261; for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) % 360; }; // разный цвет у каждой игры
const score = g => (g.plays || 0) + (g.featured ? 1e9 : 0);
// Пока нет статистики и закреплённых игр, «популярными» считаются первые в списке.
function popularGames(n) {
  const ranked = [...GAMES].sort((a, b) => score(b) - score(a));
  const real = ranked.filter(g => score(g) > 0);
  return (real.length ? real : ranked).slice(0, n);
}
const newestGames = n => [...GAMES].reverse().slice(0, n);
function gameIcon(g) {
  const d = el('span', 'gicon');
  d.style.setProperty('--h', hue(g.id));
  d.append(el('b', '', ([...g.title][0] || '?').toUpperCase()));
  if (g.icon) {
    const img = new Image();
    img.src = assetUrl(g.icon); img.alt = ''; img.loading = 'lazy';
    img.addEventListener('error', () => img.remove()); // останется буква на градиенте
    d.append(img);
  }
  return d;
}
// Слайдер: приветственная новость, затем популярные игры, затем остальные новости.
function slideItems() {
  return [...NEWS.slice(0, 1).map(news => ({ news })), ...popularGames(3).map(game => ({ game })), ...NEWS.slice(1).map(news => ({ news }))];
}

/* ================= Слайдер ================= */
function initSlider() {
  const track = $('#track');
  if (!track) return;
  const dots = $('#dots'), box = $('#slider');
  let i = 0, timer = null;
  function build() {
    track.replaceChildren(); dots.replaceChildren();
    slideItems().forEach((n, k) => {
      let a;
      if (n.game) {
        const g = n.game;
        a = el('a', 'slide slide-game' + (g.cover ? ' slide-cover' : ''));
        a.href = '#/game/' + encodeURIComponent(g.id);
        a.style.setProperty('--h', hue(g.id));
        if (g.cover) {
          // Обложка целиком; на широком экране поля заполняет её же размытая копия
          a.setAttribute('aria-label', g.title);
          const bg = new Image(), art = new Image();
          bg.className = 'slide-bg'; art.className = 'slide-art';
          bg.src = art.src = assetUrl(g.cover);
          bg.alt = ''; art.alt = g.title;
          bg.setAttribute('aria-hidden', 'true');
          a.append(bg, art, el('span', 'tag', t('popular')));
        } else {
          const txt = el('div', 'slide-text');
          txt.append(el('span', 'tag', t('popular')), el('h3', '', g.title), el('p', '', g.author + ' · ' + g.tags.map(tagName).join(', ')));
          a.append(gameIcon(g), txt);
        }
      } else {
        a = el('a', 'slide');
        a.href = n.news.href;
        a.append(el('span', 'tag', L(n.news.tag)), el('h3', '', L(n.news.title)), el('p', '', L(n.news.text)));
      }
      track.append(a);
      const d = el('button');
      d.type = 'button';
      d.setAttribute('aria-label', t('slide') + ' ' + (k + 1));
      d.addEventListener('click', () => { go(k); restart(); });
      dots.append(d);
    });
    go(i);
  }
  function go(n) {
    const cnt = track.children.length || 1;
    i = (n + cnt) % cnt;
    track.style.transform = 'translateX(' + (-100 * i) + '%)';
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  }
  const stop = () => clearInterval(timer);
  const restart = () => { stop(); timer = setInterval(() => go(i + 1), 5000); };
  ['pointerenter', 'touchstart', 'focusin'].forEach(ev => box.addEventListener(ev, stop, { passive: true }));
  ['pointerleave', 'touchend', 'focusout'].forEach(ev => box.addEventListener(ev, restart, { passive: true }));
  let x0 = null; // свайп
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  langHooks.push(build);
  build(); restart();
}

/* ================= Каталог ================= */
let activeTag = '', query = '';
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 })
  : null;

function tile(g, idx, still) {
  const d = el('div', 'tile' + (still ? '' : ' reveal'));
  if (!still) d.style.transitionDelay = Math.min(idx, 8) * 50 + 'ms';
  const a = el('a', 'tile-link');
  a.href = '#/game/' + encodeURIComponent(g.id);
  a.append(gameIcon(g), el('span', 'tile-title', g.title), el('span', 'tile-sub', g.tags[0] ? tagName(g.tags[0]) : g.author));
  const fav = el('button', 'fav');
  fav.append(icon('heart'));
  fav.type = 'button';
  fav.dataset.id = g.id;
  fav.setAttribute('aria-label', t('fav_aria') + ': ' + g.title);
  fav.setAttribute('aria-pressed', isFav(g.id));
  fav.addEventListener('click', () => {
    toggleFav(g.id);
    fav.setAttribute('aria-pressed', isFav(g.id));
    if (activeTag === '__fav') renderGames();
  });
  d.append(a, fav);
  return d;
}

// Горизонтальная полоса, которую можно листать: «Популярное» / «Новинки»
function band(kind) {
  const box = el('section', 'band');
  const row = el('div', 'hrow');
  (kind === 'popular' ? popularGames(10) : newestGames(10)).forEach(g => row.append(tile(g, 0, true)));
  box.append(el('h3', 'band-title', t(kind === 'popular' ? 'popular' : 'new_games')), row);
  return box;
}

const colsFor = () => {
  const box = $('#games');
  const w = (box && box.clientWidth) || innerWidth - 32;
  return Math.max(1, Math.floor((w + GAP) / (TILE + GAP)));
};
const BAND_EVERY = 3; // полоса появляется после каждых трёх рядов плиток

function renderGames() {
  const grid = $('#grid');
  if (!grid) return;
  const q = query.trim().toLowerCase();
  const list = GAMES.filter(g =>
    (!activeTag || (activeTag === '__fav' ? isFav(g.id) : g.tags.includes(activeTag))) &&
    (!q || (g.title + ' ' + g.author + ' ' + g.tags.map(tagName).join(' ')).toLowerCase().includes(q)));
  const per = colsFor() * BAND_EVERY, filtered = !!(activeTag || q);
  const nodes = [];
  for (let i = 0, b = 0; i < list.length; i += per, b++) {
    const tiles = el('div', 'tiles');
    list.slice(i, i + per).forEach((g, k) => tiles.append(tile(g, k)));
    nodes.push(tiles);
    if (!filtered && i + per < list.length) nodes.push(band(b % 2 ? 'new' : 'popular'));
  }
  grid.replaceChildren(...nodes);
  const em = $('#empty'), msg = em.querySelector('[data-t]');
  msg.dataset.t = GAMES.length ? 'empty' : 'coming_soon';
  msg.textContent = t(msg.dataset.t);
  em.hidden = list.length > 0;
  grid.querySelectorAll('.reveal').forEach(n => io ? io.observe(n) : n.classList.add('in'));
}

// «Недавно играли» — отдельный экран (#/recent), а не блок на главной
function renderRecent() {
  const box = $('#recentTiles');
  if (!box) return;
  const list = store.get('metior_recent').map(id => GAMES.find(g => g.id === id)).filter(Boolean);
  box.replaceChildren(...list.map(g => tile(g, 0, true)));
  $('#recentEmpty').hidden = list.length > 0;
}

// Теги и «Избранное» — один горизонтальный ряд с прокруткой
function buildChips() {
  const chips = $('#chips');
  const all = [...new Set(GAMES.flatMap(g => g.tags))];
  chips.replaceChildren(...['', '__fav', ...all].map(k => {
    const b = el('button', 'chip' + (k === activeTag ? ' on' : ''));
    b.type = 'button';
    if (k === '__fav') b.append(icon('heart'), t('favorites'));
    else b.textContent = k === '' ? t('all') : tagName(k);
    b.addEventListener('click', () => {
      activeTag = k;
      chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      renderGames();
    });
    return b;
  }));
}

function initCatalog() {
  if (!$('#chips')) return;
  $('#chips').hidden = !GAMES.length;
  buildChips();
  $('#q').addEventListener('input', e => { query = e.target.value; renderGames(); });
  renderGames(); renderRecent();
  langHooks.push(() => { buildChips(); renderGames(); renderRecent(); });
  let cols = colsFor(), rt = 0; // при смене числа колонок пересобираем ряды, чтобы полосы стояли после трёх рядов
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { const c = colsFor(); if (c !== cols) { cols = c; renderGames(); } }, 150);
  });
}

/* ================= Карточка игры и плеер =================
   #/game/id — карточка снизу (обложка, иконка, название, описание, кнопка PLAY)
   #/play/id — сама игра на весь экран. Запись в history хранит глубину d, чтобы «назад» не росла история. */
const depth = () => (history.state && history.state.d) || 0;
function go(h) {
  if (location.hash === h) return;
  history.pushState({ d: depth() + 1 }, '', h);
  route();
}
// Вернуться на шаг назад; если страницу открыли сразу по ссылке (истории нет), заменяем адрес на target
function back(target) {
  if (depth() > 0) history.back();
  else { history.replaceState(null, '', target || location.pathname + location.search); route(); }
}
const closeSheet = () => back();
const leavePlayer = () => { const m = location.hash.match(/^#\/play\/([\w-]+)$/); back(m ? '#/game/' + m[1] : ''); };
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="#/game/"], a[href^="#/play/"]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  go(a.getAttribute('href'));
});

const PERMS = ['camera', 'microphone', 'screen-wake-lock']; // что вообще можно выдать играм
let lastHash = null, recentOpen = false, sheetId = null, sheetTimer = 0;
const gameById = h => { const m = h.match(/^#\/(?:game|play)\/([\w-]+)$/); return m && GAMES.find(x => x.id === decodeURIComponent(m[1])); };

function fillSheet(g) {
  $('#sheetCover').replaceChildren();
  if (g.cover) {
    const img = new Image();
    img.src = assetUrl(g.cover); img.alt = '';
    img.addEventListener('error', () => img.remove());
    $('#sheetCover').append(img);
  }
  $('#sheetCover').style.setProperty('--h', hue(g.id));
  $('#sheetCover').style.aspectRatio = String(g.coverRatio || 2.2);
  $('#sheetIcon').replaceChildren(gameIcon(g));
  $('#sheetTitle').textContent = g.title;
  $('#sheetMeta').textContent = g.author + ' · ' + g.tags.map(tagName).join(', ');
  const desc = g.desc ? L(g.desc) : '';
  $('#sheetDesc').replaceChildren(...desc.split(/\n\s*\n/).filter(Boolean).map(p => el('p', '', p.trim())));
  $('#sheetAbout').hidden = !desc;
  $('#sheetPlay').href = '#/play/' + encodeURIComponent(g.id);
  const fav = $('#sheetFav');
  fav.setAttribute('aria-pressed', isFav(g.id));
  fav.setAttribute('aria-label', t('fav_aria') + ': ' + g.title);
}
function showSheet(g) {
  const sheet = $('#sheet');
  clearTimeout(sheetTimer);
  sheet.classList.remove('closing');
  if (sheetId !== g.id || sheet.hidden) { fillSheet(g); $('#sheetScroll').scrollTop = 0; }
  if (sheet.hidden) {
    sheet.hidden = false;
    $('#sheetCard').focus({ preventScroll: true });
  }
  sheetId = g.id;
}
function hideSheet(now) {
  const sheet = $('#sheet');
  clearTimeout(sheetTimer);
  if (now) { sheet.hidden = true; sheet.classList.remove('closing'); $('#sheetCard').style.transform = ''; sheetId = null; return; }
  if (sheet.hidden || sheet.classList.contains('closing')) return;
  $('#sheetCard').style.transform = '';
  sheet.classList.add('closing');
  sheetId = null;
  sheetTimer = setTimeout(() => { sheet.hidden = true; sheet.classList.remove('closing'); }, 240);
}

// Каждый запуск — новый iframe: игра не оставляет записей в истории браузера и точно останавливается при выходе
function freshFrame() {
  const old = $('#frame'), f = old.cloneNode(false);
  f.removeAttribute('src'); f.removeAttribute('sandbox');
  old.replaceWith(f);
  return f;
}

function route() {
  const player = $('#player');
  if (!player || location.hash === lastHash) return;
  lastHash = location.hash;
  const h = location.hash, frame = freshFrame();
  const g = gameById(h), playing = !!g && h.startsWith('#/play/'), sheetOn = !!g && !playing;
  if (h === '#/recent') recentOpen = true;
  else if (!g) recentOpen = false; // «Недавние» остаются под карточкой, пока она открыта
  const rs = $('#recentScreen');
  if (rs) { rs.hidden = !recentOpen; if (recentOpen) renderRecent(); }

  if (playing) {
    let u;
    try { u = new URL(g.url, GAMES_ORIGIN || location.href); } catch { return; }
    if (!['http:', 'https:', 'file:'].includes(u.protocol)) return; // блокируем javascript: и data:
    // Песочница: allow-same-origin даём играм с другого origin и своим проверенным играм (trusted: true).
    // Чужая игра с того же origin, что и сайт, с allow-same-origin смогла бы читать данные сайта и снять свою песочницу.
    // Без allow-same-origin у игры «пустой» origin: не работают localStorage и доступ к камере.
    const trust = g.trusted === true || u.origin !== location.origin;
    frame.setAttribute('sandbox', 'allow-scripts allow-pointer-lock allow-forms allow-popups' + (trust ? ' allow-same-origin' : ''));
    frame.setAttribute('allow', ['fullscreen', 'autoplay', 'gamepad', ...(g.perms || []).filter(x => PERMS.includes(x))].join('; '));
    $('#playerTitle').textContent = g.title;
    frame.title = g.title;
    frame.src = u.href;
    player.hidden = false;
    document.title = g.title + ' — Metior';
    pushRecent(g.id);
  } else {
    player.hidden = true;
    document.title = sheetOn ? g.title + ' — Metior' : t(document.body.dataset.title || 'title_home');
  }
  if (sheetOn) showSheet(g);
  else if (playing) hideSheet(true); // под игрой карточка не нужна
  else hideSheet();
  document.body.classList.toggle('lock', !!g || recentOpen);
}

function initSheet() {
  const sheet = $('#sheet');
  if (!sheet) return;
  sheet.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheet));
  $('#sheetFav').addEventListener('click', () => {
    const g = GAMES.find(x => x.id === sheetId);
    if (!g) return;
    toggleFav(g.id);
    const on = isFav(g.id);
    $('#sheetFav').setAttribute('aria-pressed', on);
    document.querySelectorAll('.fav[data-id="' + g.id + '"]').forEach(b => b.setAttribute('aria-pressed', on));
    if (activeTag === '__fav') renderGames();
  });
  langHooks.push(() => { const g = GAMES.find(x => x.id === sheetId); if (g) fillSheet(g); });

  // Свайп вниз закрывает карточку (когда содержимое прокручено к началу)
  const card = $('#sheetCard'), scroller = $('#sheetScroll');
  let y0 = null, dy = 0, dragging = false;
  card.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; dy = 0; dragging = false; }, { passive: true });
  card.addEventListener('touchmove', e => {
    if (y0 === null) return;
    dy = e.touches[0].clientY - y0;
    if (!dragging && dy > 8 && scroller.scrollTop <= 0) { dragging = true; card.style.transition = 'none'; }
    if (dragging) { e.preventDefault(); card.style.transform = 'translateY(' + Math.max(0, dy) + 'px)'; }
  }, { passive: false });
  const end = () => {
    if (y0 === null) return;
    const far = dragging && dy > 110;
    card.style.transition = '';
    if (far) closeSheet(); else card.style.transform = '';
    y0 = null; dragging = false;
  };
  card.addEventListener('touchend', end);
  card.addEventListener('touchcancel', end);
}

function initPlayer() {
  const fs = $('#fsBtn');
  if (!fs) return;
  fs.addEventListener('click', () => { const f = $('#frame'); if (f.requestFullscreen) f.requestFullscreen(); });
  $('#playerBack').addEventListener('click', e => { e.preventDefault(); leavePlayer(); });
  initSheet();
  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', route);
  route();
}

/* ================= Анимированный фон: метеоры ================= */
function initBg() {
  const c = $('#bg');
  if (!c) return;
  const x = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, dpr, stars = [], meteors = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const mk = () => ({ x: rnd(0, w * 1.4), y: rnd(-h * .3, h), len: rnd(60, 180) * dpr, v: rnd(2, 5) * dpr, a: rnd(.15, .6) });
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    stars = Array.from({ length: Math.round(innerWidth / 9) }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(.4, 1.4) * dpr, p: rnd(0, 6.28) }));
    meteors = Array.from({ length: innerWidth < 600 ? 9 : 18 }, mk);
  }
  const D = { x: -.8, y: .6 }; // направление падения (влево-вниз)
  function frame(tm) {
    x.clearRect(0, 0, w, h);
    stars.forEach(s => {
      x.globalAlpha = .2 + .3 * Math.sin(tm / 900 + s.p);
      x.fillStyle = '#000';
      x.fillRect(s.x, s.y, s.r, s.r);
    });
    meteors.forEach((m, k) => {
      m.x += D.x * m.v; m.y += D.y * m.v;
      if (m.x < -m.len || m.y > h + m.len) { meteors[k] = mk(); meteors[k].y = -20; meteors[k].x = rnd(w * .2, w * 1.4); return; }
      const g = x.createLinearGradient(m.x, m.y, m.x - D.x * m.len, m.y - D.y * m.len);
      g.addColorStop(0, 'rgba(0,0,0,' + m.a + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = 1.4 * dpr;
      x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(m.x - D.x * m.len, m.y - D.y * m.len); x.stroke();
    });
    if (!still) requestAnimationFrame(frame);
  }
  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(frame);
}

/* ================= Настройки (язык) ================= */
function initSettings() {
  const m = $('#settings');
  if (!m) return;
  const open = v => {
    m.hidden = !v;
    document.body.classList.toggle('lock', v);
    if (v) { const b = $('[data-lang-btn][aria-pressed="true"]', m); if (b) b.focus(); }
  };
  document.querySelectorAll('[data-open-settings]').forEach(b => b.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    open(true);
  }));
  $('#settingsClose').addEventListener('click', () => open(false));
  m.addEventListener('click', e => { if (e.target === m) open(false); });
  m.querySelectorAll('[data-lang-btn]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.langBtn)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) open(false); });
}

/* ================= Старт ================= */
document.addEventListener('DOMContentLoaded', () => {
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  initIcons(); applyLang(); initBg(); initMenu(); initSlider(); initCatalog(); initPlayer(); initSettings();
});
