'use client';

import React from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { CheckSquare, AlertTriangle, Building, Clock, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatTimeAgo, getStatusColor, getStatusBg } from '@/lib/utils';
import Link from 'next/link';

export default function DashboardPage() {
  const { dashboardStats, execucoes } = useData();
  const recentExecucoes = execucoes.slice(0, 5);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 !rounded-xl !shadow-lg border-white/20">
          <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
          <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            {payload[0].value} <span className="text-sm font-normal text-slate-400">checklists</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-3 animate-fade-in shadow-sm border border-indigo-100 dark:border-indigo-500/20">
            <Sparkles className="h-4 w-4" />
            <span>Visão Geral da Operação</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gradient animate-slide-up" style={{ animationDelay: '100ms' }}>
            Bem-vindo ao CheckOps
          </h1>
          <p className="text-slate-500 dark:text-zinc-400 mt-2 text-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
            Acompanhe o desempenho das suas unidades em tempo real.
          </p>
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <button className="flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-400 text-white dark:text-slate-900 px-5 py-2.5 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-indigo-500/25 active:scale-95">
            <CheckSquare className="h-5 w-5" />
            <span>Novo Checklist</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none animate-slide-up" style={{ animationDelay: '400ms' }}>
          <CardContent className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">Checklists Hoje</p>
                <h3 className="text-4xl font-bold mt-2 font-heading tracking-tight text-slate-900 dark:text-white">{dashboardStats.checklistsHoje}</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:-translate-y-1 transition-transform duration-300">
                <CheckSquare className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm relative z-10">
              <div className="flex items-center text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md font-medium">
                <TrendingUp className="h-3.5 w-3.5 mr-1" />
                +12%
              </div>
              <span className="text-slate-400 ml-2">vs. ontem</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none animate-slide-up" style={{ animationDelay: '500ms' }}>
          <CardContent className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">Taxa de Conclusão</p>
                <h3 className="text-4xl font-bold mt-2 font-heading tracking-tight text-slate-900 dark:text-white">{dashboardStats.taxaConclusao}%</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:-translate-y-1 transition-transform duration-300">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm relative z-10">
              <div className="flex items-center text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md font-medium">
                <TrendingUp className="h-3.5 w-3.5 mr-1" />
                +2.5%
              </div>
              <span className="text-slate-400 ml-2">vs. sem. passada</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none animate-slide-up" style={{ animationDelay: '600ms' }}>
          <CardContent className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">Problemas (7 dias)</p>
                <h3 className="text-4xl font-bold mt-2 font-heading tracking-tight text-slate-900 dark:text-white">{dashboardStats.problemasEncontrados}</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-rose-400 to-red-500 flex items-center justify-center shadow-lg shadow-rose-500/30 group-hover:-translate-y-1 transition-transform duration-300">
                <AlertTriangle className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm relative z-10">
              <div className="flex items-center text-rose-500 bg-rose-50 dark:bg-rose-500/10 px-2 py-1 rounded-md font-medium">
                <TrendingUp className="h-3.5 w-3.5 mr-1 transform rotate-180" />
                -1
              </div>
              <span className="text-slate-400 ml-2">vs. sem. passada</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none animate-slide-up" style={{ animationDelay: '700ms' }}>
          <CardContent className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">Unidades Ativas</p>
                <h3 className="text-4xl font-bold mt-2 font-heading tracking-tight text-slate-900 dark:text-white">{dashboardStats.unidadesAtivas}</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:-translate-y-1 transition-transform duration-300">
                <Building className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm relative z-10">
              <div className="flex items-center text-slate-500 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-md font-medium">
                Total cadastrado
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gráfico principal */}
        <Card className="lg:col-span-2 border-none animate-slide-up flex flex-col" style={{ animationDelay: '800ms' }}>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b-0">
            <div>
              <CardTitle className="text-xl font-heading">Evolução de Checklists</CardTitle>
              <p className="text-sm text-slate-500 mt-1">Conclusões mensais nos últimos 5 meses</p>
            </div>
            <select className="text-sm border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1.5 bg-white dark:bg-zinc-800 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500/20 outline-none cursor-pointer">
              <option>Últimos 5 meses</option>
              <option>Este ano</option>
            </select>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px]">
            <div className="h-full w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboardStats.evolucaoMensal} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorConcluidos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-zinc-800" opacity={0.5} />
                  <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#6366f1', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Area type="monotone" dataKey="concluidos" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorConcluidos)" activeDot={{ r: 6, strokeWidth: 0, fill: '#6366f1' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Status */}
        <Card className="border-none animate-slide-up flex flex-col" style={{ animationDelay: '900ms' }}>
          <CardHeader className="pb-2 border-b-0">
            <CardTitle className="text-xl font-heading">Status Geral</CardTitle>
            <p className="text-sm text-slate-500 mt-1">Distribuição atual das atividades</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center flex-1">
            <div className="h-[220px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardStats.statusDistribuicao}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="valor"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {dashboardStats.statusDistribuicao.map((entry, index) => {
                      // Adjusting colors to match the premium palette
                      const color = entry.nome === 'Concluído' ? '#10b981' : entry.nome === 'Em Andamento' ? '#f59e0b' : '#6366f1';
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 600 }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold font-heading text-slate-900 dark:text-white">100%</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total</span>
              </div>
            </div>
            <div className="w-full mt-6 space-y-3 px-2">
              {dashboardStats.statusDistribuicao.map((item) => {
                const color = item.nome === 'Concluído' ? '#10b981' : item.nome === 'Em Andamento' ? '#f59e0b' : '#6366f1';
                return (
                  <div key={item.nome} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.nome}</span>
                    </div>
                    <span className="text-sm font-bold bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">{item.valor}%</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Atividades Recentes */}
      <Card className="border-none animate-slide-up" style={{ animationDelay: '1000ms' }}>
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-white/5 py-5">
          <div>
            <CardTitle className="text-xl font-heading">Execuções Recentes</CardTitle>
            <p className="text-sm text-slate-500 mt-1">Últimas atividades registradas no sistema</p>
          </div>
          <Link href="/historico" className="text-sm text-indigo-600 dark:text-indigo-400 font-medium flex items-center hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 px-3 py-1.5 rounded-lg transition-colors">
            Ver histórico completo <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-zinc-800/30 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100 dark:border-white/5">
                  <th className="px-6 py-4 font-semibold">Checklist</th>
                  <th className="px-6 py-4 font-semibold">Local</th>
                  <th className="px-6 py-4 font-semibold">Responsável</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {recentExecucoes.map((exec) => (
                  <tr key={exec.id} className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{exec.templateTitulo}</div>
                      <div className="text-xs text-slate-500 mt-1">{exec.empresaNome}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Building className="h-4 w-4 text-slate-400" />
                        {exec.unidadeNome}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-zinc-700 dark:to-zinc-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-xs font-bold shadow-sm border border-slate-200 dark:border-white/10">
                          {exec.executadoPorNome.substring(0, 2).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium">{exec.executadoPorNome}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold glass-badge"
                        style={{ 
                          backgroundColor: exec.status === 'concluido' ? 'rgba(16, 185, 129, 0.15)' : exec.status === 'em_andamento' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                          color: exec.status === 'concluido' ? '#059669' : exec.status === 'em_andamento' ? '#d97706' : '#4f46e5',
                          borderColor: exec.status === 'concluido' ? 'rgba(16, 185, 129, 0.3)' : exec.status === 'em_andamento' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(99, 102, 241, 0.3)'
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ backgroundColor: 'currentColor' }}></span>
                        {exec.status === 'concluido' ? 'Concluído' : 
                         exec.status === 'em_andamento' ? 'Em Andamento' : 'Pendente'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end text-slate-500 text-sm">
                        <Clock className="h-4 w-4 mr-1.5 opacity-70" />
                        {formatTimeAgo(exec.iniciadoEm)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
