import { create } from "zustand";

export type CanvasTool = "select" | "rect" | "circle" | "diamond" | "triangle" | "line" | "text" | "draw" | "image";

interface CanvasState {
  tool: CanvasTool;
  zoom: number;
  undoStack: string[];
  redoStack: string[];
  isSaving: boolean;
  lastSaved: string | null;
  aiPanelOpen: boolean;

  setTool: (tool: CanvasTool) => void;
  setZoom: (zoom: number) => void;
  pushUndo: (state: string) => void;
  undo: () => string | null;
  redo: () => string | null;
  clearHistory: () => void;
  setSaving: (saving: boolean) => void;
  setLastSaved: (time: string) => void;
  toggleAIPanel: () => void;
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  tool: "select",
  zoom: 100,
  undoStack: [],
  redoStack: [],
  isSaving: false,
  lastSaved: null,
  aiPanelOpen: false,

  setTool: (tool) => set({ tool }),
  setZoom: (zoom) => set({ zoom: Math.max(10, Math.min(500, zoom)) }),

  pushUndo: (state) =>
    set((s) => ({
      undoStack: [...s.undoStack.slice(-49), state],
      redoStack: [],
    })),

  undo: () => {
    const { undoStack } = get();
    if (undoStack.length === 0) return null;
    const prev = undoStack[undoStack.length - 1];
    set((s) => ({
      undoStack: s.undoStack.slice(0, -1),
      redoStack: [...s.redoStack, prev],
    }));
    return undoStack.length > 1 ? undoStack[undoStack.length - 2] : null;
  },

  redo: () => {
    const { redoStack } = get();
    if (redoStack.length === 0) return null;
    const next = redoStack[redoStack.length - 1];
    set((s) => ({
      redoStack: s.redoStack.slice(0, -1),
      undoStack: [...s.undoStack, next],
    }));
    return next;
  },

  clearHistory: () => set({ undoStack: [], redoStack: [] }),

  setSaving: (isSaving) => set({ isSaving }),
  setLastSaved: (time) => set({ lastSaved: time }),
  toggleAIPanel: () => set((s) => ({ aiPanelOpen: !s.aiPanelOpen })),
}));
