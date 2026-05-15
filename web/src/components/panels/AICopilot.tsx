"use client";

import { useState, useRef, useEffect } from "react";
import { api } from "@/lib/api";

interface Message {
  role: "user" | "ai";
  text: string;
  diagram?: { objects: any[] };
}

const SUGGESTIONS = [
  "画一个用户注册流程图",
  "画一个微服务架构图",
  "画一个 OAuth 2.0 授权流程",
];

export default function AICopilot({
  onGenerateDiagram,
}: {
  onGenerateDiagram: (objects: any[]) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "你好！我是 AI Copilot，可以帮你生成流程图、架构图和思维导图。试试下面的建议，或者直接告诉我你想要什么图表。" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = async (prompt: string) => {
    const text = prompt || input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const result = await api.aiGenerate(text);
      const msg: Message = { role: "ai", text: result.reply, diagram: result.diagram };
      setMessages((m) => [...m, msg]);
      if (result.diagram.objects?.length > 0) {
        setTimeout(() => onGenerateDiagram(result.diagram.objects), 300);
      }
    } catch {
      setMessages((m) => [...m, { role: "ai", text: "抱歉，生成失败了，请重试。" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: 280,
        background: "white",
        borderLeft: "1px solid var(--gray-200)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--gray-200)" }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--brand-600)" }}>
          🤖 AI Copilot
        </h3>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className="animate-fade-in"
            style={{
              padding: "8px 12px",
              borderRadius: "var(--radius)",
              background: msg.role === "ai" ? "var(--gray-50)" : "var(--brand-50)",
              fontSize: 13,
              lineHeight: 1.6,
              maxWidth: "100%",
            }}
          >
            <strong style={{ fontSize: 11, color: msg.role === "ai" ? "var(--brand-600)" : "var(--gray-600)" }}>
              {msg.role === "ai" ? "🤖 AI" : "👤 你"}
            </strong>
            <p style={{ marginTop: 4, color: "var(--gray-800)" }}>{msg.text}</p>
            {msg.diagram && msg.diagram.objects.length > 0 && (
              <div style={{ marginTop: 6, fontSize: 11, color: "var(--green-700)" }}>
                ✅ 已生成 {msg.diagram.objects.length} 个元素到画布
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ padding: "8px 12px", display: "flex", gap: 6, alignItems: "center" }}>
            <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
            <span style={{ fontSize: 12, color: "var(--gray-500)" }}>AI 思考中……</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div style={{ padding: "8px 12px", display: "flex", flexWrap: "wrap", gap: 4, borderTop: "1px solid var(--gray-100)" }}>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => handleSend(s)}
            disabled={loading}
            style={{
              padding: "3px 10px",
              border: "1px solid var(--gray-300)",
              borderRadius: 14,
              background: "white",
              cursor: "pointer",
              fontSize: 11,
              color: "var(--gray-600)",
              whiteSpace: "nowrap",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: 10, borderTop: "1px solid var(--gray-200)", display: "flex", gap: 6 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
          placeholder="描述你想要的图表……"
          style={{ flex: 1, padding: "8px 10px", fontSize: 13 }}
          disabled={loading}
        />
        <button onClick={() => handleSend(input)} disabled={loading} className="btn btn-primary" style={{ padding: "8px 12px" }}>
          →
        </button>
      </div>
    </div>
  );
}
