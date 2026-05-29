'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Building2, 
  MapPin, 
  Users, 
  History, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';

const MENU_ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Checklists', href: '/checklists', icon: CheckSquare },
  { name: 'Histórico', href: '/historico', icon: History },
  { name: 'Empresas', href: '/empresas', icon: Building2 },
  { name: 'Unidades', href: '/unidades', icon: MapPin },
  { name: 'Equipes', href: '/equipes', icon: Users },
  { name: 'Relatórios', href: '/relatorios', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="hidden lg:flex flex-col w-[260px] h-screen fixed top-0 left-0 bg-white dark:bg-zinc-950 text-slate-600 dark:text-slate-400 border-r border-slate-200 dark:border-zinc-800 z-30 transition-all duration-300">
      <div className="h-[64px] flex items-center px-6 border-b border-slate-200 dark:border-zinc-800">
        <Link href="/dashboard" className="flex items-center gap-2 group transition-opacity">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-md bg-blue-600 transition-colors">
            <CheckSquare className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">CheckOps</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
        <div className="text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-4 px-3">
          Menu Principal
        </div>
        <nav className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors group relative",
                  isActive 
                    ? "bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-white font-medium" 
                    : "hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 flex-shrink-0 transition-colors",
                  isActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                )} />
                {item.name}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-4 px-3">
          Sistema
        </div>
        <nav className="space-y-1">
          <Link
            href="/configuracoes"
            className={cn(
              "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors group relative",
              pathname.startsWith('/configuracoes')
                ? "bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-white font-medium" 
                : "hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Settings className={cn(
              "h-4 w-4 flex-shrink-0 transition-colors",
              pathname.startsWith('/configuracoes') ? "text-blue-600 dark:text-blue-500" : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
            )} />
            Configurações
            {pathname.startsWith('/configuracoes') && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full" />
            )}
          </Link>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2 rounded-md hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors">
          <div className="h-8 w-8 rounded-full bg-slate-900 dark:bg-slate-100 flex items-center justify-center text-white dark:text-slate-900 font-bold text-xs">
            {user?.nome.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user?.nome}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          <span className="font-medium">Sair da conta</span>
        </button>
      </div>
    </aside>
  );
}
