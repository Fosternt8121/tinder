// Супер-минимальный app.js — только Declarations, все функции в index.html
// Это нужно, чтобы HTML-скрипт мог к ним обращаться без конфликтов

// Deck — доступен из index.html, но оставляем здесь для порядка
window.DECK = [
  {id:'m1',title:'Дюна',sub:'Фантастика · 2021',poster:'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg',genre:'Фантастика'},
  {id:'m2',title:'Во все тяжкие',sub:'Боевик · 2008',poster:'https://m.media-amazon.com/images/I/81-l-ZDqfXL._AC_UY320_FMwebp_QL65_.jpg',genre:'Боевик'},
  {id:'m3',title:'О чём говорят мужчины',sub:'Комедия · 2003',poster:'https://m.media-amazon.com/images/I/71-tSam-AC_UY320_FMwebp_QL65_.jpg',genre:'Комедия'},
  {id:'m4',title:'Побег из Шоушенка',sub:'Драма · 1994',poster:'https://m.media-amazon.com/images/I/51-2yB9c7RL._AC_UY320_FMwebp_QL65_.jpg',genre:'Драма'},
  {id:'f1',title:'Сырники с икрой',sub:'Ужин · сытно',poster:'https://images.unsplash.com/photo-1544960266-cd57d636e12e?w=400&h=300&fit=crop',genre:'Ужин'},
  {id:'f2',title:'Куриный суп-пюре',sub:'Ужин · тёплый',poster:'https://images.unsplash.com/photo-1535524940272-14e4f2a1a3e4?w=400&h=300&fit=crop',genre:'Ужин'},
  {id:'f3',title:'Пицца на тостер',sub:'Ужин · быстро',poster:'https://images.unsplash.com/photo-1604497041578-3a5614fe3c0c?w=400&h=300&fit=crop',genre:'Ужин'},
  {id:'f4',title:'Салат "Цезарь"',sub:'Обед · легко',poster:'https://images.unsplash.com/photo-1519726121419-f946a662d4e3?w=400&h=300&fit=crop',genre:'Обед'},
];

window.state = {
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