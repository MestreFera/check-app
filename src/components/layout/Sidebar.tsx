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
    <aside className="hidden lg:flex flex-col w-[280px] h-screen fixed top-0 left-0 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl text-slate-600 dark:text-zinc-400 border-r border-slate-200/50 dark:border-white/5 z-30 transition-all duration-300">
      <div className="h-[72px] flex items-center px-6 border-b border-slate-200/50 dark:border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2 group transition-opacity">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
            <CheckSquare className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <span className="text-xl font-bold font-heading tracking-tight text-slate-900 dark:text-white">CheckOps</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
        <div className="text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-4 px-3">
          Menu Principal
        </div>
        <nav className="space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative",
                  isActive 
                    ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium shadow-sm" 
                    : "hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 flex-shrink-0 transition-colors",
                  isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-zinc-300"
                )} />
                {item.name}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r-full shadow-glow" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-4 px-3">
          Sistema
        </div>
        <nav className="space-y-1.5">
          <Link
            href="/configuracoes"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative",
              pathname.startsWith('/configuracoes')
                ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium shadow-sm" 
                : "hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Settings className="h-5 w-5 flex-shrink-0 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-zinc-300" />
            Configurações
            {pathname.startsWith('/configuracoes') && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r-full shadow-glow" />
            )}
          </Link>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200/50 dark:border-white/5">
        <div className="flex items-center gap-3 px-3 py-2 mb-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
            {user?.nome.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user?.nome}</p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 truncate capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 dark:text-zinc-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-all duration-300"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium">Sair da conta</span>
        </button>
      </div>
    </aside>
  );
}
