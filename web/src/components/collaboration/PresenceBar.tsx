"use client";

const MOCK_USERS = [
  { name: "张明", color: "#f44336" },
  { name: "李华", color: "#4caf50" },
  { name: "王芳", color: "#ff9800" },
];

export default function PresenceBar({ lastSaved }: { lastSaved: string | null }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "6px 16px",
        background: "var(--gray-50)",
        borderTop: "1px solid var(--gray-200)",
        fontSize: 12,
        color: "var(--gray-600)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Mock online users */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {MOCK_USERS.map((user, i) => (
            <div
              key={user.name}
              title={user.name}
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: user.color,
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 12,
                border: "2px solid white",
                marginLeft: i > 0 ? -8 : 0,
              }}
            >
              {user.name[0]}
            </div>
          ))}
          <span style={{ marginLeft: 4 }}>3 人在线</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>🔗 已共享</span>
        {lastSaved && <span>最后保存: {lastSaved}</span>}
      </div>
    </div>
  );
}
