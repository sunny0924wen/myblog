/* 金额与时间的展示格式 */

const amountFormat = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* 金额统一用「分」存储，展示时再转成元 */
export function formatAmount(cents) {
  return amountFormat.format((Number(cents) || 0) / 100);
}

export function formatMoney(cents) {
  return `¥${formatAmount(cents)}`;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
}

const dateTimeOptions = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false };
const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: false };

export function formatDateTime(timestamp) {
  return timestamp ? new Date(timestamp).toLocaleString('zh-CN', dateTimeOptions) : '—';
}

export function formatDate(timestamp) {
  if (!timestamp) return '—';
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function formatTime(timestamp) {
  return timestamp ? new Date(timestamp).toLocaleTimeString('zh-CN', timeOptions) : '—';
}

/* 毫秒 → mm:ss */
export function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
