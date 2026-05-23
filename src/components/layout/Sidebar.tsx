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
    <aside className="hidden lg:flex flex-col w-[260px] h-screen fixed top-0 left-0 bg-slate-900 text-slate-300 border-r border-slate-800 z-30">
      <div className="h-[64px] flex items-center px-6 border-b border-slate-800">
        <Link href="/dashboard" className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity">
          <CheckSquare className="h-6 w-6 text-blue-500" />
          <span className="text-xl font-bold font-heading tracking-tight">CheckOps</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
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
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative",
                  isActive 
                    ? "bg-blue-600/10 text-blue-500 font-medium" 
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 flex-shrink-0 transition-colors",
                  isActive ? "text-blue-500" : "text-slate-400 group-hover:text-slate-300"
                )} />
                {item.name}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
          Sistema
        </div>
        <nav className="space-y-1">
          <Link
            href="/configuracoes"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative",
              pathname.startsWith('/configuracoes')
                ? "bg-blue-600/10 text-blue-500 font-medium" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <Settings className="h-5 w-5 flex-shrink-0 text-slate-400 group-hover:text-slate-300" />
            Configurações
          </Link>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            {user?.nome.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.nome}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium">Sair da conta</span>
        </button>
      </div>
    </aside>
  );
}
