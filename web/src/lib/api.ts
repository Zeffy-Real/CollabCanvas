const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "请求失败");
    throw new Error(detail || `HTTP ${res.status}`);
  }
  return res.json();
}

export interface BoardData {
  id: string;
  title: string;
  description: string;
  canvas_json: string;
  thumbnail?: string;
  created_at: string;
  updated_at: string;
}

export interface TemplateData {
  id: string;
  name: string;
  description: string;
  category: string;
  canvas_json: string;
  thumbnail?: string;
  downloads: number;
}

export interface AIGenerateResult {
  reply: string;
  diagram: { objects: any[] };
  took: string;
}

export const api = {
  listBoards: () => request<BoardData[]>("/api/boards"),
  getBoard: (id: string) => request<BoardData>(`/api/boards/${id}`),
  createBoard: (title: string) =>
    request<BoardData>("/api/boards", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),
  updateBoard: (id: string, data: { canvas_json?: any; title?: string }) =>
    request<BoardData>(`/api/boards/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteBoard: (id: string) =>
    request<{ status: string }>(`/api/boards/${id}`, { method: "DELETE" }),

  listTemplates: (category?: string) =>
    request<TemplateData[]>(`/api/templates${category ? `?category=${encodeURIComponent(category)}` : ""}`),
  getTemplate: (id: string) => request<TemplateData>(`/api/templates/${id}`),

  aiGenerate: (prompt: string) =>
    request<AIGenerateResult>("/api/ai/generate", {
      method: "POST",
      body: JSON.stringify({ prompt }),
    }),
};
