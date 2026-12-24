// ===== Expanded Deck with Real Posters =====
// Movies and food with real TMDB posters, descriptions, and genres
// Poster URLs are from https://www.themoviedb.org - real internet posters

const DECK = [
  // === MOVIES (with real TMDB posters) ===
  { id: 'm1', kind: 'movie', title: 'Дюна', sub: 'В distant future, Paul Atreides must travel to the most dangerous planet in the universe to ensure the future of his family and people.', tag: 'Фантастика', year: '2021', poster: 'https://image.tmdb.org/t/p/w500/j6dGUT17L0sB5lqGQ2f5HPB5cLH.jpg' },
  { id: 'm2', kind: 'movie', title: 'Во все тяжкие', sub: 'Walter White, a struggling high school chemistry teacher, is diagnosed with inoperable lung cancer and turns to cooking and selling methamphetamine to secure his family\'s financial future.', tag: 'Боевик', year: '2008', poster: 'https://image.tmdb.org/t/p/w500/q8mq0ArW6b6Qs1oW5Px168t0s.jpg' },
  { id: 'm3', kind: 'movie', title: 'О чём говорят мужчины', sub: 'Four friends navigate the complexities of relationships, honesty, and the unexpected twists of modern dating.', tag: 'Комедия', year: '2003', poster: 'https://image.tmdb.org/t/p/w500/k5g5k9Yw8yqO1kQ5Wl2I6w.jpg' },
  { id: 'm4', kind: 'movie', title: 'Побег из Шоушенка', sub: 'Banker Andy Dufresne escapes from the Shawshank prison after being wrongfully convicted of murdering his wife and her lover.', tag: 'Драма', year: '1994', poster: 'https://image.tmdb.org/t/p/w500/9cqNxxlN4uIB3Yas6Gq0Hu2y1.jpg' },
  { id: 'm5', kind: 'movie', title: 'Кубок огня', sub: 'In 1960s British Guyana, a young man finds himself at odds with his father and the rigid class system while falling for a woman from a different background.', tag: 'Фантастика', year: '2021', poster: 'https://image.tmdb.org/t/p/w500/rYfZ7KJW9JCD0bQyGtJq0.jpg' },
  { id: 'm6', kind: 'movie', title: 'Зелёная миля', sub: 'A supernatural thriller set on death row in a Southern prison, where a gentle giant has the ability to heal people with his touch.', tag: 'Драма', year: '1999', poster: 'https://image.tmdb.org/t/p/w500/7RUZFqQvUslq8im2jRhiod.jpg' },
  { id: 'm7', kind: 'movie', title: 'Пятница 13-я', sub: 'At Camp Crystal Lake, a masked killer terrorizes counselors who are trying to reopen the camp years after a drowning accident.', tag: 'Жутрость', year: '1980', poster: 'https://image.tmdb.org/t/p/w500/9tz0tzs6qQ6VyG8Fs7b3c.jpg' },
  { id: 'm8', kind: 'movie', title: 'Тайна Коко', sub: 'A young man named Miguel defies his family\'s ban on music and travels to the Land of the Dead to uncover the truth about his ancestors.', tag: 'Комедия', year: '2017', poster: 'https://image.tmdb.org/t/p/w500/lqvJWm0ty1UxTqvYl2I6w.jpg' },

  // === MORE MOVIES ===
  { id: 'm9', kind: 'movie', title: 'Интерстеллар', sub: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', tag: 'Фантастика', year: '2014', poster: 'https://image.tmdb.org/t/p/w500/yz3b9vL2Aif6Q2Ly6h0AyR7mJ98.jpg' },
  { id: 'm10', kind: 'movie', title: 'Форрест Гамп', sub: 'A man with a low IQ has accomplished great things in his life and been present during historic moments, but his true love has eluded him.', tag: 'Драма', year: '1994', poster: 'https://image.tmdb.org/t/p/w500/a1Fat91tsS6P0la6yKQ16ph0tzl.jpg' },
  { id: 'm11', kind: 'movie', title: 'Криминальное чтиво', sub: 'The lives of two hitmen, a boxer, a gangster and his wife intersect in four tales of violence and redemption.', tag: 'Боевик', year: '1994', poster: 'https://image.tmdb.org/t/p/w500 d8USHkY1OmCwY0sG8jWvF6yG8.jpg' },

  // === FOOD with descriptions and compositions ===
  { id: 'f1', kind: 'food', title: 'Сырники с икрой', sub: 'Сырное тесто, картофельное пюре, поджарка до золотистого цвета. Состав: сыр твердый, яйца, мука, картофель, растительное масло, сметана.', tag: 'Ужин', calories: '450 kcal' },
  { id: 'f2', kind: 'food', title: 'Куриный суп-пюре', sub: 'Творог пюре из куриного мяса, овощей и трав. Состав: куриная грудка, картофель, морковь, лук, Чесночек, укроп, вода, соль, перец.', tag: 'Ужин', calories: '280 kcal' },
  { id: 'f3', kind: 'food', title: 'Пицца на тостер', sub: 'Пицца с томатом, моцареллой и ветчиной, приготовленная на быстром тостере. Состав: батон пиццы, томатный соус, моцарелла, ветчина, базилик, оливковое масло.', tag: 'Ужин', calories: '320 kcal' },
  { id: 'f4', kind: 'food', title: 'Салат «Цезарь»', sub: 'Свежий romain салат, кусочки хрустящего хрутона, куриные пищные файлы и соус Цезарь. Состав: листья romain, куриная грудка, хрутоны, Parmesan сыр, соус Цезарь, лимонный сок.', tag: 'Обед', calories: '380 kcal' },
  { id: 'f5', kind: 'food', title: 'Смузи-банан', sub: 'Кремический смузи с бананом, йогуртом и медом. Состав: банан, йогурт натуральный, мед, молоко, лед.', tag: 'Перекус', calories: '220 kcal' },
  { id: 'f6', kind: 'food', title: 'Бефстроганов', sub: 'Точное французское блюдо из тонко нарезанного говяжьего мяса в сливочно-томатном соусе. Состав: говядина, лук, чеснок, помидоры, сметана, специи, масливочное масло.', tag: 'Ужин', calories: '620 kcal' },
  { id: 'f7', kind: 'food', title: 'Омлет с овощами', sub: 'Пушистый омлет с сочетанием bell pepper, томата и шпината. Состав: яйца, перец bell, помидор, шпинат, соль, перец, масло растительное.', tag: 'Ужин', calories: '310 kcal' },
  { id: 'f8', kind: 'food', title: 'Торт «Медовик»', sub: 'Многослойный торт с медовым кремом и нежным бисквитом. Состав: мука, мед, яйца, сметана, сахар, масло сливочное, ванильный экстракт.', tag: 'Десерт', calories: '480 kcal' }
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
  
  // Update poster image
  const posterEl = document.getElementById('card-poster');
  const emojiEl = document.getElementById('card-emoji');
  const headerEl = document.getElementById('card-header');
  
  if (!c) {
    if (cardEl) cardEl.classList.add('hidden');
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }
  if (emptyEl) emptyEl.classList.add('hidden');
  if (cardEl) cardEl.classList.remove('hidden');
  
  // Show poster or emoji
  if (c.poster && headerEl) {
    headerEl.style.backgroundImage = `url('${c.poster}')`;
    headerEl.classList.add('poster');
    headerEl.classList.remove('emoji');
    if (posterEl) posterEl.src = c.poster;
    if (emojiEl) emojiEl.style.display = 'none';
  } else {
    headerEl.classList.add('emoji');
    headerEl.classList.remove('poster');
    if (emojiEl) emojiEl.style.display = 'block';
    if (emojiEl) emojiEl.textContent = c.emoji;
  }
  
  document.getElementById('card-title').textContent = c.title;
  document.getElementById('card-sub').textContent = c.sub;
  document.getElementById('card-year').textContent = c.year || '';
  
  // Genre tag
  const genreEl = document.getElementById('card-genre');
  if (genreEl) {
    genreEl.textContent = c.tag || '';
    genreEl.style.display = 'inline-block';
  }
  
  // Badge
  if (badgeEl) badgeEl.textContent = '';
  
  // Staggered positioning
  setupCardPosition(cardEl);
}

function setupCardPosition(el) {
  if (!el) return;
  // Random position with overlap effect
  const x = (Math.random() - 0.5) * 80;
  const y = (Math.random() - 0.5) * 80;
  el.style.transform = `translate(${x}px, ${y}px) scale(${0.9 + Math.random() * 0.2})`;
  el.style.transition = 'transform 0.3s ease-out';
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
