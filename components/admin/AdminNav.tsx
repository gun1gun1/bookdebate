"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin/sessions", label: "회차" },
  { href: "/admin/books", label: "책" },
  { href: "/admin/members", label: "회원" },
  { href: "/admin/templates", label: "템플릿" },
];

// 관리자 화면 탭. 현재 위치만 표시하는 화면 요소이고 권한 검사는
// app/admin/layout.tsx 의 requireAdmin() 과 각 Server Action 이 한다.
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-1" aria-label="관리자 메뉴">
      {TABS.map((tab) => {
        const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-md px-3.5 py-1.5 text-sm ${
              active ? "bg-forest-700 text-white" : "text-gray-700 hover:bg-forest-50"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
