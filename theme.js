(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('msh-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const savedBubbles = localStorage.getItem('mshBubbles') || 'on';
  const savedGlass = localStorage.getItem('mshGlass') || '0.72';

  function applyTheme(t){ root.setAttribute('data-theme', t); localStorage.setItem('msh-theme', t); }
  function applyBubbles(b){ root.setAttribute('data-bubbles', b); localStorage.setItem('mshBubbles', b); }

  applyTheme(savedTheme);
  applyBubbles(savedBubbles);
  root.style.setProperty('--glass-k', savedGlass);

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.querySelector('[data-msh-theme-toggle]');
    const orbBtn = document.querySelector('[data-msh-orb-toggle]');
    if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
    if (orbBtn) orbBtn.addEventListener('click', () => applyBubbles(root.getAttribute('data-bubbles') === 'off' ? 'on' : 'off'));

    // Subtle scroll parallax for glass orbs
    const orbs = document.querySelectorAll('.msh-orb');
    if (orbs.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let ticking = false;
      addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const y = scrollY || 0;
            orbs.forEach((el, i) => {
              const speed = (i + 1) * 0.08;
              el.style.transform = `translate3d(0, ${-y * speed}px, 0)`;
            });
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  });
})();
