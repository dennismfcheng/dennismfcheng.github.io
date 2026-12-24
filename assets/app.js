(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const expanded = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const filters = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project');
  filters.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    projects.forEach(project => {
      project.hidden = selected !== 'all' && !project.dataset.category.split(' ').includes(selected);
    });
  }));
  const config = window.PORTFOLIO_CONTACT || {};
  let visible = 0;
  document.querySelectorAll('[data-contact]').forEach(link => {
    const key = link.dataset.contact;
    const value = String(config[key] || '').trim();
    if (!value) return;
    try {
      if (key === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return;
        link.href = 'mailto:' + value;
      } else if (key === 'resume' && !/^[a-z]+:/i.test(value) && !value.startsWith('//')) {
        link.href = value;
      } else {
        const url = new URL(value);
        if (url.protocol !== 'https:') return;
        link.href = url.href;
        link.rel = 'noopener noreferrer';
        link.target = '_blank';
      }
      link.hidden = false;
      visible++;
    } catch (_) { /* Invalid optional links stay hidden. */ }
  });
  document.getElementById('contact-fallback').hidden = visible > 0;

  const setupVideo = (videoId, toggleId, replayId) => {
    const video = document.getElementById(videoId);
    if (!video) return;
    if (video.dataset.mobileSrc && window.matchMedia('(max-width: 680px)').matches) {
      video.src = video.dataset.mobileSrc;
      video.poster = 'assets/ai-helps-business-mobile-poster.webp';
      video.style.aspectRatio = '4 / 5';
    }
    const toggleBtn = document.getElementById(toggleId);
    const replayBtn = document.getElementById(replayId);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const syncLabel = () => { if (toggleBtn) toggleBtn.textContent = video.paused ? 'Play animation' : 'Pause animation'; };
    if (!reduced && 'IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { video.play().catch(() => {}); } else { video.pause(); } });
      }, { threshold: 0.35 }).observe(video);
    }
    video.addEventListener('play', syncLabel);
    video.addEventListener('pause', syncLabel);
    if (toggleBtn) toggleBtn.addEventListener('click', () => { if (video.paused) { video.play().catch(() => {}); } else { video.pause(); } });
    if (replayBtn) replayBtn.addEventListener('click', () => { video.currentTime = 0; video.play().catch(() => {}); });
    syncLabel();
  };
  setupVideo('cipherPatrolVideo', 'cipherPatrolToggle', 'cipherPatrolReplay');
  setupVideo('aiBusinessVideo', 'aiBusinessToggle', 'aiBusinessReplay');
  document.getElementById('year').textContent = new Date().getFullYear();
})();
