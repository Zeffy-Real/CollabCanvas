"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, BoardData } from "@/lib/api";

export default function BoardsPage() {
  const [boards, setBoards] = useState<BoardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);

  const fetchBoards = () => {
    api.listBoards().then(setBoards).finally(() => setLoading(false));
  };
  useEffect(fetchBoards, []);

  const handleCreate = async () => {
    if (!title.trim()) return;
    setCreating(true);
    await api.createBoard(title.trim());
    setTitle("");
    setShowModal(false);
    setCreating(false);
    setLoading(true);
    fetchBoards();
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("确定删除此白板？")) return;
    await api.deleteBoard(id);
    fetchBoards();
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1100, margin: "0 auto", padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--brand-600)" }}>📋 我的白板</h1>
          <p style={{ color: "var(--gray-600)", marginTop: 4, fontSize: 13 }}>管理你创建的所有白板</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          ➕ 新建白板
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 80 }}>
          <div className="spinner" style={{ margin: "0 auto" }} />
        </div>
      ) : boards.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: 48, marginBottom: 8 }}>🎨</p>
          <p style={{ fontSize: 16, fontWeight: 500 }}>还没有白板</p>
          <p style={{ marginTop: 4 }}>创建你的第一个白板，开始创作</p>
          <button onClick={() => setShowModal(true)} className="btn btn-primary" style={{ marginTop: 16 }}>
            ➕ 新建白板
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {boards.map((board) => (
            <Link
              key={board.id}
              href={`/boards/${board.id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="card" style={{ cursor: "pointer", height: "100%" }}>
                <div
                  style={{
                    height: 120,
                    borderRadius: "var(--radius-sm)",
                    marginBottom: 12,
                    background: "linear-gradient(135deg, var(--brand-50), var(--brand-100))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    color: "var(--brand-300)",
                  }}
                >
                  🎨
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--gray-800)", marginBottom: 4 }}>
                      {board.title}
                    </h3>
                    <p style={{ fontSize: 12, color: "var(--gray-500)" }}>
                      {new Date(board.updated_at).toLocaleDateString("zh-CN")}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(board.id, e)}
                    className="btn btn-ghost"
                    style={{ padding: 4, fontSize: 16, color: "var(--gray-500)" }}
                    title="删除"
                  >
                    🗑
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: "var(--brand-600)" }}>
              新建白板
            </h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder="输入白板名称……"
              autoFocus
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
              <button onClick={() => setShowModal(false)} className="btn btn-ghost">取消</button>
              <button onClick={handleCreate} disabled={creating || !title.trim()} className="btn btn-primary">
                {creating ? "创建中…" : "创建"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
