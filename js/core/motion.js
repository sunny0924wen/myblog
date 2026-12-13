/* 动效：滚动渐显、指针倾斜、数字滚动、进入视口后伸展 */

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
export const finePointer = window.matchMedia('(pointer: fine)');

/* 滚动渐显：元素进入视口后加上 in-view，之后不再处理 */
const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  : null;

export function reveal(elements) {
  elements.forEach((el) => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add('in-view');
  });
}

export function initReveals(root = document) {
  reveal(Array.from(root.querySelectorAll('.reveal')));
}

/* 指针倾斜：鼠标在 area 内移动时，el 朝鼠标方向轻微转动，移开后回正 */
export function initTilt(el, { area = el, max = 6 } = {}) {
  if (!el || reduceMotion.matches || !finePointer.matches) return () => {};

  let rx = 0;
  let ry = 0;
  let targetRx = 0;
  let targetRy = 0;
  let frame = 0;

  function render() {
    frame = 0;
    rx += (targetRx - rx) * 0.12;
    ry += (targetRy - ry) * 0.12;
    el.style.transform = `perspective(1600px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
    if (Math.abs(targetRx - rx) > 0.01 || Math.abs(targetRy - ry) > 0.01) {
      frame = requestAnimationFrame(render);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function move(event) {
    const rect = area.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    targetRx = ny * max;
    targetRy = -nx * max * 1.3;
    schedule();
  }

  function leave() {
    targetRx = 0;
    targetRy = 0;
    schedule();
  }

  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', leave);
  return () => {
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    cancelAnimationFrame(frame);
  };
}

/* 数字滚动：进入视口后从 0 数到 data-count */
export function initCountUps(root = document) {
  const els = Array.from(root.querySelectorAll('[data-count]'));
  if (!els.length) return;

  function finish(el) {
    el.textContent = Number(el.dataset.count).toLocaleString('en-US') + (el.dataset.suffix || '');
  }

  function run(el) {
    if (reduceMotion.matches || !Number.isFinite(Number(el.dataset.count))) {
      finish(el);
      return;
    }
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1400;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window)) {
    els.forEach(finish);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      run(entry.target);
    });
  }, { threshold: 0.5 });

  els.forEach((el) => {
    if (!reduceMotion.matches) el.textContent = '0';
    observer.observe(el);
  });
}

/* 条形图：进入视口后加上 in-view，宽度由样式接管 */
export function initGrowBars(root = document) {
  Array.from(root.querySelectorAll('[data-grow]')).forEach((el) => {
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in-view');
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        el.classList.add('in-view');
        observer.disconnect();
      });
    }, { threshold: 0.4 });
    observer.observe(el);
  });
}
