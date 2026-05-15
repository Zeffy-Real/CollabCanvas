import { Hono } from "hono";
import { getDb } from "../db/connection";

export const templateRoutes = new Hono();

templateRoutes.get("/", (c) => {
  const db = getDb();
  const category = c.req.query("category");
  let templates;
  if (category) {
    templates = db.query("SELECT id, name, description, category, thumbnail, downloads FROM templates WHERE category = ? ORDER BY created_at DESC").all(category);
  } else {
    templates = db.query("SELECT id, name, description, category, thumbnail, downloads FROM templates ORDER BY created_at DESC").all();
  }
  return c.json(templates);
});

templateRoutes.get("/:id", (c) => {
  const db = getDb();
  const tpl = db.query("SELECT * FROM templates WHERE id = ?").get(c.req.param("id"));
  if (!tpl) return c.json({ error: "模板不存在" }, 404);
  return c.json(tpl);
});
