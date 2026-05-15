"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, TemplateData } from "@/lib/api";

const CATEGORIES = ["全部", "流程图", "架构", "思维导图", "通用"];

export default function TemplatesPage() {
  const router = useRouter();
  const [templates, setTemplates] = useState<TemplateData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState("全部");

  useEffect(() => {
    setLoading(true);
    api.listTemplates(activeCat === "全部" ? undefined : activeCat)
      .then(setTemplates)
      .finally(() => setLoading(false));
  }, [activeCat]);

  const handleUseTemplate = async (tpl: TemplateData) => {
    const board = await api.createBoard(tpl.name);
    // Apply template canvas to the new board
    await api.updateBoard(board.id, { canvas_json: JSON.parse(tpl.canvas_json) });
    router.push(`/boards/${board.id}`);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1100, margin: "0 auto", padding: "24px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--brand-600)" }}>
          🛍️ 模板市场
        </h1>
        <p style={{ color: "var(--gray-600)", marginTop: 4, fontSize: 13 }}>
          选择一个模板快速开始，或浏览社区模板获取灵感
        </p>
      </div>

      {/* Category tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={activeCat === cat ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 80 }}>
          <div className="spinner" style={{ margin: "0 auto" }} />
        </div>
      ) : templates.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: 48, marginBottom: 8 }}>📐</p>
          <p>该分类暂无模板</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {templates.map((tpl) => (
            <div key={tpl.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  height: 130,
                  borderRadius: "var(--radius-sm)",
                  marginBottom: 12,
                  background: "linear-gradient(135deg, var(--brand-50), var(--gray-100))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 40,
                }}
              >
                {tpl.category === "流程图" ? "🔄" : tpl.category === "架构" ? "🏗️" : tpl.category === "思维导图" ? "🧠" : "📋"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--gray-800)" }}>{tpl.name}</h3>
                  <span className="badge badge-purple">{tpl.category}</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--gray-500)", lineHeight: 1.4, marginBottom: 12 }}>
                  {tpl.description}
                </p>
              </div>
              <button onClick={() => handleUseTemplate(tpl)} className="btn btn-primary" style={{ width: "100%" }}>
                使用此模板 →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
