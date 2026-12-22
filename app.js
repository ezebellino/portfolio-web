const isEnglish = document.documentElement.lang === 'en';
const email = 'ezequielbellino@gmail.com';
const copyButton = document.querySelector('.copy-email');
if (navigator.clipboard && copyButton) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = isEnglish ? 'Email copied.' : 'Email copiado.';
      track('copy_email');
    } catch {
      status.textContent = isEnglish ? 'You can copy the email address from the link above.' : 'Podés copiar el email desde el enlace de arriba.';
    }
  });
}
function track(eventName, properties = {}) {
  if (navigator.doNotTrack === '1') return;
  if (typeof window.gtag === 'function') window.gtag('event', eventName, properties);
  if (typeof window.plausible === 'function') window.plausible(eventName, { props: properties });
}
document.addEventListener('click', event => {
  const target = event.target.closest('[data-track]');
  if (target) track(target.dataset.track, { item: target.textContent.trim() });
});
document.querySelectorAll('.project details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) track('project_case_open', { item: detail.closest('.project').id });
  });
});
// Only one demonstration plays at a time. All videos load on demand.
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Keep the same section when switching language. Each language also works without JavaScript.
document.querySelectorAll('[data-language]').forEach(link => {
  const update = () => { const url = new URL(link.href); url.hash = location.hash; link.href = url.href; };
  update();
  window.addEventListener('hashchange', update);
});
