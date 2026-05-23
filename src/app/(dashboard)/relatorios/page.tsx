'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useData } from '@/contexts/DataContext';
import { Download, Calendar, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function RelatoriosPage() {
  const { dashboardStats, empresas } = useData();

  const mockDesempenhoEmpresas = empresas.map((emp, i) => ({
    nome: emp.nome.split(' ')[0],
    concluidos: 40 + (i * 15),
    pendentes: 5 + (i * 2),
    problemas: 2 + i
  }));

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-slate-500 mt-1">Análise de dados e métricas de desempenho.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
            Filtros
          </Button>
          <Button variant="outline" leftIcon={<Calendar className="h-4 w-4" />}>
            Últimos 30 dias
          </Button>
          <Button variant="primary" leftIcon={<Download className="h-4 w-4" />}>
            Exportar PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Desempenho por Empresa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockDesempenhoEmpresas} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="nome" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(241, 245, 249, 0.5)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  <Bar dataKey="concluidos" name="Concluídos" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="pendentes" name="Pendentes" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="problemas" name="Problemas" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Tendência de Problemas Encontrados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboardStats.evolucaoMensal} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Line type="monotone" dataKey="problemas" name="Ocorrências" stroke="#ef4444" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Tempo Médio de Execução</h3>
            <div className="text-4xl font-bold mt-4 text-blue-600 dark:text-blue-400">14m 30s</div>
            <p className="text-sm text-green-500 mt-2 font-medium">-2m vs. mês passado</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Itens Verificados</h3>
            <div className="text-4xl font-bold mt-4 text-slate-900 dark:text-white">12.450</div>
            <p className="text-sm text-green-500 mt-2 font-medium">+15% vs. mês passado</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Eficiência da Equipe</h3>
            <div className="text-4xl font-bold mt-4 text-green-500">92%</div>
            <p className="text-sm text-slate-500 mt-2 font-medium">Checklists entregues no prazo</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
