'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { User, Bell, Lock, Globe, Palette } from 'lucide-react';

export default function ConfiguracoesPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
        <p className="text-slate-500 mt-1">Gerencie suas preferências e configurações de conta.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-1">
          <Button variant="ghost" className="w-full justify-start bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" leftIcon={<User className="h-4 w-4" />}>
            Perfil
          </Button>
          <Button variant="ghost" className="w-full justify-start" leftIcon={<Palette className="h-4 w-4" />}>
            Aparência
          </Button>
          <Button variant="ghost" className="w-full justify-start" leftIcon={<Bell className="h-4 w-4" />}>
            Notificações
          </Button>
          <Button variant="ghost" className="w-full justify-start" leftIcon={<Lock className="h-4 w-4" />}>
            Segurança
          </Button>
          <Button variant="ghost" className="w-full justify-start" leftIcon={<Globe className="h-4 w-4" />}>
            Idioma e Região
          </Button>
        </div>

        <div className="md:col-span-3 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Informações do Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-2xl">
                  {user?.nome.substring(0, 2).toUpperCase()}
                </div>
                <Button variant="outline" size="sm">Alterar Avatar</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Nome Completo" defaultValue={user?.nome} />
                <Input label="E-mail" type="email" defaultValue={user?.email} />
                <Input label="Cargo/Role" defaultValue={user?.role} disabled />
                <Input label="Telefone" placeholder="(00) 00000-0000" />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <Button variant="primary">Salvar Alterações</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Aparência</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white">Tema Escuro</h4>
                  <p className="text-sm text-slate-500">Alternar entre tema claro e escuro</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={theme === 'dark'} onChange={toggleTheme} />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
