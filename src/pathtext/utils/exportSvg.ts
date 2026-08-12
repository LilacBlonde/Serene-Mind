/** Marks nodes that exist only for editing (guides, hints, empty states). */
export const GUIDE_ATTRIBUTE = 'data-pathtext-guide';

/**
 * Serialises the live preview into a standalone SVG document. Cloning the real
 * node — rather than re-building markup — guarantees the file matches what the
 * user sees; the only difference is that editing-only nodes are stripped and
 * the root gets explicit pixel dimensions plus the SVG namespace.
 */
export function buildExportMarkup(source: SVGSVGElement, width: number, height: number): string {
  const clone = source.cloneNode(true) as SVGSVGElement;

  clone.querySelectorAll(`[${GUIDE_ATTRIBUTE}]`).forEach((node) => node.remove());
  clone.removeAttribute('class');
  clone.removeAttribute('style');
  clone.removeAttribute('tabindex');
  clone.removeAttribute('role');
  clone.removeAttribute('aria-label');

  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('viewBox', `0 0 ${width} ${height}`);
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  return `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
}

export function downloadSvg(source: SVGSVGElement, width: number, height: number, filename = 'pathtext.svg'): void {
  const markup = buildExportMarkup(source, width, height);
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
