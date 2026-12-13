/* 表单控件与提示 */
import { esc } from './dom.js';

/* 分段选择器：滑块位置由 --idx 控制，切换时平滑移动 */
export function renderSegmented(container, { name, options, value, onChange }) {
  container.classList.add('segmented');
  container.style.setProperty('--n', options.length);
  container.style.setProperty('--idx', Math.max(0, options.findIndex((option) => option.id === value)));
  container.innerHTML = options.map((option) => `
    <label>
      <input type="radio" name="${esc(name)}" value="${esc(option.id)}" ${option.id === value ? 'checked' : ''}>
      <span>${esc(option.label)}</span>
    </label>`).join('');

  container.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="radio"]');
    if (!input) return;
    const index = options.findIndex((option) => option.id === input.value);
    container.style.setProperty('--idx', Math.max(0, index));
    onChange(input.value, options[index]);
  });
}

/* 字段下方的提示文字：tone 为 'error' 或 'ok' */
export function setHint(el, text = '', tone = '') {
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('is-error', tone === 'error');
  el.classList.toggle('is-ok', tone === 'ok');
}

/* 按钮的加载状态：禁用并换成加载文字，结束后还原 */
export function setLoading(button, loading, label = '处理中…') {
  if (!button) return;
  if (loading) {
    button.dataset.label = button.innerHTML;
    button.disabled = true;
    button.textContent = label;
  } else {
    button.disabled = false;
    button.innerHTML = button.dataset.label || button.textContent;
    delete button.dataset.label;
  }
}

/* 整页状态：加载中 / 出错 / 空白提示 */
export function renderState(container, { title, text = '', loading = false, actions = [] }) {
  container.innerHTML = `
    ${loading ? '<span class="spinner" aria-hidden="true"></span>' : ''}
    <p class="state-title">${esc(title)}</p>
    ${text ? `<p class="state-text">${esc(text)}</p>` : ''}
    ${actions.length ? `<div class="state-actions">${actions.map((action, index) => (
      action.href
        ? `<a class="button ${index ? 'button-outline' : ''}" href="${esc(action.href)}">${esc(action.label)}</a>`
        : `<button class="button ${index ? 'button-outline' : ''}" type="button" data-index="${index}">${esc(action.label)}</button>`
    )).join('')}</div>` : ''}`;
  actions.forEach((action, index) => {
    if (action.onClick) container.querySelector(`[data-index="${index}"]`)?.addEventListener('click', action.onClick);
  });
  container.hidden = false;
}
