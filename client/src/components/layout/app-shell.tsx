import { Outlet } from "react-router-dom";
import { useState } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileSidebarSheet } from "@/components/layout/mobile-sidebar-sheet";
import { TopNavbar } from "@/components/layout/top-navbar";

export function AppShell() {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-transparent lg:grid lg:grid-cols-[auto_1fr]">
      <AppSidebar collapsed={isSidebarCollapsed} onToggle={() => setSidebarCollapsed((current) => !current)} />
      <MobileSidebarSheet open={isMobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />

      <div className="min-h-0 min-w-0 flex flex-col">
        <TopNavbar onMenuClick={() => setMobileSidebarOpen(true)} />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 md:py-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
