import { Hono } from "hono";

export const aiRoutes = new Hono();

const MOCK_RESPONSES: Record<string, any> = {
  "用户注册流程": {
    reply: "好的，我已经为你生成了用户注册流程图，放在画布上了。包含表单填写、邮箱验证、成功/失败两条分支。你可以自由拖拽调整节点位置。",
    diagram: {
      objects: [
        { type: "rect", left: 280, top: 40, width: 160, height: 50, rx: 25, ry: 25, fill: "#1a237e", stroke: null },
        { type: "textbox", left: 290, top: 52, width: 140, fontSize: 13, fill: "#fff", text: "用户填写注册表单" },
        { type: "rect", left: 280, top: 150, width: 160, height: 50, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 290, top: 162, width: 140, fontSize: 13, fill: "#333", text: "系统验证邮箱格式" },
        { type: "diamond", left: 275, top: 260, width: 170, height: 80, rx: 10, ry: 10, fill: "#fff3e0", stroke: "#ff9800" },
        { type: "textbox", left: 295, top: 285, width: 130, fontSize: 12, fill: "#333", text: "验证是否通过？" },
        { type: "rect", left: 120, top: 410, width: 150, height: 50, fill: "#e8f5e9", stroke: "#4caf50" },
        { type: "textbox", left: 130, top: 422, width: 130, fontSize: 13, fill: "#333", text: "创建账户并发欢迎邮件" },
        { type: "rect", left: 460, top: 410, width: 130, height: 50, fill: "#ffebee", stroke: "#f44336" },
        { type: "textbox", left: 470, top: 422, width: 110, fontSize: 13, fill: "#333", text: "提示错误信息" },
      ],
    },
  },
  "微服务架构": {
    reply: "已生成微服务架构图。包含 API 网关、三个核心微服务（用户/订单/支付）、消息队列和 PostgreSQL 数据库。",
    diagram: {
      objects: [
        { type: "rect", left: 310, top: 30, width: 140, height: 50, rx: 8, ry: 8, fill: "#1a237e", stroke: null },
        { type: "textbox", left: 330, top: 42, width: 100, fontSize: 14, fill: "#fff", text: "API 网关" },
        { type: "rect", left: 60, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 80, top: 198, width: 100, fontSize: 12, fill: "#333", text: "用户服务" },
        { type: "rect", left: 260, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 280, top: 198, width: 100, fontSize: 12, fill: "#333", text: "订单服务" },
        { type: "rect", left: 460, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 480, top: 198, width: 100, fontSize: 12, fill: "#333", text: "支付服务" },
        { type: "rect", left: 160, top: 340, width: 160, height: 50, rx: 8, ry: 8, fill: "#f3e5f5", stroke: "#9c27b0" },
        { type: "textbox", left: 175, top: 355, width: 130, fontSize: 12, fill: "#333", text: "消息队列 (Kafka)" },
        { type: "rect", left: 400, top: 340, width: 150, height: 50, rx: 8, ry: 8, fill: "#f3e5f5", stroke: "#9c27b0" },
        { type: "textbox", left: 415, top: 355, width: 120, fontSize: 12, fill: "#333", text: "PostgreSQL" },
      ],
    },
  },
  "OAuth": {
    reply: "已生成 OAuth 2.0 授权码模式流程图。展示客户端、授权服务器、资源服务器三者之间的标准交互流程。",
    diagram: {
      objects: [
        { type: "rect", left: 280, top: 30, width: 150, height: 50, rx: 8, ry: 8, fill: "#1a237e", stroke: null },
        { type: "textbox", left: 290, top: 42, width: 130, fontSize: 14, fill: "#fff", text: "OAuth 2.0 授权流程" },
        { type: "rect", left: 100, top: 140, width: 180, height: 45, rx: 4, ry: 4, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 110, top: 152, width: 160, fontSize: 12, fill: "#333", text: "1. 客户端请求授权 (client_id)" },
        { type: "rect", left: 100, top: 230, width: 180, height: 45, rx: 4, ry: 4, fill: "#fff3e0", stroke: "#ff9800" },
        { type: "textbox", left: 110, top: 242, width: 160, fontSize: 12, fill: "#333", text: "2. 用户登录并授权" },
        { type: "rect", left: 100, top: 320, width: 180, height: 45, rx: 4, ry: 4, fill: "#e3f2fd", stroke: "#1a237e" },
        { type: "textbox", left: 110, top: 332, width: 160, fontSize: 12, fill: "#333", text: "3. 返回授权码 (code)" },
        { type: "rect", left: 100, top: 410, width: 180, height: 45, rx: 4, ry: 4, fill: "#e8f5e9", stroke: "#4caf50" },
        { type: "textbox", left: 110, top: 422, width: 160, fontSize: 12, fill: "#333", text: "4. 用 code 换取 access_token" },
        { type: "rect", left: 100, top: 500, width: 180, height: 45, rx: 4, ry: 4, fill: "#e8f5e9", stroke: "#4caf50" },
        { type: "textbox", left: 110, top: 512, width: 160, fontSize: 12, fill: "#333", text: "5. 用 token 访问资源" },
      ],
    },
  },
  default: {
    reply: "我理解你的需求。不过目前我主要擅长生成流程图、架构图和思维导图。你可以试试说「画一个用户注册流程图」或「画一个微服务架构图」。",
    diagram: { objects: [] },
  },
};

aiRoutes.post("/generate", async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const prompt: string = (body.prompt || "").toLowerCase();

  // Match prompt to mock response
  let response;
  if (prompt.includes("注册") || prompt.includes("流程")) {
    response = MOCK_RESPONSES["用户注册流程"];
  } else if (prompt.includes("微服务") || prompt.includes("架构")) {
    response = MOCK_RESPONSES["微服务架构"];
  } else if (prompt.includes("oauth") || prompt.includes("授权")) {
    response = MOCK_RESPONSES["OAuth"];
  } else {
    response = MOCK_RESPONSES["default"];
  }

  // Simulate AI processing delay
  await new Promise((r) => setTimeout(r, 800));

  return c.json({
    reply: response.reply,
    diagram: response.diagram,
    took: "~0.8s",
  });
});
