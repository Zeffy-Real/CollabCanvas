"use client";

import { useState, useEffect } from "react";
import { api, TemplateData } from "@/lib/api";

const CATEGORY_LABELS: Record<string, string> = {
  "流程图": "流程图",
  "架构": "架构图",
  "思维导图": "思维导图",
  "通用": "通用模板",
};

export default function TemplatePanel({ onApplyTemplate }: { onApplyTemplate: (canvasJson: string) => void }) {
  const [templates, setTemplates] = useState<TemplateData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listTemplates().then(setTemplates).finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(templates.map((t) => t.category))];

  return (
    <div style={{ padding: 16, overflowY: "auto" }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--gray-800)", marginBottom: 4 }}>
        📐 模板库
      </h3>
      <p style={{ fontSize: 12, color: "var(--gray-500)", marginBottom: 14 }}>
        点击模板应用到画布
      </p>

      {loading ? (
        <div style={{ textAlign: "center", padding: 20 }}>
          <div className="spinner" style={{ margin: "0 auto" }} />
        </div>
      ) : (
        categories.map((cat) => (
          <div key={cat} style={{ marginBottom: 18 }}>
            <h4 style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-600)", marginBottom: 8, textTransform: "uppercase" }}>
              {CATEGORY_LABELS[cat] || cat}
            </h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {templates
                .filter((t) => t.category === cat)
                .map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => onApplyTemplate(tpl.canvas_json)}
                    style={{
                      padding: 10,
                      border: "1.5px solid var(--gray-200)",
                      borderRadius: "var(--radius)",
                      background: "white",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all var(--transition)",
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.borderColor = "var(--brand-400)"; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.borderColor = "var(--gray-200)"; }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--gray-800)", marginBottom: 4 }}>
                      {tpl.name}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--gray-500)", lineHeight: 1.3 }}>
                      {tpl.description.length > 30 ? tpl.description.slice(0, 30) + "…" : tpl.description}
                    </div>
                  </button>
                ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
