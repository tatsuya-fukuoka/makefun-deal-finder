// Small formatting helpers shared by the views and the filter logic.

export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function usd(n) {
  const whole = Number.isInteger(n);
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => Math.round((d.was - d.price) * 100) / 100;

export function checkedLabel(iso) {
  const [y, m, day] = iso.split('-').map(Number);
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1];
  return `${month} ${day}, ${y} (JST)`;
}
