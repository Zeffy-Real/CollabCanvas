"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import CanvasToolbar from "@/components/canvas/CanvasToolbar";
import ElementPanel from "@/components/panels/ElementPanel";
import AICopilot from "@/components/panels/AICopilot";
import TemplatePanel from "@/components/panels/TemplatePanel";
import PresenceBar from "@/components/collaboration/PresenceBar";
import { useCanvasStore } from "@/lib/canvas-store";
import { api, BoardData } from "@/lib/api";

const CanvasEditor = dynamic(() => import("@/components/canvas/CanvasEditor"), { ssr: false });

export default function BoardEditorPage() {
  const { id } = useParams<{ id: string }>();
  const [board, setBoard] = useState<BoardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const canvasRef = useRef<any>(null);
  const {
    tool, zoom, undoStack, redoStack,
    undo, redo, clearHistory, setSaving, setLastSaved, aiPanelOpen, toggleAIPanel, setTool,
  } = useCanvasStore();

  // Load board data
  useEffect(() => {
    api.getBoard(id)
      .then((b) => {
        setBoard(b);
        setLoading(false);
      })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [id]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toLowerCase();
      if (e.ctrlKey && key === "z") { e.preventDefault(); handleUndo(); }
      else if (e.ctrlKey && key === "y") { e.preventDefault(); handleRedo(); }
      else if (e.ctrlKey && key === "s") { e.preventDefault(); handleSave(); }
      else if (key === "delete" || key === "backspace") { e.preventDefault(); handleDelete(); }
      else if (key === "v") setTool("select");
      else if (key === "r") setTool("rect");
      else if (key === "c") setTool("circle");
      else if (key === "d") setTool("diamond");
      else if (key === "t") setTool("triangle");
      else if (key === "l") setTool("line");
      else if (key === "x") setTool("text");
      else if (key === "p") setTool("draw");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [canvasRef.current]);

  const handleCanvasReady = useCallback((canvas: any) => {
    canvasRef.current = canvas;

    // Load board state
    if (board?.canvas_json) {
      try {
        const json = typeof board.canvas_json === "string" ? JSON.parse(board.canvas_json) : board.canvas_json;
        if (json.objects && json.objects.length > 0) {
          canvas.loadFromJSON(json, () => {
            canvas.requestRenderAll();
            clearHistory();
          });
        }
      } catch { /* ignore parse errors */ }
    }
  }, [board]);

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prevState = undo();
    if (prevState && undoStack.length > 0) {
      const lastState = undoStack[undoStack.length - 1] || prevState;
      try { canvas.loadFromJSON(JSON.parse(lastState), () => canvas.requestRenderAll()); } catch {}
    }
  };

  const handleRedo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const nextState = redo();
    if (nextState) {
      try { canvas.loadFromJSON(JSON.parse(nextState), () => canvas.requestRenderAll()); } catch {}
    }
  };

  const handleDelete = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (active) {
      canvas.remove(active);
      canvas.requestRenderAll();
    }
  };

  const handleSave = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSaving(true);
    try {
      const json = canvas.toJSON();
      await api.updateBoard(id, { canvas_json: json });
      const now = new Date().toLocaleTimeString("zh-CN");
      setLastSaved(now);
    } catch { /* ignore */ }
    finally { setSaving(false); }
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL({ format: "png", multiplier: 2 });
    const link = document.createElement("a");
    link.download = `${board?.title || "白板"}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleAddElement = (type: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Element is added via CanvasEditor's mouse:down handler when tool is active
  };

  const handleGenerateDiagram = (objects: any[]) => {
    const canvas = canvasRef.current;
    if (!canvas || !objects.length) return;
    import("@/components/canvas/CanvasEditor").then((mod) => {
      mod.loadDiagramObjects(canvas, objects);
    });
  };

  const handleApplyTemplate = (canvasJson: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const json = typeof canvasJson === "string" ? JSON.parse(canvasJson) : canvasJson;
      canvas.loadFromJSON(json, () => {
        canvas.requestRenderAll();
        clearHistory();
      });
    } catch {}
  };

  const { isSaving, lastSaved } = useCanvasStore();

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
        <div style={{ textAlign: "center" }}>
          <div className="spinner" style={{ margin: "0 auto" }} />
          <p style={{ color: "var(--gray-500)", marginTop: 12 }}>加载白板中……</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card" style={{ maxWidth: 500, margin: "80px auto", textAlign: "center", padding: 60 }}>
        <p style={{ fontSize: 36, marginBottom: 8 }}>⚠️</p>
        <p style={{ color: "var(--red-700)" }}>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 56px)" }}>
      {/* Toolbar */}
      <CanvasToolbar
        onUndo={handleUndo}
        onRedo={handleRedo}
        onDelete={handleDelete}
        onExport={handleExport}
        onSave={handleSave}
        isSaving={isSaving}
      />

      {/* Main area */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Panel: Elements + Templates */}
        <div style={{ width: 220, overflowY: "auto", borderRight: "1px solid var(--gray-200)", background: "#fafafa" }}>
          <ElementPanel onAddElement={handleAddElement} />
          <div style={{ borderTop: "1px solid var(--gray-200)" }}>
            <TemplatePanel onApplyTemplate={handleApplyTemplate} />
          </div>
        </div>

        {/* Canvas */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            background: "#e8e8e8",
            backgroundImage: "radial-gradient(circle, #d0d0d0 1px, transparent 1px)",
            backgroundSize: "20px 20px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              overflow: "auto",
            }}
          >
            <div style={{ transformOrigin: "0 0", transform: `scale(${zoom / 100})` }}>
              <CanvasEditor onCanvasReady={handleCanvasReady} onSave={handleSave} />
            </div>
          </div>
        </div>

        {/* Right Panel: AI Copilot */}
        {aiPanelOpen && <AICopilot onGenerateDiagram={handleGenerateDiagram} />}
      </div>

      {/* Bottom Bar */}
      <PresenceBar lastSaved={lastSaved} />

      {/* AI Copilot Toggle */}
      {!aiPanelOpen && (
        <button
          onClick={toggleAIPanel}
          className="btn btn-primary"
          style={{
            position: "fixed",
            right: 16,
            bottom: 48,
            borderRadius: "50%",
            width: 48,
            height: 48,
            padding: 0,
            fontSize: 20,
            boxShadow: "var(--shadow-lg)",
            zIndex: 40,
          }}
          title="AI Copilot"
        >
          🤖
        </button>
      )}
    </div>
  );
}
