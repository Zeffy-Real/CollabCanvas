"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/boards", label: "我的白板", icon: "📋" },
  { href: "/templates", label: "模板市场", icon: "🛍️" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, var(--brand-600), var(--brand-800))",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        height: 56,
        boxShadow: "var(--shadow-md)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        gap: 4,
      }}
    >
      <Link
        href="/"
        style={{
          color: "white",
          fontWeight: 700,
          fontSize: 18,
          textDecoration: "none",
          marginRight: 24,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 22 }}>🎨</span>
        CollabCanvas
      </Link>

      {NAV_LINKS.map((link) => {
        const isActive = pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 16px",
              borderRadius: "var(--radius)",
              color: isActive ? "var(--teal-400)" : "rgba(255,255,255,0.75)",
              backgroundColor: isActive ? "rgba(255,255,255,0.12)" : "transparent",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              transition: "all var(--transition)",
            }}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
