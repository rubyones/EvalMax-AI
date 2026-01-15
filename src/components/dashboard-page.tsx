import type { NavItem, UserProfile } from '@/lib/types';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { PenSquare } from 'lucide-react';
import { UserNav } from './user-nav';
import { Button } from './ui/button';

export function DashboardPage({
  user,
  navItems,
  children,
  title,
}: {
  user: UserProfile;
  navItems: NavItem[];
  children: React.ReactNode;
  title: string;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
                <PenSquare className="size-5 text-primary-foreground" />
              </div>
              <span className="font-headline text-lg font-bold">EvalMax</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter />
        </Sidebar>
        <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="sm:hidden" />
            
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <PenSquare className="size-5" />
              </div>
              <span className="font-headline text-lg font-bold hidden md:inline-block">EvalMax</span>
            </div>

            <nav className="hidden items-center gap-4 text-sm font-medium md:flex md:flex-1 md:justify-center">
              {navItems.map((item) => (
                 <Button key={item.label} variant="ghost" asChild className="text-muted-foreground transition-colors hover:text-foreground">
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span className="ml-2">{item.label}</span>
                    </Link>
                 </Button>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <UserNav user={user} />
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-6">
            <div className="border-b pb-4 mb-4">
              <h1 className="font-headline text-2xl font-semibold">{title}</h1>
            </div>
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
