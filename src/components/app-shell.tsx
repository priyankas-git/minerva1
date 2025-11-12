import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Book, Bookmark, Bot, Clapperboard, Trophy, User } from 'lucide-react';
import { Button } from './ui/button';
import { UserDataProvider } from '@/contexts/user-data-provider';

const navItems = [
  { href: '/dashboard', icon: Book, label: 'Recommendations' },
  { href: '/toread', icon: Bookmark, label: 'To-Read List' },
  { href: '/favorites', icon: Trophy, label: 'Favorites' },
  { href: '/adaptations', icon: Clapperboard, label: 'Adaptations' },
  { href: '/challenges', icon: Trophy, label: 'Challenges' },
  { href: '/chatbot', icon: Bot, label: 'Chat with a Character' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <UserDataProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-2">
              <Logo className="w-8 h-8 text-primary" />
              <span className="font-headline text-lg font-semibold">Minerva Reads</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild variant="ghost">
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild variant="ghost">
                  <Link href="/">
                    <User />
                    <span>Profile</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <div className="p-4 md:p-6">
                <header className="flex items-center justify-between md:hidden mb-4">
                    <div className="flex items-center gap-2">
                         <Logo className="w-8 h-8 text-primary" />
                         <span className="font-headline text-lg font-semibold">Minerva Reads</span>
                    </div>
                    <SidebarTrigger asChild>
                        <Button variant="ghost" size="icon" />
                    </SidebarTrigger>
                </header>
                {children}
            </div>
        </SidebarInset>
      </SidebarProvider>
    </UserDataProvider>
  );
}
