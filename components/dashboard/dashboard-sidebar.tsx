"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { Box, House, Layers, MessageSquare, Settings } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

const upcomingItems = [
  { label: "Knowledge Base", icon: Layers, href: "/knowledge-base" },
  { label: "AI Chat", icon: MessageSquare, href: "/chat" },
  { label: "Settings", icon: Settings, href: "/settings" },
]

function DashboardSidebar() {
  const { setOpenMobile } = useSidebar()
  const pathname = usePathname()

  return (
    <Sidebar className="[--sidebar-primary:var(--color-blue-600)] [--sidebar-accent-foreground:var(--sidebar-primary)] [--sidebar-accent:color-mix(in_oklch,var(--sidebar-primary)_8%,var(--background))]">
      <SidebarHeader className="h-20 justify-center border-b border-sidebar-border px-6">
        <Link
          href="/dashboard"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-3 font-semibold tracking-tight"
        >
          <Box aria-hidden="true" className="size-9 shrink-0 text-sidebar-primary" />
          <span>AI Knowledge Base</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="px-5 py-5">
          <SidebarGroupContent>
            <nav aria-label="Dashboard navigation">
              <SidebarMenu className="gap-1">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="lg"
                    isActive={pathname === "/dashboard"}
                    aria-current={pathname === "/dashboard" ? "page" : undefined}
                    className="gap-4 rounded-xl px-4"
                    render={<Link href="/dashboard" />}
                    onClick={() => setOpenMobile(false)}
                  >
                    <House aria-hidden="true" />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                {upcomingItems.map(({ label, icon: Icon, href }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      size="lg"
                      disabled={!href}
                      isActive={pathname === href}
                      aria-current={pathname === href ? "page" : undefined}
                      render={href ? <Link href={href} /> : undefined}
                      onClick={() => setOpenMobile(false)}
                      title={href ? label : `${label} — coming soon`}
                      className="gap-4 rounded-xl px-4"
                    >
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

export function DashboardSidebarLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b bg-background px-4 py-3 md:hidden">
          <SidebarTrigger />
          <span className="text-sm font-medium">AI Knowledge Base</span>
        </div>
        {children}
      </div>
    </SidebarProvider>
  )
}
