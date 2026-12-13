/* 每个页面共用的部分：滚动渐显、数字与条形图、导航、移动端菜单、章节导航 */
import { $, $$ } from './dom.js';
import { initReveals, initCountUps, initGrowBars } from './motion.js';

let refreshNavTheme = () => {};

export function initChrome() {
  initReveals();
  initCountUps();
  initGrowBars();
  initMobileMenu();
  initNavTheme();
  initSectionRail();
}

/* 移动端菜单 */
function initMobileMenu() {
  const nav = $('#siteNav');
  const toggle = $('.menu-toggle', nav);
  if (!nav || !toggle) return;

  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    refreshNavTheme();
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
}

/* 吸顶导航：导航中线落在浅色版块或页脚上时换成深色文字，随滚动按位置实时计算 */
function initNavTheme() {
  const nav = $('#siteNav');
  const blocks = $$('.light, .footer');
  if (!nav || !blocks.length) return;

  let frame = 0;
  function update() {
    frame = 0;
    const line = nav.offsetHeight / 2;
    const onLight = blocks.some((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= line && rect.bottom >= line;
    });
    /* 菜单展开时始终用深色底，否则浅色版块上菜单文字看不清 */
    nav.classList.toggle('on-light', onLight && !nav.classList.contains('open'));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  refreshNavTheme = update;
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
}

/* 右侧章节导航：滚到哪个版块就高亮哪一项 */
function initSectionRail() {
  const rail = $('#sectionRail');
  if (!rail || !('IntersectionObserver' in window)) return;

  const links = $$('a', rail);
  const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const active = byId.get(entry.target.id);
      links.forEach((link) => link.classList.toggle('is-active', link === active));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  Array.from(byId.keys()).forEach((id) => {
    const target = document.getElementById(id);
    if (target) observer.observe(target);
  });
}
