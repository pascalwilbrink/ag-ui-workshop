// Resolves any CSS value (including var() chains and oklch) to rgb(r,g,b)
// by briefly inserting a span into the DOM so the full CSS cascade resolves it.
export function resolveColor(cssValue: string): string {
  const el = document.createElement('span');
  el.style.color = cssValue;
  document.body.appendChild(el);
  const resolved = getComputedStyle(el).color;
  document.body.removeChild(el);
  return resolved;
}

export function withAlpha(rgbColor: string, alpha: number): string {
  const parts = rgbColor.match(/[\d.]+/g) ?? ['0', '0', '0'];
  return `rgba(${parts[0]},${parts[1]},${parts[2]},${alpha})`;
}
