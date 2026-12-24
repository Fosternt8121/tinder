// Супер-минимальный app.js — просто инициализация
document.addEventListener('DOMContentLoaded', () => {
  // Ничего сложного — просто убеждаемся, что страница загрузилась
  console.log('Pair Tinder loaded');
  
  // Убираем service worker вообще, чтобы не было проблем
  // if ('serviceWorker' in navigator) { ... }
  
  // Помечаем, что страница готова
  document.body.classList.add('ready');
});