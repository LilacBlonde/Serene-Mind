import { create } from 'zustand';
import type { CanvasLayer } from './layers';
import { createId } from '../utils/id';

export interface CanvasImage {
  src: string;
  width: number;
  height: number;
}

interface HistoryEntry {
  layers: CanvasLayer[];
}

interface CanvasState {
  image: CanvasImage | null;
  layers: CanvasLayer[];
  selectedLayerId: string | null;
  activeToolId: string;
  /** Scratch space tools use while a gesture is in progress (e.g. the path being drawn). */
  toolDraft: unknown;

  past: HistoryEntry[];
  future: HistoryEntry[];

  setImage: (image: CanvasImage) => void;
  setActiveTool: (toolId: string) => void;
  setToolDraft: (draft: unknown) => void;

  addLayer: (layer: CanvasLayer) => void;
  updateLayer: (id: string, patch: Partial<CanvasLayer>) => void;
  deleteLayer: (id: string) => void;
  selectLayer: (id: string | null) => void;

  undo: () => void;
  redo: () => void;
}

function snapshot(layers: CanvasLayer[]): HistoryEntry {
  return { layers: layers.map((layer) => ({ ...layer, points: [...layer.points] })) };
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  image: null,
  layers: [],
  selectedLayerId: null,
  activeToolId: 'text-path',
  toolDraft: null,

  past: [],
  future: [],

  setImage: (image) => set({ image, layers: [], selectedLayerId: null, past: [], future: [] }),

  setActiveTool: (toolId) => set({ activeToolId: toolId, toolDraft: null }),

  setToolDraft: (draft) => set({ toolDraft: draft }),

  addLayer: (layer) =>
    set((state) => ({
      past: [...state.past, snapshot(state.layers)],
      future: [],
      layers: [...state.layers, layer],
      selectedLayerId: layer.id,
      toolDraft: null,
    })),

  updateLayer: (id, patch) =>
    set((state) => ({
      past: [...state.past, snapshot(state.layers)],
      future: [],
      layers: state.layers.map((layer) =>
        layer.id === id ? ({ ...layer, ...patch } as CanvasLayer) : layer,
      ),
    })),

  deleteLayer: (id) =>
    set((state) => ({
      past: [...state.past, snapshot(state.layers)],
      future: [],
      layers: state.layers.filter((layer) => layer.id !== id),
      selectedLayerId: state.selectedLayerId === id ? null : state.selectedLayerId,
    })),

  selectLayer: (id) => set({ selectedLayerId: id }),

  undo: () => {
    const { past, layers, future } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    set({
      layers: previous.layers,
      past: past.slice(0, -1),
      future: [snapshot(layers), ...future],
      selectedLayerId: null,
    });
  },

  redo: () => {
    const { future, layers, past } = get();
    if (future.length === 0) return;
    const next = future[0];
    set({
      layers: next.layers,
      future: future.slice(1),
      past: [...past, snapshot(layers)],
      selectedLayerId: null,
    });
  },
}));

export function newLayerId(): string {
  return createId('layer');
}
