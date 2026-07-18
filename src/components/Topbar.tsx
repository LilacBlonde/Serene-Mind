import type { ChangeEvent } from 'react';
import { useRef } from 'react';
import { useCanvasStore } from '../store/useCanvasStore';
import { exportCanvasToPng } from '../utils/exportImage';
import { UploadIcon, DownloadIcon, UndoIcon, RedoIcon } from './icons';

export function Topbar() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const image = useCanvasStore((s) => s.image);
  const layers = useCanvasStore((s) => s.layers);
  const setImage = useCanvasStore((s) => s.setImage);
  const undo = useCanvasStore((s) => s.undo);
  const redo = useCanvasStore((s) => s.redo);
  const canUndo = useCanvasStore((s) => s.past.length > 0);
  const canRedo = useCanvasStore((s) => s.future.length > 0);

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result as string;
      const img = new Image();
      img.onload = () => setImage({ src, width: img.naturalWidth, height: img.naturalHeight });
      img.src = src;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <span className="brand-dot" />
        <span>Graphics Studio</span>
      </div>

      <div className="topbar-actions">
        <button type="button" className="icon-btn" onClick={() => fileInputRef.current?.click()}>
          <UploadIcon />
          {image ? 'Replace image' : 'Upload image'}
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFile} />

        <button type="button" className="icon-btn" disabled={!canUndo} onClick={undo}>
          <UndoIcon />
          Undo
        </button>
        <button type="button" className="icon-btn" disabled={!canRedo} onClick={redo}>
          <RedoIcon />
          Redo
        </button>

        <button
          type="button"
          className="icon-btn primary"
          disabled={!image}
          onClick={() => image && exportCanvasToPng(image, layers)}
        >
          <DownloadIcon />
          Export PNG
        </button>
      </div>
    </header>
  );
}
