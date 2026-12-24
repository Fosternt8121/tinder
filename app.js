// ===== Simple Pair Tinder - MINIMAL WORKING VERSION =====

const DECK = [
  // Фильмы с реальными постерами с Amazon/IMDb
  { id: 'm1', title: 'Дюна', sub: 'Фантастика · 2021', poster: 'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', genre: 'Фантастика' },
  { id: 'm2', title: 'Во все тяжкие', sub: 'Боевик · 2008', poster: 'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', genre: 'Боевик' },
  { id: 'm3', title: 'О чём говорят мужчины', sub: 'Комедия · 2003', poster: 'https://m.media-amazon.com/images/I/71-tSam-AC_UY320_FMwebp_QL65_.jpg', genre: 'Комедия' },
  { id: 'm4', title: 'Побег из Шоушенка', sub: 'Драма · 1994', poster: 'https://m.media-amazon.com/images/I/51-2yB9c7RL._AC_UY320_FMwebp_QL65_.jpg', genre: 'Драма' },
  { id: 'm5', title: 'Кубок огня', sub: 'Фантастика · 2021', poster: 'https://m.media-amazon.com/images/I/71V-AC_UY320_FMwebp_QL65_.jpg', genre: 'Фантастика' },
  { id: 'm6', title: 'Зелёная миля', sub: 'Драма · 1999', poster: 'https://m.media-amazon.com/images/I/51-cong8FXL._AC_UY320_FMwebp_QL65_.jpg', genre: 'Драма' },
  { id: 'm7', title: 'Пятница 13-я', sub: 'Ужасы · 1980', poster: 'https://m.media-amazon.com/images/I/71Y-AC_UY320_FMwebp_QL65_.jpg', genre: 'Ужасы' },
  { id: 'm8', title: 'Тайна Коко', sub: 'Комедия · 2017', poster: 'https://m.media-amazon.com/images/I/81K65Mo83KL._AC_UY320_FMwebp_QL65_.jpg', genre: 'Комедия' },

  // Еда с фото с Unsplash
  { id: 'f1', title: 'Сырники с икрой', sub: 'Ужин · сытно', poster: 'https://images.unsplash.com/photo-1544960266-cd57d636e12e?w=400&h=300&fit=crop', genre: 'Ужин' },
  { id: 'f2', title: 'Куриный суп-пюре', sub: 'Ужин · тёплый', poster: 'https://images.unsplash.com/photo-1535524940272-14e4f2a1a3e4?w=400&h=300&fit=crop', genre: 'Ужин' },
  { id: 'f3', title: 'Пицца на тостер', sub: 'Ужин · быстро', poster: 'https://images.unsplash.com/photo-1604497041578-3a5614fe3c0c?w=400&h=300&fit=crop', genre: 'Ужин' },
];

const DECK_BY_ID = new Map(DECK.map(d => [d.id, d]));

const state = {
  paired: false,
  consumed: new Set(),
  skipped: new Set(),
  skippedTags: new Set(),
  liked: new Set(),
  otherLiked: new Set(),
  matched: new Set(),
  anchor: null,
  current: null,
  filter: 'all'
};

let bc = null;

function initSync() {
  if (typeof BroadcastChannel === 'undefined') return;
  bc = new BroadcastChannel('pairtinder-sync');
  bc.onmessage = (e) => {
    if (e.data.type === 'like') {
      state.otherLiked.add(e.data.cardId);
      checkMatch(e.data.cardId);
    }
  };
  bc.postMessage({ type: 'hello' });
}
function sendMsg(type, cardId) { if (bc) bc.postMessage({ type, cardId }); }

function isSimilar(a, b) { return a && b && a.genre === b.genre && a.id !== b.id; }
function cardVisible(c) {
  if (state.consumed.has(c.id)) return false;
  if (state.skipped.has(c.id)) return false;
  if (state.skippedTags.has(c.genre)) return false;
  if (state.filter !== 'all' && c.genre !== state.filter) return false;
  return true;
}
function nextCard() {
  let list = DECK.filter(cardVisible);
  if (state.anchor && !state.matched.has(state.anchor)) {
    const anchor = DECK_BY_ID.get(state.anchor);
    if (anchor) { const similar = list.filter(c => isSimilar(c, anchor)); if (similar.length) return similar[0]; }
  }
  return list[0] || null;
}
function checkMatch(id) {
  if (state.liked.has(id) && state.otherLiked.has(id) && !state.matched.has(id)) {
    state.matched.add(id); showMatch(id); state.anchor = null;
  }
}
function checkAllMatches() {
  for (const id of Array.from(state.liked)) { if (state.otherLiked.has(id)) checkMatch(id); }
}
function advance() { checkAllMatches(); if (state.anchor && state.matched.has(state.anchor)) state.anchor = null; state.current = nextCard(); render(); }

function render() {
  const c = state.current;
  const card = document.getElementById('card');
  const empty = document.getElementById('deck-empty');
  const title = document.getElementById('card-title');
  const emoji = document.getElementById('card-emoji');
  const badge = document.getElementById('card-badge');
  const hint = document.getElementById('card-hint');

  if (!c) { if(card) card.classList.add('hidden'); if(empty) empty.classList.remove('hidden'); return; }
  if(empty) empty.classList.add('hidden');
  if(card) card.classList.remove('hidden');

  // Постер — фон карточки
  if (c.poster) {
    card.style.backgroundImage = `url('${c.poster}')`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    if (emoji) emoji.style.display = 'none';
  } else if (emoji) {
    emoji.style.display = 'block';
    emoji.textContent = '🎬';
  }

  if (title) title.textContent = c.title;

  // Хинт о похожем
  if (hint) {
    if (state.anchor && !state.matched.has(state.anchor)) {
      const a = DECK_BY_ID.get(state.anchor);
      if (a && isSimilar(c, a)) hint.textContent = 'Похожее под «' + a.title + '»';
      else hint.textContent = '';
    } else hint.textContent = '';
  }

  // Лайк-бейдж
  if (badge) {
    if (state.otherLiked.has(c.id)) {
      badge.style.opacity = '1';
      badge.style.color = '#ff5f5f';
    } else {
      badge.style.opacity = '0.3';
    }
  }

  // Простое позиционирование
  card.style.transform = `scale(${0.9 + Math.random()*0.2})`;
}

function showMatch(id) {
  const c = DECK_BY_ID.get(id);
  if (!c) return;
  const emoji = document.getElementById('match-emoji');
  const cardEl = document.getElementById('match-card');
  if (emoji) emoji.textContent = '💖';
  if (cardEl) cardEl.textContent = c.title + ' — ' + c.sub;
  const m = document.getElementById('match');
  if (m) m.classList.remove('hidden');
  if (emoji) emoji.style.animation = 'pop 0.6s ease';
}

function doSwipe(dir) {
  const c = state.current;
  if (!c) return;
  if (dir === 'left') {
    state.consumed.add(c.id);
    state.skipped.add(c.id);
    state.skippedTags.add(c.genre);
    sendMsg('pass', c.id);
  } else {
    state.consumed.add(c.id);
    state.liked.add(c.id);
    state.anchor = c.id;
    sendMsg('like', c.id);
  }
  advance();
}

function connectPair() {
  const v = document.getElementById('pair-input').value.trim();
  if (!v) return;
  state.paired = true;
  document.getElementById('pair-screen').classList.add('hidden');
  document.getElementById('main-screen').classList.remove('hidden');
  initSync();
  advance();
}

function init() {
  document.getElementById('pair-btn').onclick = connectPair;
  document.getElementById('pair-input').onkeydown = e => e.key === 'Enter' && connectPair();
  document.getElementById('btn-no').onclick = () => doSwipe('left');
  document.getElementById('btn-yes').onclick = () => doSwipe('right');
  document.querySelectorAll('.filter').forEach(b => b.onclick = () => {
    document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    state.filter = b.dataset.filter;
    advance();
  });
  document.getElementById('match-close').onclick = () => document.getElementById('match').classList.add('hidden');
  advance();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();