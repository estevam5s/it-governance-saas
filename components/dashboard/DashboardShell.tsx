"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import anime from "animejs";
import {
  PanelLeftClose,
  PanelLeft,
  Shield,
  Bell,
  Search,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Settings,
  LogOut,
  Command,
} from "lucide-react";
import { navSections } from "@/lib/dashboard-nav";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => new Set(navSections.map((s) => s.title)));
  const pathname = usePathname();

  const activeSection = useMemo(() => {
    for (const s of navSections) {
      if (s.items.some((i) => pathname === i.href)) return s.title;
    }
    return null;
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Keyboard shortcut: ⌘B / Ctrl+B toggles sidebar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setCollapsed((c) => !c);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside
        className={`dash-sidebar fixed inset-y-0 left-0 z-40 bg-[#070707] border-r border-white/5 flex flex-col ${
          collapsed ? "w-[72px]" : "w-[280px]"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-white/5 flex-shrink-0">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#FFC000] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(255,192,0,0.25)]">
              <Shield className="text-black" size={19} strokeWidth={2} />
            </div>
            {!collapsed && (
              <div className="sidebar-label leading-none">
                <div className="text-white font-semibold text-[15px] tracking-tight">
                  Gov<span className="text-[#FFC000]">TI</span>
                </div>
                <div className="text-[9px] uppercase tracking-[0.18em] text-[#555] mt-1">Governança de TI</div>
              </div>
            )}
          </Link>
        </div>

        {/* Workspace selector (professional touch) */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-2 sidebar-label">
            <button className="w-full flex items-center justify-between px-3 py-2.5 border border-white/5 bg-white/[0.02] hover:border-[#FFC000]/20 transition-colors group">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 bg-[#FFC000]/10 border border-[#FFC000]/20 flex items-center justify-center text-[10px] text-[#FFC000] font-medium">
                  AC
                </div>
                <div className="text-left">
                  <div className="text-xs text-white font-light leading-none">Acme Corp</div>
                  <div className="text-[9px] text-[#555] mt-0.5">Enterprise</div>
                </div>
              </div>
              <ChevronDown size={13} className="text-[#555] group-hover:text-[#FFC000] transition-colors" />
            </button>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 sidebar-nav">
          {navSections.map((section) => {
            const expanded = expandedSections.has(section.title);
            const hasActive = activeSection === section.title;
            return (
              <div key={section.title} className="mb-4">
                {!collapsed && (
                  <button
                    onClick={() => toggleSection(section.title)}
                    className={`w-full flex items-center justify-between px-3 mb-1.5 text-[9px] uppercase tracking-[0.18em] font-medium transition-colors ${
                      hasActive ? "text-[#FFC000]" : "text-[#444] hover:text-[#7D7D7D]"
                    }`}
                  >
                    <span className="sidebar-label">{section.title}</span>
                    <ChevronRight
                      size={11}
                      className={`transition-transform duration-200 ${expanded ? "rotate-90" : ""}`}
                    />
                  </button>
                )}
                {(collapsed || expanded) && (
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`dash-nav-item flex items-center gap-3 px-3 py-2.5 text-[13px] relative ${
                            active ? "active" : "text-[#7D7D7D]"
                          } ${collapsed ? "justify-center" : ""}`}
                          title={collapsed ? item.label : undefined}
                        >
                          {active && <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FFC000]" />}
                          <item.icon size={17} className={`flex-shrink-0 ${active ? "text-[#FFC000]" : ""}`} strokeWidth={1.6} />
                          {!collapsed && (
                            <>
                              <span className="flex-1 sidebar-label font-light">{item.label}</span>
                              {item.badge && (
                                <span className="text-[9px] px-1.5 py-0.5 bg-[#FFC000]/10 text-[#FFC000] border border-[#FFC000]/20 font-medium">
                                  {item.badge}
                                </span>
                              )}
                            </>
                          )}
                          {collapsed && item.badge && (
                            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#FFC000]" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {collapsed && <div className="h-px bg-white/5 my-3 mx-2" />}
              </div>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="border-t border-white/5 p-3 flex-shrink-0">
          {!collapsed && (
            <div className="space-y-0.5 mb-2 sidebar-label">
              <Link href="/ajuda" className="dash-nav-item flex items-center gap-3 px-3 py-2 text-[13px] text-[#7D7D7D]">
                <HelpCircle size={17} strokeWidth={1.6} />
                <span className="flex-1 font-light">Ajuda & Suporte</span>
              </Link>
              <Link href="/configuracoes" className="dash-nav-item flex items-center gap-3 px-3 py-2 text-[13px] text-[#7D7D7D]">
                <Settings size={17} strokeWidth={1.6} />
                <span className="flex-1 font-light">Configurações</span>
              </Link>
            </div>
          )}
          {collapsed && (
            <div className="space-y-2 mb-2 flex flex-col items-center">
              <Link href="/ajuda" className="dash-nav-item text-[#7D7D7D] p-2" title="Ajuda">
                <HelpCircle size={17} strokeWidth={1.6} />
              </Link>
              <Link href="/configuracoes" className="dash-nav-item text-[#7D7D7D] p-2" title="Configurações">
                <Settings size={17} strokeWidth={1.6} />
              </Link>
            </div>
          )}

          {/* Collapse toggle — explicit button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center gap-2 text-xs text-[#7D7D7D] hover:text-[#FFC000] transition-colors w-full px-3 py-2.5 border border-white/5 hover:border-[#FFC000]/20 group"
          >
            {collapsed ? (
              <PanelLeft size={16} className="mx-auto" strokeWidth={1.6} />
            ) : (
              <>
                <PanelLeftClose size={16} strokeWidth={1.6} />
                <span className="sidebar-label">Recolher menu</span>
                <span className="ml-auto text-[9px] px-1.5 py-0.5 border border-white/10 text-[#444] group-hover:border-[#FFC000]/30 group-hover:text-[#FFC000] transition-colors">
                  ⌘B
                </span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main */}
      <div className={`flex-1 flex flex-col min-w-0 ${collapsed ? "lg:ml-[72px]" : "lg:ml-[280px]"}`}>
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 bg-black/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-[#7D7D7D] hover:text-white"
              aria-label="Abrir menu"
            >
              <PanelLeft size={20} />
            </button>
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 px-3 py-2 border border-white/10 w-80 hover:border-[#FFC000]/20 transition-colors group">
              <Search size={14} className="text-[#555] group-hover:text-[#FFC000] transition-colors" />
              <input
                placeholder="Buscar ativos, documentos, riscos..."
                className="bg-transparent text-xs text-white placeholder:text-[#555] outline-none flex-1"
              />
              <kbd className="text-[9px] text-[#444] border border-white/10 px-1.5 py-0.5 flex items-center gap-0.5">
                <Command size={9} />K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="hidden md:flex items-center gap-2 text-xs text-[#7D7D7D] hover:text-white transition-colors px-3 py-1.5 border border-white/5 hover:border-white/10"
              aria-label="Ajuda"
            >
              <HelpCircle size={13} />
              <span className="hidden lg:inline">Ajuda</span>
            </button>
            <button className="text-[#7D7D7D] hover:text-[#FFC000] transition-colors relative" aria-label="Notificações">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FFC000] rounded-full ring-2 ring-black" />
            </button>
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <div className="w-9 h-9 bg-gradient-to-br from-[#FFC000] to-[#917300] flex items-center justify-center text-black text-xs font-semibold ring-2 ring-transparent group-hover:ring-[#FFC000]/30 transition-all">
                MS
              </div>
              <div className="hidden md:block leading-tight">
                <div className="text-xs text-white font-light">Mariana Silva</div>
                <div className="text-[10px] text-[#555]">CISO · Admin</div>
              </div>
              <ChevronDown size={14} className="text-[#555] hidden md:block group-hover:text-[#FFC000] transition-colors" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 md:p-8 overflow-x-hidden">
          <div key={pathname} className="dash-page-enter">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
