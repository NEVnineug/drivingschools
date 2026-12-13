/*
 * Налаштування відправки заявок.
 * endpoint — URL, який приймає POST із JSON-тілом заявки
 * (наприклад, вебхук CRM, Google Apps Script, Make/Zapier або власний бекенд, що пересилає в Telegram).
 * Поки endpoint порожній, заявки НЕ доставляються — сайт лише показує сторінку подяки.
 */
window.DS_CONFIG = {
  endpoint: '',
  thankYouPath: 'dyakuyemo/',
};
