'use client';

import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react';

export function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-[72px] bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 sticky top-0 z-20 flex items-center justify-between px-4 lg:px-8 transition-all duration-300">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
          <Menu className="h-5 w-5" />
        </button>
        
        <div className="hidden md:flex items-center relative group">
          <Search className="h-4 w-4 absolute left-3.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar checklists, unidades..." 
            className="pl-10 pr-4 py-2.5 w-[320px] bg-white/80 dark:bg-zinc-800/50 border border-slate-200 dark:border-white/5 focus:bg-white dark:focus:bg-zinc-800 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-full text-sm transition-all duration-300 shadow-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme}
          className="p-2.5 text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300 active:scale-95"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        
        <button className="p-2.5 text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300 relative active:scale-95">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white dark:border-zinc-900"></span>
        </button>
      </div>
    </header>
  );
}
