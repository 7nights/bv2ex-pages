(() => {
  const root = document.documentElement;
  const localized = document.querySelectorAll('[data-en]');
  const toggle = document.querySelector('#language');
  function apply(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    localized.forEach(el => {
      el.dataset.zh ??= el.textContent;
      el.textContent = el.dataset[lang];
    });
    toggle.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换至中文');
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.faq details').forEach(item => {
    const summary = item.querySelector('summary');
    let animation;
    let opening;
    summary.addEventListener('click', event => {
      if (reduced.matches || !item.animate) return;
      event.preventDefault();
      const start = item.getBoundingClientRect().height;
      opening = animation ? !opening : !item.open;
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
      }
      item.classList.toggle('closing', !opening);
      // Keep the answer visible while closing. Release the height after the transition.
      item.open = true;
      const end = opening ? item.getBoundingClientRect().height
        : summary.getBoundingClientRect().height + item.offsetHeight - item.clientHeight;
      animation = item.animate([{height: start+'px'}, {height: end+'px'}],
        {duration: 300, easing: 'cubic-bezier(.22,.75,.25,1)'});
      animation.onfinish = () => {
        item.open = opening;
        item.classList.remove('closing');
        animation = null;
      };
    });
  });

  let saved;
  try { saved = localStorage.getItem('bv2ex_site_lang'); } catch {}
  apply(saved === 'zh' || saved === 'en' ? saved : navigator.language.startsWith('zh') ? 'zh' : 'en');
  toggle.addEventListener('click', () => {
    apply(root.dataset.lang === 'zh' ? 'en' : 'zh');
    try { localStorage.setItem('bv2ex_site_lang', root.dataset.lang); } catch {}
  });
})();
