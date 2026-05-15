import { Hono } from "hono";
import { nanoid } from "nanoid";
import { getDb } from "../db/connection";

export const boardRoutes = new Hono();

boardRoutes.get("/", (c) => {
  const db = getDb();
  const boards = db.query("SELECT id, title, description, thumbnail, created_at, updated_at FROM boards ORDER BY updated_at DESC").all();
  return c.json(boards);
});

boardRoutes.get("/:id", (c) => {
  const db = getDb();
  const board = db.query("SELECT * FROM boards WHERE id = ?").get(c.req.param("id"));
  if (!board) return c.json({ error: "白板不存在" }, 404);
  return c.json(board);
});

boardRoutes.post("/", async (c) => {
  const db = getDb();
  const body = await c.req.json().catch(() => ({}));
  const id = nanoid(12);
  const title = body.title || "未命名白板";
  const emptyCanvas = JSON.stringify({ version: "5.3.0", objects: [] });

  db.run(
    "INSERT INTO boards (id, title, canvas_json, created_at, updated_at) VALUES (?, ?, ?, datetime('now'), datetime('now'))",
    [id, title, emptyCanvas]
  );

  const board = db.query("SELECT * FROM boards WHERE id = ?").get(id);
  return c.json(board, 201);
});

boardRoutes.put("/:id", async (c) => {
  const db = getDb();
  const id = c.req.param("id");
  const body = await c.req.json().catch(() => ({}));

  if (body.canvas_json) {
    db.run("UPDATE boards SET canvas_json = ?, updated_at = datetime('now') WHERE id = ?", [JSON.stringify(body.canvas_json), id]);
  }
  if (body.title) {
    db.run("UPDATE boards SET title = ?, updated_at = datetime('now') WHERE id = ?", [body.title, id]);
  }
  if (body.thumbnail) {
    db.run("UPDATE boards SET thumbnail = ?, updated_at = datetime('now') WHERE id = ?", [body.thumbnail, id]);
  }

  const board = db.query("SELECT * FROM boards WHERE id = ?").get(id);
  if (!board) return c.json({ error: "白板不存在" }, 404);
  return c.json(board);
});

boardRoutes.delete("/:id", (c) => {
  const db = getDb();
  const id = c.req.param("id");
  db.run("DELETE FROM boards WHERE id = ?", [id]);
  return c.json({ status: "deleted" });
});
