"use client";

import { useState } from "react";
import NavItem from "./NavItem";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  CreditCard,
  Truck,
  Star,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Settings,
  LogOut,
  BarChart3,
  Shield,
  TypeOutline,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
    count: null,
  },
  { label: "Users", href: "/admin/users", icon: Users, count: 42 },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: TypeOutline,
    count: 156,
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
    count: 156,
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
    count: 24,
  },
  {
    label: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
    count: null,
  },
  {
    label: "Delivery",
    href: "/admin/delivery",
    icon: Truck,
    count: 8,
  },
  {
    label: "Reviews",
    href: "/admin/reviews",
    icon: Star,
    count: 127,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
    count: null,
  },
];

// Bottom navigation items
const bottomNavItems = [
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    count: null,
  },
  {
    label: "Security",
    href: "/admin/security",
    icon: Shield,
    count: null,
  },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
      >
        <Menu size={22} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky z-50 top-0 left-0 h-screen bg-linear-to-b from-gray-900 to-gray-950 border-r border-gray-800 shadow-2xl transition-all duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${collapsed ? "w-20" : "w-64"}`}
      >
        {/* Logo & Header */}
        <div className="p-6 border-b border-gray-800">
          <div
            className={`flex items-center ${
              collapsed ? "justify-center" : "justify-between"
            }`}
          >
            {!collapsed ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">O</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Olym Admin
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Control Panel
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCollapsed(!collapsed)}
                  className="hidden lg:flex p-2 rounded-lg bg-gray-800/50 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
              </>
            ) : (
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="hidden lg:flex p-2 rounded-lg bg-gray-800/50 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            )}
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-220px)]">
          {navItems.map((item) => (
            <div key={item.href}>
              <a
                href={item.href}
                className={`
          flex items-center gap-3 px-3 py-2.5 rounded-xl
          transition-all duration-200 group relative
          ${collapsed ? "justify-center" : ""}
          hover:bg-linear-to-r hover:from-blue-600/20 hover:to-purple-600/20
          text-gray-300 hover:text-white
        `}
              >
                <div
                  className={`
          p-1.5 rounded-lg transition-colors duration-200
          group-hover:bg-linear-to-r group-hover:from-blue-500/20 group-hover:to-purple-500/20
        `}
                >
                  <item.icon
                    size={20}
                    className="group-hover:text-blue-400 transition-colors"
                  />
                </div>

                {!collapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium">
                      {item.label}
                    </span>
                    {item.count !== null && (
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-linear-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/20">
                        {item.count > 99 ? "99+" : item.count}
                      </span>
                    )}
                  </>
                )}

                {collapsed && item.count !== null && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full bg-linear-to-r from-blue-500 to-purple-600 text-white">
                    {item.count > 9 ? "9+" : item.count}
                  </span>
                )}
              </a>
            </div>
          ))}
        </nav>

        {/* Footer & User Profile */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-gray-900/50 backdrop-blur-sm">
          <div
            className={`flex items-center gap-3 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            {!collapsed ? (
              <>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
                    A
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    Admin User
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    admin@olym.com
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                    <Settings size={18} />
                  </button>
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                    title="Sign out"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <button className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                  <Settings size={20} />
                </button>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
