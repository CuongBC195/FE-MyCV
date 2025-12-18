"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import {
  LayoutDashboard,
  FileText,
  LayoutTemplate,
  User,
  Settings,
  Shield,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "CV của tôi",
    href: "/dashboard/resumes",
    icon: FileText,
  },
  {
    label: "Mẫu CV",
    href: "/templates",
    icon: LayoutTemplate,
  },
  {
    label: "Hồ sơ",
    href: "/profile",
    icon: User,
  },
  {
    label: "Cài đặt",
    href: "/settings",
    icon: Settings,
  },
];

const adminItems = [
  {
    label: "Quản trị",
    href: "/admin",
    icon: Shield,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false);

  const isAdmin = user?.role === "Admin";
  const allItems = isAdmin ? [...menuItems, ...adminItems] : menuItems;

  return (
    <aside
      className={cn(
        "sticky top-16 h-[calc(100vh-4rem)] bg-white border-r border-border transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Menu Items */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {allItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-text-sub hover:text-text-main hover:bg-section-bg",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={cn("w-5 h-5 flex-shrink-0", isActive && "text-accent")}
              />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Help Section */}
      <div className="p-3 border-t border-border">
        <Link
          href="/help"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-sub hover:text-text-main hover:bg-section-bg transition-all",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Trợ giúp" : undefined}
        >
          <HelpCircle className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Trợ giúp</span>}
        </Link>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-white border border-border flex items-center justify-center hover:bg-section-bg transition-colors shadow-sm"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
}

