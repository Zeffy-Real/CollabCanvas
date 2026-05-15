"use client";

import { useCanvasStore } from "@/lib/canvas-store";

const SHAPES = [
  { type: "rect", label: "矩形", icon: "▬", color: "#e3f2fd" },
  { type: "circle", label: "圆形", icon: "○", color: "#e8f5e9" },
  { type: "diamond", label: "菱形", icon: "◇", color: "#fff3e0" },
  { type: "triangle", label: "三角形", icon: "△", color: "#f3e5f5" },
];

export default function ElementPanel({ onAddElement }: { onAddElement: (type: string) => void }) {
  const { setTool } = useCanvasStore();

  return (
    <div
      style={{
        width: 180,
        background: "white",
        borderRight: "1px solid var(--gray-200)",
        padding: 12,
        overflowY: "auto",
        height: "100%",
      }}
    >
      <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--gray-600)", marginBottom: 10, textTransform: "uppercase" }}>
        基础形状
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {SHAPES.map((s) => (
          <button
            key={s.type}
            onClick={() => { setTool(s.type as any); onAddElement(s.type); }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: "10px 6px",
              border: "1.5px solid var(--gray-200)",
              borderRadius: "var(--radius)",
              background: s.color,
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 22 }}>{s.icon}</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: "var(--gray-700)" }}>{s.label}</span>
          </button>
        ))}
      </div>

      <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--gray-600)", marginTop: 16, marginBottom: 10, textTransform: "uppercase" }}>
        其他元素
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <button
          onClick={() => { setTool("text"); }}
          style={{
            padding: "10px 12px",
            border: "1.5px solid var(--gray-200)",
            borderRadius: "var(--radius)",
            background: "white",
            cursor: "pointer",
            textAlign: "left",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 16 }}>T</span> 文本框
        </button>
        <button
          onClick={() => { setTool("line"); }}
          style={{
            padding: "10px 12px",
            border: "1.5px solid var(--gray-200)",
            borderRadius: "var(--radius)",
            background: "white",
            cursor: "pointer",
            textAlign: "left",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 16 }}>╱</span> 连接线
        </button>
        <button
          onClick={() => { setTool("draw"); }}
          style={{
            padding: "10px 12px",
            border: "1.5px solid var(--gray-200)",
            borderRadius: "var(--radius)",
            background: "white",
            cursor: "pointer",
            textAlign: "left",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 16 }}>✎</span> 自由画笔
        </button>
      </div>
    </div>
  );
}
