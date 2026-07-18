import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useCanvasStore } from '../store/useCanvasStore';
import { getToolById } from '../tools/registry';
import { drawTextOnPath, drawGuidePath } from '../tools/textPath/textOnPath';

function useImageElement(src: string | undefined): HTMLImageElement | null {
  const [img, setImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!src) {
      setImg(null);
      return;
    }
    const el = new Image();
    el.onload = () => setImg(el);
    el.src = src;
  }, [src]);

  return img;
}

export function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const image = useCanvasStore((s) => s.image);
  const layers = useCanvasStore((s) => s.layers);
  const selectedLayerId = useCanvasStore((s) => s.selectedLayerId);
  const activeToolId = useCanvasStore((s) => s.activeToolId);
  const toolDraft = useCanvasStore((s) => s.toolDraft);
  const isPointerDown = useRef(false);

  const imgEl = useImageElement(image?.src);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (imgEl) {
      ctx.drawImage(imgEl, 0, 0, canvas.width, canvas.height);
    }

    for (const layer of layers) {
      drawTextOnPath(ctx, layer);
      if (layer.id === selectedLayerId) {
        drawGuidePath(ctx, layer.points, { color: 'rgba(192, 132, 252, 0.55)', dashed: true });
      }
    }

    const tool = getToolById(activeToolId);
    tool?.drawPreview?.(ctx);
  }, [image, imgEl, layers, selectedLayerId, activeToolId, toolDraft]);

  function toCanvasPoint(e: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!image) return;
    const tool = getToolById(activeToolId);
    if (!tool?.onPointerDown) return;
    isPointerDown.current = true;
    canvasRef.current?.setPointerCapture(e.pointerId);
    tool.onPointerDown({ point: toCanvasPoint(e), pressure: e.pressure, nativeEvent: e });
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!isPointerDown.current) return;
    const tool = getToolById(activeToolId);
    tool?.onPointerMove?.({ point: toCanvasPoint(e), pressure: e.pressure, nativeEvent: e });
  }

  function handlePointerUp(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!isPointerDown.current) return;
    isPointerDown.current = false;
    const tool = getToolById(activeToolId);
    tool?.onPointerUp?.({ point: toCanvasPoint(e), pressure: e.pressure, nativeEvent: e });
  }

  function handlePointerCancel() {
    if (!isPointerDown.current) return;
    isPointerDown.current = false;
    getToolById(activeToolId)?.onPointerCancel?.();
  }

  if (!image) {
    return (
      <div className="canvas-empty" data-testid="canvas-empty">
        <p>Upload an image to start drawing</p>
      </div>
    );
  }

  return (
    <div className="canvas-wrap">
      <canvas
        ref={canvasRef}
        width={image.width}
        height={image.height}
        className="canvas-surface"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      />
    </div>
  );
}
