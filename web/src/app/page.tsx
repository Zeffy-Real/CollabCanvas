"use client";

import Link from "next/link";

const FEATURES = [
  {
    icon: "🎨",
    title: "智能画布",
    desc: "支持矩形、圆形、菱形、三角形、连线、文本、便签、自由画笔等丰富元素。无限画布，缩放平移流畅自如。",
  },
  {
    icon: "🤖",
    title: "AI Copilot",
    desc: "自然语言描述需求，AI 自动生成流程图、架构图、思维导图。持续对话，迭代修改图表。",
  },
  {
    icon: "📐",
    title: "模板库",
    desc: "内置流程图、架构图、UML、SWOT等专业模板。一键应用，快速开始创作。",
  },
  {
    icon: "👥",
    title: "实时协作",
    desc: "多人同时编辑，实时同步操作。在线状态、光标位置和选中指示器一目了然。",
  },
];

export default function LandingPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--brand-600) 0%, var(--brand-900) 100%)",
          color: "white",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, letterSpacing: -0.5 }}>
            <span style={{ color: "var(--teal-400)" }}>Collab</span>Canvas
          </h1>
          <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 32, lineHeight: 1.7 }}>
            企业级智能协作白板。AI 驱动图表生成，模板丰富，实时协作，让创意无限延展。
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link href="/boards" className="btn" style={{ background: "var(--teal-500)", color: "#fff", padding: "12px 28px", fontSize: 16, fontWeight: 600, border: "none" }}>
              开始创作 →
            </Link>
            <Link href="/templates" className="btn" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "12px 28px", fontSize: 16, fontWeight: 600, border: "none" }}>
              浏览模板
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "60px 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 700, color: "var(--brand-600)", marginBottom: 40 }}>
          为什么选择 CollabCanvas？
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="card animate-slide-up"
              style={{ animationDelay: `${i * 0.08}s`, textAlign: "center" }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, color: "var(--gray-800)" }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: "var(--gray-600)", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "40px 24px 80px" }}>
        <Link href="/boards" className="btn btn-primary" style={{ padding: "14px 36px", fontSize: 17 }}>
          🚀 开始免费使用
        </Link>
        <p style={{ marginTop: 12, fontSize: 13, color: "var(--gray-500)" }}>无需注册，打开即用</p>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px 24px", borderTop: "1px solid var(--gray-200)", fontSize: 12, color: "var(--gray-500)" }}>
        <p>© 2026 CollabCanvas by <a href="https://github.com/Zeffy-Real" style={{ color: "var(--brand-500)" }}>Zeffy-Real</a></p>
      </footer>
    </div>
  );
}
