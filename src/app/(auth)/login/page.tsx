'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CheckSquare, Mail, Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('admin@checkops.com.br');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700 animate-slide-up">
        
        {/* Left Side - Brand/Image */}
        <div className="hidden md:flex flex-col justify-between bg-blue-600 p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <CheckSquare className="h-8 w-8 text-blue-200" />
              <span className="text-2xl font-bold font-heading tracking-tight">CheckOps</span>
            </div>
            
            <h1 className="text-4xl font-bold font-heading leading-tight mb-4">
              Sua operação <br/>
              sob controle.
            </h1>
            <p className="text-blue-100 text-lg">
              Checklists padronizados, histórico completo e relatórios inteligentes para sua empresa.
            </p>
          </div>
          
          <div className="relative z-10">
            <div className="flex -space-x-2 mb-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 bg-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs">
                  {['AD', 'JI', 'MG', 'CM'][i-1]}
                </div>
              ))}
            </div>
            <p className="text-sm text-blue-200">
              Junte-se a centenas de empresas que otimizaram suas inspeções.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 mb-8 justify-center">
            <CheckSquare className="h-8 w-8 text-blue-600 dark:text-blue-500" />
            <span className="text-2xl font-bold font-heading text-slate-900 dark:text-white tracking-tight">CheckOps</span>
          </div>

          <div className="mb-8 text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Bem-vindo de volta</h2>
            <p className="text-slate-500 dark:text-slate-400">Insira suas credenciais para acessar o painel</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-3 text-red-700 dark:bg-red-900/20 dark:border-red-800/30 dark:text-red-400 animate-fade-in">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="E-mail profissional"
              type="email"
              placeholder="exemplo@empresa.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-5 w-5" />}
              required
            />
            
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Senha
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 font-medium">
                  Esqueceu a senha?
                </a>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-5 w-5" />}
                required
              />
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded dark:border-slate-600 dark:bg-slate-700"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 dark:text-slate-400">
                Lembrar de mim por 30 dias
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              isLoading={isLoading}
            >
              Entrar na plataforma
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Contas de demonstração: <br/>
              <span className="font-medium">admin@checkops.com.br</span> (Admin) <br/>
              <span className="font-medium">joao@hotelparaiso.com.br</span> (Operador)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
