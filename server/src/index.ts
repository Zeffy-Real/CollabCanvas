import { Hono } from "hono";
import { cors } from "hono/cors";
import { initDb } from "./db/schema";
import { seedTemplates } from "./seed";
import { boardRoutes } from "./routes/boards";
import { templateRoutes } from "./routes/templates";
import { aiRoutes } from "./routes/ai";

initDb();
seedTemplates();

const app = new Hono();

app.use("*", cors({ origin: "*", allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH"] }));

app.route("/api/boards", boardRoutes);
app.route("/api/templates", templateRoutes);
app.route("/api/ai", aiRoutes);

app.get("/api/health", (c) => c.json({ status: "healthy", service: "CollabCanvas" }));

export default { port: 3001, fetch: app.fetch };
