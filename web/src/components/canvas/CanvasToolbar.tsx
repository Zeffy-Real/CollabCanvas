"use client";

import { useCanvasStore, CanvasTool } from "@/lib/canvas-store";

const TOOLS: { tool: CanvasTool; label: string; icon: string; key: string }[] = [
  { tool: "select", label: "选择", icon: "⤡", key: "V" },
  { tool: "rect", label: "矩形", icon: "▬", key: "R" },
  { tool: "circle", label: "圆形", icon: "○", key: "C" },
  { tool: "diamond", label: "菱形", icon: "◇", key: "D" },
  { tool: "triangle", label: "三角形", icon: "△", key: "T" },
  { tool: "line", label: "连线", icon: "╱", key: "L" },
  { tool: "text", label: "文本", icon: "T", key: "X" },
  { tool: "draw", label: "画笔", icon: "✎", key: "P" },
];

export default function CanvasToolbar({
  onUndo,
  onRedo,
  onDelete,
  onExport,
  onSave,
  isSaving,
}: {
  onUndo: () => void;
  onRedo: () => void;
  onDelete: () => void;
  onExport: () => void;
  onSave: () => void;
  isSaving: boolean;
}) {
  const { tool, setTool, zoom, setZoom } = useCanvasStore();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "6px 12px",
        background: "white",
        borderBottom: "1px solid var(--gray-200)",
        flexWrap: "wrap",
      }}
    >
      {/* Tool Buttons */}
      {TOOLS.map((t) => (
        <button
          key={t.tool}
          onClick={() => setTool(t.tool)}
          title={`${t.label} (${t.key})`}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "6px 10px",
            border: "none",
            borderRadius: "var(--radius-sm)",
            background: tool === t.tool ? "var(--brand-100)" : "transparent",
            color: tool === t.tool ? "var(--brand-600)" : "var(--gray-600)",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: tool === t.tool ? 600 : 400,
          }}
        >
          <span style={{ fontSize: 18, marginBottom: 1 }}>{t.icon}</span>
          {t.label}
        </button>
      ))}

      <div style={{ width: 1, height: 28, background: "var(--gray-300)", margin: "0 8px" }} />

      {/* Undo/Redo */}
      <button onClick={onUndo} className="btn btn-ghost btn-sm" title="撤销 Ctrl+Z">
        ↩ 撤销
      </button>
      <button onClick={onRedo} className="btn btn-ghost btn-sm" title="重做 Ctrl+Y">
        ↪ 重做
      </button>
      <button onClick={onDelete} className="btn btn-ghost btn-sm" title="删除 Delete">
        🗑 删除
      </button>

      <div style={{ width: 1, height: 28, background: "var(--gray-300)", margin: "0 8px" }} />

      {/* Zoom */}
      <button onClick={() => setZoom(zoom - 10)} className="btn btn-ghost btn-sm">−</button>
      <span style={{ fontSize: 13, fontWeight: 600, minWidth: 44, textAlign: "center", color: "var(--gray-700)" }}>
        {zoom}%
      </span>
      <button onClick={() => setZoom(zoom + 10)} className="btn btn-ghost btn-sm">+</button>
      <button onClick={() => setZoom(100)} className="btn btn-ghost btn-sm" title="重置缩放">
        1:1
      </button>

      <div style={{ flex: 1 }} />

      {/* Actions */}
      <button onClick={onSave} className="btn btn-primary btn-sm" disabled={isSaving}>
        {isSaving ? "保存中…" : "💾 保存"}
      </button>
      <button onClick={onExport} className="btn btn-outline btn-sm">
        📥 导出 PNG
      </button>
    </div>
  );
}
