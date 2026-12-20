// WebNav Hub：导航滚动高亮（scrollspy）
// 优先使用原生 scroll-target-group / :target-current；
// 不支持的浏览器使用 IntersectionObserver 回退。视觉状态同步到 aria-current。
(() => {
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  if (!links.length) return;

  const byHash = new Map(links.map((link) => [link.hash, link]));
  const targets = links
    .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter(Boolean);

  function setCurrent(id) {
    const activeHash = id ? `#${id}` : '';
    for (const link of links) {
      const isCurrent = link.hash === activeHash;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }

  if (CSS.supports('scroll-target-group: auto')) {
    const sync = () => {
      const current = document.querySelector('nav a:target-current');
      setCurrent(current ? current.hash.slice(1) : '');
    };
    sync();
    document.addEventListener('scrollend', sync, { passive: true });
    window.addEventListener('hashchange', sync);
    return;
  }

  if (!('IntersectionObserver' in window)) return;

  // 回退：视口中上部出现分类标题时高亮对应链接
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && byHash.has(`#${entry.target.id}`)) {
          setCurrent(entry.target.id);
        }
      }
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  );
  for (const target of targets) observer.observe(target);

  // 地址栏带 hash 进入时先同步一次
  if (location.hash && byHash.has(location.hash)) {
    setCurrent(location.hash.slice(1));
  }
})();
