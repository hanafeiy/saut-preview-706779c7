(() => {
  const root = document.getElementById('saut-boot');
  const message = document.getElementById('saut-boot-message');
  const retry = document.getElementById('saut-boot-retry');
  let language = navigator.language.startsWith('ar') ? 'ar' : 'en';
  try {
    const saved = JSON.parse(localStorage.getItem('flutter.locale'));
    if (saved === 'ar' || saved === 'en') language = saved;
  } catch (_) { /* Startup must work even when browser storage is blocked. */ }
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  const arabic = language === 'ar';
  message.textContent = arabic ? 'بنفتح صوت…' : 'Opening SAUT…';
  retry.textContent = arabic ? 'إعادة التحميل' : 'Reload';
  retry.addEventListener('click', () => location.reload());
  const showRetry = () => {
    if (!root.isConnected) return;
    root.classList.add('slow');
    message.textContent = arabic
      ? 'التحميل واخد وقت أطول من المعتاد. اتأكد من الاتصال وجرب إعادة التحميل.'
      : 'Loading is taking longer than usual. Check your connection and try reloading.';
    retry.hidden = false;
  };
  const timeout = setTimeout(showRetry, 25000);
  window.addEventListener('flutter-first-frame', () => {
    clearTimeout(timeout);
    root.remove();
  }, { once: true });
  // An error before the first frame must not leave a blank page. No error
  // details, URLs, tokens or browser diagnostics are shown to the listener.
  window.addEventListener('error', showRetry);
  window.addEventListener('unhandledrejection', showRetry);
  const bootstrap = document.createElement('script');
  bootstrap.src = 'flutter_bootstrap.js';
  bootstrap.async = true;
  bootstrap.addEventListener('error', showRetry);
  document.body.appendChild(bootstrap);
})();
