(() => {
  const setYear = () => {
    const el = document.querySelector('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  };

  const smoothHashScroll = () => {
    const topbar = document.querySelector('.topbar');
    const topbarHeight = topbar ? topbar.getBoundingClientRect().height + 20 : 100;
    
    // Handle initial hash on load
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          const rect = el.getBoundingClientRect();
          const scrollY = window.scrollY || window.pageYOffset || 0;
          window.scrollTo({
            top: rect.top + scrollY - topbarHeight,
            behavior: 'smooth'
          });
        }, 30);
      }
    }

    // Handle nav link clicks
    document.querySelectorAll('.nav a[href^="#"], .footer a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (ev) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        ev.preventDefault();
        
        const rect = target.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset || 0;
        window.scrollTo({
          top: rect.top + scrollY - topbarHeight,
          behavior: 'smooth'
        });
      });
    });
  };

  const initCopy = () => {
    document.addEventListener('click', async (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      const btn = t.closest('[data-copy]');
      if (!(btn instanceof HTMLElement)) return;
      const value = btn.getAttribute('data-copy') ?? '';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.setAttribute('data-copied', '1');
        setTimeout(() => btn.removeAttribute('data-copied'), 900);
      } catch {
        // no-op (clipboard may be blocked)
      }
    });
  };

  setYear();
  smoothHashScroll();
  initCopy();
})();

