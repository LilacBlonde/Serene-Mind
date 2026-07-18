import type { CanvasImage } from '../store/useCanvasStore';
import type { CanvasLayer } from '../store/layers';
import { drawTextOnPath } from '../tools/textPath/textOnPath';

export function exportCanvasToPng(image: CanvasImage, layers: CanvasLayer[], fileName = 'graphic.png') {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const img = new Image();
  img.onload = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const layer of layers) {
      drawTextOnPath(ctx, layer);
    }

    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = image.src;
}
