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
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-md shadow-lg border border-slate-200 dark:border-zinc-800">
          <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">
            {payload[0].value} <span className="text-sm font-normal text-slate-500">checklists</span>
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
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Visão Geral da Operação
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Acompanhe o desempenho das suas unidades em tempo real.
          </p>
        </div>
        <div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
            <CheckSquare className="h-4 w-4" />
            <span>Novo Checklist</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Checklists Hoje</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{dashboardStats.checklistsHoje}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-blue-600 dark:text-blue-500" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 dark:text-emerald-500 font-medium flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12%
              </span>
              <span className="text-slate-500 ml-2">vs. ontem</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Taxa de Conclusão</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{dashboardStats.taxaConclusao}%</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 dark:text-emerald-500 font-medium flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                +2.5%
              </span>
              <span className="text-slate-500 ml-2">vs. sem. passada</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Problemas (7 dias)</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{dashboardStats.problemasEncontrados}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-rose-600 dark:text-rose-500" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 dark:text-emerald-500 font-medium flex items-center">
                <TrendingUp className="h-4 w-4 mr-1 transform rotate-180" />
                -1
              </span>
              <span className="text-slate-500 ml-2">vs. sem. passada</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Unidades Ativas</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{dashboardStats.unidadesAtivas}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center">
                <Building className="h-6 w-6 text-slate-600 dark:text-slate-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-slate-500">Total cadastrado no sistema</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gráfico principal */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Evolução de Checklists</CardTitle>
              <p className="text-sm text-slate-500 mt-1">Conclusões mensais nos últimos 5 meses</p>
            </div>
            <select className="text-sm border border-slate-200 dark:border-zinc-800 rounded-md px-3 py-1.5 bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer">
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
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-zinc-800" opacity={0.5} />
                  <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2563eb', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Area type="monotone" dataKey="concluidos" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorConcluidos)" activeDot={{ r: 6, strokeWidth: 0, fill: '#2563eb' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Status */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle>Status Geral</CardTitle>
            <p className="text-sm text-slate-500 mt-1">Distribuição das atividades</p>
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
                    paddingAngle={4}
                    dataKey="valor"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {dashboardStats.statusDistribuicao.map((entry, index) => {
                      const color = entry.nome === 'Concluído' ? '#10b981' : entry.nome === 'Em Andamento' ? '#f59e0b' : '#3b82f6';
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '6px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                    itemStyle={{ fontWeight: 600, color: '#0f172a' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">100%</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total</span>
              </div>
            </div>
            <div className="w-full mt-6 space-y-2 px-2">
              {dashboardStats.statusDistribuicao.map((item) => {
                const color = item.nome === 'Concluído' ? '#10b981' : item.nome === 'Em Andamento' ? '#f59e0b' : '#3b82f6';
                return (
                  <div key={item.nome} className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.nome}</span>
                    </div>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{item.valor}%</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Atividades Recentes */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-800">
          <div>
            <CardTitle>Execuções Recentes</CardTitle>
            <p className="text-sm text-slate-500 mt-1">Últimas atividades registradas no sistema</p>
          </div>
          <Link href="/historico" className="text-sm text-blue-600 dark:text-blue-500 font-medium flex items-center hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-md transition-colors">
            Ver histórico completo <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-zinc-900/50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100 dark:border-zinc-800">
                  <th className="px-6 py-3 font-medium">Checklist</th>
                  <th className="px-6 py-3 font-medium">Local</th>
                  <th className="px-6 py-3 font-medium">Responsável</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {recentExecucoes.map((exec) => (
                  <tr key={exec.id} className="hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-slate-100">{exec.templateTitulo}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{exec.empresaNome}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Building className="h-4 w-4 text-slate-400" />
                        {exec.unidadeNome}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-xs font-bold">
                          {exec.executadoPorNome.substring(0, 2).toUpperCase()}
                        </div>
                        <span className="text-sm">{exec.executadoPorNome}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{ 
                          backgroundColor: exec.status === 'concluido' ? 'rgba(16, 185, 129, 0.1)' : exec.status === 'em_andamento' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                          color: exec.status === 'concluido' ? '#059669' : exec.status === 'em_andamento' ? '#d97706' : '#2563eb'
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ backgroundColor: 'currentColor' }}></span>
                        {exec.status === 'concluido' ? 'Concluído' : 
                         exec.status === 'em_andamento' ? 'Em Andamento' : 'Pendente'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end text-slate-500 text-sm">
                        <Clock className="h-4 w-4 mr-1.5" />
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
