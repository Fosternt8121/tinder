// ===== Deck with posters =====
const DECK = [
  { id: 'm1', kind: 'movie', title: 'Дюна', sub: 'Фантастика · эпическая сага', emoji: '🐍', tag: 'Фантастика', poster: 'https://image.tmdb.org/t/p/w500/rez upgrades/kkxF4WorBkj9qQwS4IP3CkY0u0.jpg' },
  { id: 'm2', kind: 'movie', title: 'Во все тяжкие', sub: 'Боевик · криминал', emoji: '💥', tag: 'Боевик', poster: 'https://image.tmdb.org/t/p/w500/q8mq0ArW6b6Qs1oW5Px168t0s.jpg' },
  { id: 'm3', kind: 'movie', title: 'О чём говорят мужчины', sub: 'Комедия · отношения', emoji: '😄', tag: 'Комедия', poster: 'https://image.tmdb.org/t/p/w500/k5g5k9Yw8yqO1kQ5Wl2I6w.jpg' },
  { id: 'm4', kind: 'movie', title: 'Побег из Шоушенка', sub: 'Драма · побег', emoji: '🏃', tag: 'Драма', poster: 'https://image.tmdb.org/t/p/w500/9cqNxxlN4uIB3Yas6Gq0Hu2y1.jpg' },
  { id: 'm5', kind: 'movie', title: 'Кубок огня', sub: 'Фантастика · драконы', emoji: '🐉', tag: 'Фантастика', poster: 'https://image.tmdb.org/t/p/w500/rYfZ7KJW9JCD0bQyGtJq0.jpg' },
  { id: 'm6', kind: 'movie', title: 'Зелёная миля', sub: 'Драма · семья', emoji: '🌿', tag: 'Драма', poster: 'https://image.tmdb.org/t/p/w500/7RUZFqQvUslq8im2jRhiod.jpg' },
  { id: 'm7', kind: 'movie', title: 'Пятница 13‑е', sub: 'Жутрость · хоррор', emoji: '😱', tag: 'Жутрость', poster: 'https://image.tmdb.org/t/p/w500/9tz0tzs6qQ6VyG8Fs7b3c.jpg' },
  { id: 'm8', kind: 'movie', title: 'Тайна Коко', sub: 'Комедия · семейка', emoji: '🦘', tag: 'Комедия', poster: 'https://image.tmdb.org/t/p/w500/lqvJWm0ty1UxTqvYl2I6w.jpg' },
  { id: 'f1', kind: 'food', title: 'Сырники с икрой', sub: 'Ужин · сытно', emoji: '🍽️', tag: 'Ужин', poster: 'https://cdn.pixabay.com/photo/2018/07/15/15/04/pancakes-3537183_1280.jpg' },
  { id: 'f2', kind: 'food', title: 'Куриный суп-пюре', sub: 'Ужин · тёплый', emoji: '🍲', tag: 'Ужин', poster: 'https://cdn.pixabay.com/photo/2017/08/25/13/23/soup-2659123_1280.jpg' },
  { id: 'f3', kind: 'food', title: 'Пицца на тостер', sub: 'Ужин · быстро', emoji: '🍕', tag: 'Ужин', poster: 'https://cdn.pixabay.com/photo/2016/02/21/13/14/pizza-1467113_1280.jpg' },
  { id: 'f4', kind: 'food', title: 'Салат «Цезарь»', sub: 'Обед · легко', emoji: '🥗', tag: 'Обед', poster: 'https://cdn.pixabay.com/photo/2017/08/25/13/23/salad-2659120_1280.jpg' },
  { id: 'f5', kind: 'food', title: 'Смузи-банан', sub: 'Перекус · быстро', emoji: '🥤', tag: 'Перекус', poster: 'https://cdn.pixabay.com/photo/2018/06/12/11/50/smoothie-3445455_1280.jpg' },
  { id: 'f6', kind: 'food', title: 'Бефстроганов', sub: 'Ужин · сытно', emoji: '🥩', tag: 'Ужин', poster: 'https://cdn.pixabay.com/photo/2016/08/19/01/31/beef-stroganoff-1595421_1280.jpg' },
  { id: 'f7', kind: 'food', title: 'Омлет с овощами', sub: 'Ужин · быстро', emoji: '🍳', tag: 'Ужин', poster: 'https://cdn.pixabay.com/photo/2017/04/04/10/50/omelet-2203253_1280.jpg' },
  { id: 'f8', kind: 'food', title: 'Торт «Медовик»', sub: 'Десерт · праздник', emoji: '🍰', tag: 'Десерт', poster: 'https://cdn.pixabay.com/photo/2017/04/04/12/40/cake-2203424_1280.jpg' }
];

const DECK_BY_ID = new Map(DECK.map((c) => [c.id, c]));

// ===== State =====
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

// ===== Helpers =====
function isSimilar(a, b) {
  return !!a && !!b && a.kind === b.kind && a.tag === b.tag && a.id !== b.id;
}

function cardVisible(c) {
  if (state.consumed.has(c.id)) return false;
  if (state.skipped.has(c.id)) return false;
  if (state.skippedTags.has(c.tag)) return false;
  if (state.filter !== 'all' && c.kind !== state.filter) return false;
  return true;
}

function nextCard() {
  let list = DECK.filter(cardVisible);
  if (state.anchor && !state.matched.has(state.anchor)) {
    const anchor = DECK_BY_ID.get(state.anchor);
    if (anchor) {
      const similar = list.filter((c) => isSimilar(c, anchor));
      if (similar.length) return similar[0];
    }
  }
  return list[0] || null;
}

// ===== Sync (BroadcastChannel) =====
let bc = null;
function initSync() {
  if (typeof BroadcastChannel === 'undefined') return;
  bc = new BroadcastChannel('pairtinder-sync');
  bc.onmessage = (e) => handleSyncMessage(e.data);
  bc.postMessage({ type: 'hello' });
}
function sendMsg(msg) {
  if (bc) bc.postMessage(msg);
}
function handleSyncMessage(msg) {
  if (!msg || typeof msg.type !== 'string') return;
  if (msg.type === 'hello') return;
  if (msg.type === 'pass') {
    if (!state.consumed.has(msg.cardId)) {
      state.consumed.add(msg.cardId);
      state.skipped.add(msg.cardId);
      const c = DECK_BY_ID.get(msg.cardId);
      if (c && !state.liked.has(msg.cardId)) state.skippedTags.add(c.tag);
    }
    advance();
  } else if (msg.type === 'like') {
    state.otherLiked.add(msg.cardId);
    checkMatch(msg.cardId);
    advance();
  }
}

// ===== Match =====
function checkMatch(id) {
  if (state.liked.has(id) && state.otherLiked.has(id) && !state.matched.has(id)) {
    state.matched.add(id);
    showMatch(id);
    if (state.anchor === id) state.anchor = null;
  }
}
function checkAllMatches() {
  for (const id of Array.from(state.liked)) {
    if (state.otherLiked.has(id)) checkMatch(id);
  }
}

// ===== Advance / render =====
function advance() {
  checkAllMatches();
  if (state.anchor && state.matched.has(state.anchor)) state.anchor = null;
  state.current = nextCard();
  render();
}

function render() {
  const cardEl = document.getElementById('card');
  const emptyEl = document.getElementById('deck-empty');
  const c = state.current;
  const badgeEl = document.getElementById('card-badge');
  if (!badgeEl) badgeEl = document.getElementById('card-like-badge');
  
  if (!c) {
    if (cardEl) cardEl.classList.add('hidden');
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }
  if (emptyEl) emptyEl.classList.add('hidden');
  if (cardEl) cardEl.classList.remove('hidden');
  
  // Show poster or emoji
  const posterEl = document.getElementById('card-poster');
  const emojiEl = document.getElementById('card-emoji');
  if (c.poster && posterEl) {
    posterEl.src = c.poster;
    posterEl.style.display = 'block';
    if (emojiEl) emojiEl.style.display = 'none';
  } else {
    if (emojiEl) emojiEl.style.display = 'block';
    if (posterEl) posterEl.style.display = 'none';
    if (emojiEl) emojiEl.textContent = c.emoji;
  }
  
  document.getElementById('card-title').textContent = c.title;
  document.getElementById('card-sub').textContent = c.sub;
  
  const hintEl = document.getElementById('card-hint');
  if (state.anchor && !state.matched.has(state.anchor)) {
    const anchor = DECK_BY_ID.get(state.anchor);
    if (anchor && isSimilar(c, anchor)) {
      hintEl.textContent = 'Показываю похожее под «' + anchor.title + '»';
    } else {
      hintEl.textContent = '';
    }
  } else {
    hintEl.textContent = '';
  }
  
  // Remove badge - no "нравится другой" text
  if (badgeEl) badgeEl.textContent = '';
}

// ===== Show Match =====
function showMatch(id) {
  const c = DECK_BY_ID.get(id);
  if (!c) return;
  const emojiEl = document.getElementById('match-emoji');
  const cardEl = document.getElementById('match-card');
  if (emojiEl) emojiEl.textContent = c.emoji;
  if (cardEl) cardEl.textContent = c.title + ' — ' + c.sub;
  const m = document.getElementById('match');
  if (m) m.classList.remove('hidden');
}

// ===== Swipe =====
function doSwipe(dir) {
  const c = state.current;
  if (!c) return;
  if (dir === 'left') {
    state.consumed.add(c.id);
    state.skipped.add(c.id);
    state.skippedTags.add(c.tag);
    sendMsg({ type: 'pass', cardId: c.id });
  } else {
    state.consumed.add(c.id);
    state.liked.add(c.id);
    state.anchor = c.id;
    sendMsg({ type: 'like', cardId: c.id });
  }
  advance();
}

// ===== Pairing =====
function connectPair() {
  const input = document.getElementById('pair-input');
  const val = (input && input.value ? input.value : '').trim();
  if (!val) return;
  state.paired = true;
  document.getElementById('pair-screen').classList.add('hidden');
  document.getElementById('main-screen').classList.remove('hidden');
  initSync();
  const conn = document.getElementById('conn');
  if (conn) conn.textContent = 'Синхронизация: BroadcastChannel';
  advance();
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }

  document.getElementById('pair-btn').addEventListener('click', connectPair);
  document.getElementById('pair-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') connectPair();
  });

  document.getElementById('btn-no').addEventListener('click', function () { doSwipe('left'); });
  document.getElementById('btn-yes').addEventListener('click', function () { doSwipe('right'); });
  document.getElementById('match-close').addEventListener('click', function () {
    document.getElementById('match').classList.add('hidden');
  });

  document.querySelectorAll('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.filter = btn.dataset.filter;
      advance();
    });
  });

  // pointer swipe on the card
  const cardEl = document.getElementById('card');
  if (cardEl) {
    let startX = null;
    let startY = null;
    cardEl.addEventListener('pointerdown', function (e) {
      startX = e.clientX;
      startY = e.clientY;
    });
    cardEl.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) doSwipe('left');
        else doSwipe('right');
      }
    });
  }

  advance();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
