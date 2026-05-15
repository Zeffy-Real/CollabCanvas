import { getDb } from "./db/connection";

const TEMPLATES = [
  {
    id: "tpl-user-register",
    name: "用户注册流程图",
    description: "标准用户注册流程，含邮箱验证和异常处理",
    category: "流程图",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "rect", left: 300, top: 40, width: 160, height: 50, rx: 25, ry: 25, fill: "#1a237e", stroke: null, name: "start" },
        { type: "textbox", left: 310, top: 50, width: 140, fontSize: 13, fill: "#fff", text: "用户填写注册表单", name: "label1" },
        { type: "rect", left: 300, top: 150, width: 160, height: 50, fill: "#e3f2fd", stroke: "#1a237e", name: "step1" },
        { type: "textbox", left: 310, top: 162, width: 140, fontSize: 13, fill: "#333", text: "系统验证邮箱格式", name: "label2" },
        { type: "diamond", left: 295, top: 260, width: 170, height: 80, rx: 10, ry: 10, fill: "#fff3e0", stroke: "#ff9800", name: "decide" },
        { type: "textbox", left: 310, top: 282, width: 140, fontSize: 12, fill: "#333", text: "验证是否通过？", name: "label3" },
        { type: "rect", left: 130, top: 410, width: 150, height: 50, fill: "#e8f5e9", stroke: "#4caf50", name: "success" },
        { type: "textbox", left: 140, top: 422, width: 130, fontSize: 13, fill: "#333", text: "创建账户并发送欢迎邮件", name: "label4" },
        { type: "rect", left: 480, top: 410, width: 130, height: 50, fill: "#ffebee", stroke: "#f44336", name: "fail" },
        { type: "textbox", left: 490, top: 422, width: 110, fontSize: 13, fill: "#333", text: "提示错误信息", name: "label5" },
        { type: "line", left: 380, top: 90, x1: 380, y1: 90, x2: 380, y2: 150, stroke: "#666", strokeWidth: 2, name: "arrow1" },
        { type: "line", left: 380, top: 200, x1: 380, y1: 200, x2: 380, y2: 260, stroke: "#666", strokeWidth: 2, name: "arrow2" },
        { type: "line", left: 295, top: 300, x1: 295, y1: 300, x2: 205, y2: 410, stroke: "#4caf50", strokeWidth: 2, name: "arrow3" },
        { type: "line", left: 465, top: 300, x1: 465, y1: 300, x2: 545, y2: 410, stroke: "#f44336", strokeWidth: 2, name: "arrow4" },
      ],
    }),
  },
  {
    id: "tpl-microservice",
    name: "微服务架构图",
    description: "典型微服务系统架构，含网关、服务发现和消息队列",
    category: "架构",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "rect", left: 320, top: 30, width: 140, height: 50, rx: 8, ry: 8, fill: "#1a237e", stroke: null, name: "gateway" },
        { type: "textbox", left: 330, top: 42, width: 120, fontSize: 14, fill: "#fff", text: "API 网关", name: "label1" },
        { type: "rect", left: 60, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e", name: "svc1" },
        { type: "textbox", left: 70, top: 195, width: 120, fontSize: 12, fill: "#333", text: "用户服务", name: "label2" },
        { type: "rect", left: 260, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e", name: "svc2" },
        { type: "textbox", left: 270, top: 195, width: 120, fontSize: 12, fill: "#333", text: "订单服务", name: "label3" },
        { type: "rect", left: 460, top: 180, width: 140, height: 60, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e", name: "svc3" },
        { type: "textbox", left: 470, top: 195, width: 120, fontSize: 12, fill: "#333", text: "支付服务", name: "label4" },
        { type: "rect", left: 160, top: 340, width: 160, height: 50, rx: 8, ry: 8, fill: "#f3e5f5", stroke: "#9c27b0", name: "mq" },
        { type: "textbox", left: 175, top: 352, width: 130, fontSize: 12, fill: "#333", text: "消息队列 (Kafka)", name: "label5" },
        { type: "rect", left: 400, top: 340, width: 150, height: 50, rx: 8, ry: 8, fill: "#f3e5f5", stroke: "#9c27b0", name: "db" },
        { type: "textbox", left: 410, top: 352, width: 130, fontSize: 12, fill: "#333", text: "PostgreSQL", name: "label6" },
      ],
    }),
  },
  {
    id: "tpl-mindmap",
    name: "产品规划思维导图",
    description: "产品开发规划的树形思维导图结构",
    category: "思维导图",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "circle", left: 290, top: 180, width: 120, height: 120, rx: 60, ry: 60, fill: "#1a237e", stroke: null, name: "center" },
        { type: "textbox", left: 300, top: 225, width: 100, fontSize: 14, fill: "#fff", text: "产品规划", name: "label0" },
        { type: "rect", left: 80, top: 40, width: 120, height: 40, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n1" },
        { type: "textbox", left: 90, top: 48, width: 100, fontSize: 12, fill: "#333", text: "市场调研", name: "l1" },
        { type: "rect", left: 80, top: 130, width: 120, height: 40, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n2" },
        { type: "textbox", left: 90, top: 138, width: 100, fontSize: 12, fill: "#333", text: "竞品分析", name: "l2" },
        { type: "rect", left: 80, top: 220, width: 120, height: 40, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n3" },
        { type: "textbox", left: 90, top: 228, width: 100, fontSize: 12, fill: "#333", text: "用户画像", name: "l3" },
        { type: "rect", left: 80, top: 310, width: 120, height: 40, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n4" },
        { type: "textbox", left: 90, top: 318, width: 100, fontSize: 12, fill: "#333", text: "需求文档", name: "l4" },
        { type: "rect", left: 480, top: 40, width: 120, height: 40, rx: 6, ry: 6, fill: "#e8f5e9", stroke: "#4caf50", name: "n5" },
        { type: "textbox", left: 490, top: 48, width: 100, fontSize: 12, fill: "#333", text: "技术选型", name: "l5" },
        { type: "rect", left: 480, top: 130, width: 120, height: 40, rx: 6, ry: 6, fill: "#e8f5e9", stroke: "#4caf50", name: "n6" },
        { type: "textbox", left: 490, top: 138, width: 100, fontSize: 12, fill: "#333", text: "架构设计", name: "l6" },
        { type: "rect", left: 480, top: 220, width: 120, height: 40, rx: 6, ry: 6, fill: "#e8f5e9", stroke: "#4caf50", name: "n7" },
        { type: "textbox", left: 490, top: 228, width: 100, fontSize: 12, fill: "#333", text: "开发排期", name: "l7" },
        { type: "rect", left: 480, top: 310, width: 120, height: 40, rx: 6, ry: 6, fill: "#e8f5e9", stroke: "#4caf50", name: "n8" },
        { type: "textbox", left: 490, top: 318, width: 100, fontSize: 12, fill: "#333", text: "测试计划", name: "l8" },
      ],
    }),
  },
  {
    id: "tpl-oauth2",
    name: "OAuth 2.0 授权流程图",
    description: "OAuth 2.0 授权码模式的标准交互流程",
    category: "流程图",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "rect", left: 60, top: 40, width: 130, height: 45, rx: 8, ry: 8, fill: "#1a237e", stroke: null, name: "client" },
        { type: "textbox", left: 70, top: 50, width: 110, fontSize: 13, fill: "#fff", text: "客户端应用", name: "l1" },
        { type: "rect", left: 340, top: 40, width: 130, height: 45, rx: 8, ry: 8, fill: "#e3f2fd", stroke: "#1a237e", name: "auth" },
        { type: "textbox", left: 350, top: 50, width: 110, fontSize: 13, fill: "#333", text: "授权服务器", name: "l2" },
        { type: "rect", left: 610, top: 40, width: 130, height: 45, rx: 8, ry: 8, fill: "#e8f5e9", stroke: "#4caf50", name: "res" },
        { type: "textbox", left: 620, top: 50, width: 110, fontSize: 13, fill: "#333", text: "资源服务器", name: "l3" },
        { type: "rect", left: 60, top: 160, width: 160, height: 45, fill: "#fff", stroke: "#666", name: "step1" },
        { type: "textbox", left: 70, top: 170, width: 140, fontSize: 11, fill: "#333", text: "1. 请求授权 (client_id)", name: "s1" },
        { type: "rect", left: 340, top: 280, width: 160, height: 45, fill: "#fff", stroke: "#666", name: "step2" },
        { type: "textbox", left: 350, top: 290, width: 140, fontSize: 11, fill: "#333", text: "2. 返回授权码 (code)", name: "s2" },
        { type: "rect", left: 60, top: 400, width: 160, height: 45, fill: "#fff", stroke: "#666", name: "step3" },
        { type: "textbox", left: 70, top: 410, width: 140, fontSize: 11, fill: "#333", text: "3. 用 code 换取 token", name: "s3" },
        { type: "rect", left: 340, top: 500, width: 160, height: 45, fill: "#fff", stroke: "#666", name: "step4" },
        { type: "textbox", left: 350, top: 510, width: 140, fontSize: 11, fill: "#333", text: "4. 返回 access_token", name: "s4" },
      ],
    }),
  },
  {
    id: "tpl-swot",
    name: "SWOT 分析图",
    description: "企业战略 SWOT 分析四象限模板",
    category: "通用",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "rect", left: 100, top: 80, width: 280, height: 180, fill: "#e3f2fd", stroke: "#1a237e", strokeWidth: 2, name: "s" },
        { type: "textbox", left: 200, top: 90, width: 60, fontSize: 18, fill: "#1a237e", text: "S 优势", fontWeight: "bold", name: "sl" },
        { type: "textbox", left: 120, top: 130, width: 240, fontSize: 12, fill: "#555", text: "• 技术团队经验丰富\n• 品牌知名度高\n• 用户基数大", name: "sitems" },
        { type: "rect", left: 420, top: 80, width: 280, height: 180, fill: "#ffebee", stroke: "#f44336", strokeWidth: 2, name: "w" },
        { type: "textbox", left: 520, top: 90, width: 60, fontSize: 18, fill: "#c62828", text: "W 劣势", fontWeight: "bold", name: "wl" },
        { type: "textbox", left: 440, top: 130, width: 240, fontSize: 12, fill: "#555", text: "• 产品迭代速度慢\n• 市场推广不足\n• 人才流失风险", name: "witems" },
        { type: "rect", left: 100, top: 300, width: 280, height: 180, fill: "#e8f5e9", stroke: "#4caf50", strokeWidth: 2, name: "o" },
        { type: "textbox", left: 200, top: 310, width: 60, fontSize: 18, fill: "#2e7d32", text: "O 机会", fontWeight: "bold", name: "ol" },
        { type: "textbox", left: 120, top: 350, width: 240, fontSize: 12, fill: "#555", text: "• AI 市场快速增长\n• 政策支持力度大\n• 海外市场拓展", name: "oitems" },
        { type: "rect", left: 420, top: 300, width: 280, height: 180, fill: "#fff3e0", stroke: "#ff9800", strokeWidth: 2, name: "t" },
        { type: "textbox", left: 520, top: 310, width: 60, fontSize: 18, fill: "#e65100", text: "T 威胁", fontWeight: "bold", name: "tl" },
        { type: "textbox", left: 440, top: 350, width: 240, fontSize: 12, fill: "#555", text: "• 竞争对手融资金额大\n• 数据合规要求提高\n• 用户获取成本上升", name: "titems" },
      ],
    }),
  },
  {
    id: "tpl-order-flow",
    name: "订单处理流程图",
    description: "电商订单从创建到完成的完整生命周期",
    category: "流程图",
    canvas_json: JSON.stringify({
      version: "5.3.0",
      objects: [
        { type: "circle", left: 330, top: 20, width: 60, height: 60, rx: 30, ry: 30, fill: "#1a237e", stroke: null, name: "start" },
        { type: "textbox", left: 340, top: 38, width: 40, fontSize: 12, fill: "#fff", text: "开始", name: "ls" },
        { type: "rect", left: 300, top: 120, width: 120, height: 45, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n1" },
        { type: "textbox", left: 310, top: 132, width: 100, fontSize: 12, fill: "#333", text: "创建订单", name: "l1" },
        { type: "rect", left: 300, top: 210, width: 120, height: 45, rx: 6, ry: 6, fill: "#e3f2fd", stroke: "#1a237e", name: "n2" },
        { type: "textbox", left: 310, top: 222, width: 100, fontSize: 12, fill: "#333", text: "库存检查", name: "l2" },
        { type: "diamond", left: 300, top: 300, width: 120, height: 70, rx: 8, ry: 8, fill: "#fff3e0", stroke: "#ff9800", name: "decide" },
        { type: "textbox", left: 315, top: 320, width: 90, fontSize: 11, fill: "#333", text: "库存充足？", name: "ld" },
        { type: "rect", left: 100, top: 420, width: 110, height: 45, rx: 6, ry: 6, fill: "#ffebee", stroke: "#f44336", name: "nofail" },
        { type: "textbox", left: 110, top: 432, width: 90, fontSize: 12, fill: "#333", text: "缺货通知", name: "lno" },
        { type: "rect", left: 510, top: 420, width: 110, height: 45, rx: 6, ry: 6, fill: "#e8f5e9", stroke: "#4caf50", name: "nok" },
        { type: "textbox", left: 520, top: 432, width: 90, fontSize: 12, fill: "#333", text: "支付处理", name: "lyes" },
        { type: "circle", left: 330, top: 520, width: 60, height: 60, rx: 30, ry: 30, fill: "#4caf50", stroke: null, name: "end" },
        { type: "textbox", left: 340, top: 538, width: 40, fontSize: 12, fill: "#fff", text: "完成", name: "le" },
      ],
    }),
  },
];

export function seedTemplates() {
  const db = getDb();
  const count = db.query("SELECT COUNT(*) as c FROM templates").get() as { c: number };

  if (count.c === 0) {
    const stmt = db.prepare(
      "INSERT INTO templates (id, name, description, category, canvas_json) VALUES (?, ?, ?, ?, ?)"
    );
    for (const tpl of TEMPLATES) {
      stmt.run(tpl.id, tpl.name, tpl.description, tpl.category, tpl.canvas_json);
    }
    console.log(`已插入 ${TEMPLATES.length} 个预置模板`);
  }
}
