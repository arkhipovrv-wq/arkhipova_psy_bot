const appButton = document.querySelector('#bank-app');
const help = document.querySelector('#help');

try {
  // Фрагмент остаётся в браузере. Страница принимает только ссылки приложений СБП.
  const target = new URL(decodeURIComponent(window.location.hash.slice(1)));
  if (/^bank\d{12}:$/.test(target.protocol) && target.host === 'qr.nspk.ru'
      && /^\/[A-Za-z0-9]+$/.test(target.pathname) && !target.username && !target.password && !target.hash) {
    appButton.href = target.href;
    appButton.hidden = false;
    help.textContent = 'Если приложение не открылось, откройте эту страницу во внешнем браузере или выберите другой способ оплаты в Telegram.';
  }
} catch {
  // Для неполной ссылки остаётся подсказка вернуться к заказу.
}
