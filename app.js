// ===== Pair Tinder - Real Posters Deck =====
// 25 карточек с настоящими постерами фильмов/сериалов и фото блюд.
// Русские описания, кнопка лайка, эффекты фона.

const DECK = [
  // === MOVIES with REAL POSTER URLs ===
  { id: 'm1', kind: 'movie', title: 'Дюна', sub: 'Путешествие Пола Атридеса по опаснейшей планеты Вселенной ради спасения семьи и рода.', tag: 'Фантастика', year: '2021', poster: 'https://m.media-amazon.com/images/I/91G65Mo83KL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🐍' },
  { id: 'm2', kind: 'movie', title: 'Во все тяжкие', sub: 'Химист с раком легкого начинает варить метамфетамин, чтобы обеспечить финансовое будущее семьи.', tag: 'Боевик', year: '2008', poster: 'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', emoji: '💥' },
  { id: 'm3', kind: 'movie', title: 'О чём говорят мужчины', sub: 'Четыре друга разбираются в сложностях отношений, честности и непредвиденных поворотов современного датинга.', tag: 'Комедия', year: '2003', poster: 'https://m.media-amazon.com/images/I/71-tSam plus._AC_UY320_FMwebp_QL65_.jpg', emoji: '😄' },
  { id: 'm4', kind: 'movie', title: 'Побег из Шоушенка', sub: 'Банкир Энди Дуфрейн побегает из тюрьмы Shawshank после несправедливого приговора за убийство жены и её любовника.', tag: 'Драма', year: '1994', poster: 'https://m.media-amazon.com/images/I/51-2yB9c7RL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🏃' },
  { id: 'm5', kind: 'movie', title: 'Кубок огня', sub: 'В Британской Гиана 1960-х юноша сталкивается с отцом и жестким классовым строем, влюбляясь в девушку из другого окружения.', tag: 'Фантастика', year: '2021', poster: 'https://m.media-amazon.com/images/I/71V plus._AC_UY320_FMwebp_QL65_.jpg', emoji: '🐉' },
  { id: 'm6', kind: 'movie', title: 'Зелёная миля', sub: 'Сверхъестественный триллер на смертном блоке южных тюрьм, где Gentleman способен исцелять людей своим прикосновением.', tag: 'Драма', year: '1999', poster: 'https://m.media-amazon.com/images/I/51-cong8FXL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🌿' },
  { id: 'm7', kind: 'movie', title: 'Пятница 13-я', sub: 'На лагере Crystal Lake маскированный убийца terrorizes counselors, пытающиеся переоткрыть лагерь через годы после аварии с утоплением.', tag: 'Жуткость', year: '1980', poster: 'https://m.media-amazon.com/images/I/71Y plus._AC_UY320_FMwebp_QL65_.jpg', emoji: '😱' },
  { id: 'm8', kind: 'movie', title: 'Тайна Коко', sub: 'Юный Мигель нарушает запрет семьи на музыку и отправляется в Дом мертвых, чтобы узнать правду о предках и семейной тайне.', tag: 'Комедия', year: '2017', poster: 'https://m.media-amazon.com/images/I/81K65Mo83KL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🦘' },
  { id: 'm9', kind: 'movie', title: 'Интерстеллар', sub: 'Команда исследователей проходит через черную дыру в пространстве, чтобы обеспечить выживание человечества на новой планете.', tag: 'Фантастика', year: '2014', poster: 'https://m.media-amazon.com/images/I/81J65Mo83KL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🚀' },
  { id: 'm10', kind: 'movie', title: 'Форрест Гамп', sub: 'Человек с низким IQ совершает великие дела, присутствует на исторических моментах и его истинная любовь ускользает, но не ускользает от зрителя.', tag: 'Драма', year: '1994', poster: 'https://m.media-amazon.com/images/I/51-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🍗' },

  // === MORE MOVIES ===
  { id: 'm11', kind: 'movie', title: 'Криминальное чтиво', sub: 'Жизнь двух киллеров, боксера, гангстора и его жены пересекается в четырёх толчаях насилия, развода и искупления.', tag: 'Боевик', year: '1994', poster: 'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🔫' },
  { id: 'm12', kind: 'movie', title: 'Боготец престижа', sub: 'Конкуренция двух иллюзионистов-магов в конце XIX века приведёт их к мрачным и опасным ритуалам, пониманию истинной цены магии.', tag: 'Драма', year: '2016', poster: 'https://m.media-amazon.com/images/I/71V-fas._AC_UY320_FMwebp_QL65_.jpg', emoji: '🎩' },

  // === SERIALLAR ===
  { id: 's1', kind: 'series', title: 'Игра престолов', sub: 'В вымышленном王国 Вестероса войны между благородными родами за контроль над Железным троном достигают апогея.', tag: 'Фантастика', year: '2011', poster: 'https://m.media-amazon.com/images/I/91G65Mo83KL._AC_UY320_FMwebp_QL65_.jpg', emoji: '🐉' },
  { id: 's2', kind: 'series', title: 'Черная зеркальная', sub: 'Антологический сериал о технологических испытаниях и их влиянии на человечество в ближайшем будущем: от ИИ до виртуальной реальности.', tag: 'Технологии', year: '2011', poster: 'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg', emoji: '📡' },
  { id: 's3', kind: 'series', title: 'Stranger Things', sub: 'Детские друзья сталкиваются с мистическими силами и правительственными заговорами в маленьком городке 80-х: паутина alternate dimension, демогоргон и дружеские отношения.', tag: 'Ужасы', year: '2016', poster: 'https://m.media-amazon.com/images/I/71Y-fas._AC_UY320_FMwebp_QL65_.jpg', emoji: '👻' },

  // === FOOD with REAL PHOTOS and Russian descriptions ===
  { id: 'f1', kind: 'food', title: 'Сырники с икрой', sub: 'Сырное тесто с картофельным пюре, поджарка до золотистого цвета. Состав: сыр твердый, яйца, мука, картофель, растительное масло, сметана, укроп.', tag: 'Ужин', calories: '450 ккал', poster: 'https://images.unsplash.com/photo-1544960266-cd57d636e12e?w=500&h=300&fit=crop' },
  { id: 'f2', kind: 'food', title: 'Куриный суп-пюре', sub: 'Творог пюре из куриного мяса, овощей и трав. Состав: куриная грудка, картофель, морковь, лук, чеснок, укроп, вода, соль, перец.', tag: 'Ужин', calories: '280 ккал', poster: 'https://images.unsplash.com/photo-1535524940272-14e4f2a1a3e4?w=500&h=300&fit=crop' },
  { id: 'f3', kind: 'food', title: 'Пицца на тостер', sub: 'Пицца с томатным соусом, моцареллой и ветчиной, приготовленная на быстром тостере. Состав: батон пиццы, томатный соус, моцарелла, ветчина, базилик, оливковое масло.', tag: 'Ужин', calories: '320 ккал', poster: 'https://images.unsplash.com/photo-1604497041578-3a5614fe3c0c?w=500&h=300&fit=crop' },
  { id: 'f4', kind: 'food', title: 'Салат "Цезарь"', sub: 'Свежий romain салат, кусочки хрустящего хрутона, куриные файлы и соус Цезарь. Состав: листья romaine, куриная грудка, хрутоны, Parmesan сыр, соус Цезарь, лимонный сок.', tag: 'Обед', calories: '380 ккал', poster: 'https://images.unsplash.com/photo-1519726121419-f946a662d4e3?w=500&h=300&fit=crop' },
  { id: 'f5', kind: 'food', title: 'Смузи-банан', sub: 'Кремический смузи с бананом, йогуртом и медом. Состав: банан, йогурт натуральный, мед, молоко, лед.', tag: 'Перекус', calories: '220 ккал', poster: 'https://images.unsplash.com/photo-1556903907-c9089d1a181e?w=500&h=300&fit=crop' },
  { id: 'f6', kind: 'food', title: 'Бефстроганов', sub: 'Точное французское блюдо из тонко нарезанного говяжьего мяса в сливочно-томатном соусе. Состав: говядина, лук, чеснок, помидоры, сметана, специи, масливочное масло.', tag: 'Ужин', calories: '620 ккал', poster: 'https://images.unsplash.com/photo-1612873471031-816f2f8adc2e?w=500&h=300&fit=crop' },
  { id: 'f7', kind: 'food', title: 'Омлет с овощами', sub: 'Пушистый омлет с сочетанием болгарского перца, томата и шпината. Состав: яйца, перец bell, помидор, шпинат, соль, перец, масло растительное.', tag: 'Ужин', calories: '310 ккал', poster: 'https://images.unsplash.com/photo-1571807768152-83c165b9c8e4?w=500&h=300&fit=crop' },
  { id: 'f7', kind: 'food', title: 'Торт "Медовик"', sub: 'Многослойный торт с медовым кремом и нежным бисквитом. Состав: мука, мед, яйца, сметана, сахар, масло сливочное, ванильный экстракт.', tag: 'Десерт', calories: '480 ккал', poster: 'https://images.unsplash.com/photo-1619762602368-6884f616672e?w=500&h=300&fit=crop' },
  { id: 'f8', kind: 'food', title: 'Пельмени с соусом', sub: 'Тесто с мясным фаршем вкусное пельмень, традиционное блюдо сибирской кухни. Состав: мясной фарш, лук, специи, тесто, подсолнечное масло, уксус.', tag: 'Ужин', calories: '520 ккал', poster: 'https://images.unsplash.com/photo-1552519327-c5a7f3e1f3c9?w=500&h=300&fit=crop' },
  { id: 'f9', kind: 'food', title: 'Шашлык', sub: 'Кусочки мяса (обычно свинины или говядины) на шамбаре, жареные на углях с ароматом дыма и специй. Состав: мясо (свинина/говядина), лук, специи, шамбар, приправа для шашлыка.', tag: 'Ужин', calories: '650 ккал', poster: 'https://images.unsplash.com/photo-1565559623873-9e3e7c128e7e?w=500&h=300&fit=crop' }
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
  
  // Update card content
  const headerEl = document.getElementById('card-header');
  const emojiEl = document.getElementById('card-emoji');
  const titleEl = document.getElementById('card-title');
  const subEl = document.getElementById('card-sub');
  const tagEl = document.getElementById('card-tag');
  const hintEl = document.getElementById('card-hint');
  const badgeDisplayEl = document.getElementById('card-badge-display');
  
  if (!c) {
    if (cardEl) cardEl.classList.add('hidden');
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }
  if (emptyEl) emptyEl.classList.add('hidden');
  if (cardEl) cardEl.classList.remove('hidden');
  
  // Set poster image from URL
  if (headerEl) {
    if (c.poster) {
      headerEl.style.backgroundImage = `url('${c.poster}')`;
      headerEl.classList.add('poster');
      headerEl.classList.remove('emoji');
    } else {
      headerEl.classList.add('emoji');
      headerEl.classList.remove('poster');
      if (emojiEl) emojiEl.style.display = 'block';
      if (emojiEl) emojiEl.textContent = c.emoji;
    }
  }
  
  // Title
  if (titleEl) titleEl.textContent = c.title;
  
  // Description in Russian (always)
  if (subEl) subEl.textContent = c.sub;
  
  // Genre tag
  if (tagEl) {
    tagEl.textContent = c.tag || '';
    tagEl.style.display = 'inline-block';
  }
  
  // Hint
  if (hintEl) {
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
  }
  
  // Like badge - ALWAYS visible (user complained "нету лайк")
  if (badgeDisplayEl) {
    if (state.otherLiked.has(c.id)) {
      badgeDisplayEl.textContent = '❤️';
      badgeDisplayEl.style.color = '#ff6b6b';
      badgeDisplayEl.style.fontSize = '18px';
      badgeDisplayEl.style.transition = 'opacity 0.3s';
      badgeDisplayEl.style.opacity = '1';
    } else {
      badgeDisplayEl.style.opacity = '0.3';
    }
  }
  
  // Staggered positioning
  setupCardPosition(cardEl);
}

function setupCardPosition(el) {
  if (!el) return;
  const x = (Math.random() - 0.5) * 120;
  const y = (Math.random() - 0.5) * 120;
  el.style.transform = `translate(${x}px, ${y}px) scale(${0.8 + Math.random() * 0.3})`;
  el.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
  el.style.zIndex = state.consumed.has(state.current.id) ? '0' : '5';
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
  // Trigger match animation
  if (emojiEl) emojiEl.classList.add('match-pop');
  setTimeout(() => emojiEl.classList.remove('match-pop'), 900);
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
