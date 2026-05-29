'use client';

import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react';

export function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-[64px] bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 sticky top-0 z-20 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors">
          <Menu className="h-5 w-5" />
        </button>
        
        <div className="hidden md:flex items-center relative group">
          <Search className="h-4 w-4 absolute left-3 text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar checklists, unidades..." 
            className="pl-9 pr-4 py-2 w-[320px] bg-slate-100 dark:bg-zinc-800 border border-transparent focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md text-sm transition-all shadow-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        
        <button className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 border-2 border-white dark:border-zinc-900"></span>
        </button>
      </div>
    </header>
  );
}
