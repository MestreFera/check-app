'use client';

import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent } from '@/components/ui/Card';
import { Search, Filter, Calendar, MapPin, Building, ChevronDown, Clock, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDate, formatDateTime, getStatusColor, getStatusBg } from '@/lib/utils';
import { ChecklistExecucao } from '@/lib/types';

export default function HistoricoPage() {
  const { execucoes, empresas } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [empresaFilter, setEmpresaFilter] = useState('');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const filteredExecucoes = execucoes.filter(exec => {
    const matchesSearch = 
      exec.templateTitulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
      exec.executadoPorNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exec.unidadeNome.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === '' || exec.status === statusFilter;
    const matchesEmpresa = empresaFilter === '' || exec.empresaId === empresaFilter;
    
    return matchesSearch && matchesStatus && matchesEmpresa;
  });

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Histórico</h1>
          <p className="text-slate-500 mt-1">Consulte todas as inspeções realizadas.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
            Exportar CSV
          </Button>
          <Button variant="outline" leftIcon={<Calendar className="h-4 w-4" />}>
            Período
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm bg-white dark:bg-slate-800">
        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por checklist, local ou responsável..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <select
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todos os Status</option>
              <option value="concluido">Concluído</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="pendente">Pendente</option>
            </select>
          </div>
          
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <select
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none cursor-pointer"
              value={empresaFilter}
              onChange={(e) => setEmpresaFilter(e.target.value)}
            >
              <option value="">Todas as Empresas</option>
              {empresas.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.nome}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 font-medium w-10"></th>
                <th className="px-6 py-4 font-medium">Checklist</th>
                <th className="px-6 py-4 font-medium">Local / Empresa</th>
                <th className="px-6 py-4 font-medium">Responsável</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-800">
              {filteredExecucoes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              ) : (
                filteredExecucoes.map((exec) => (
                  <React.Fragment key={exec.id}>
                    <tr 
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer ${expandedRow === exec.id ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
                      onClick={() => toggleRow(exec.id)}
                    >
                      <td className="px-6 py-4 text-slate-400">
                        <ChevronDown className={`h-5 w-5 transition-transform ${expandedRow === exec.id ? 'rotate-180 text-blue-500' : ''}`} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">{exec.templateTitulo}</div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center">
                          <span className="font-medium">{exec.progresso}%</span> concluído
                          <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full ml-2 overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: `${exec.progresso}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                          <MapPin className="h-3 w-3 mr-1 text-slate-400" /> {exec.unidadeNome}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{exec.empresaNome}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                            {exec.executadoPorNome.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-sm">{exec.executadoPorNome}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span 
                          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: getStatusBg(exec.status),
                            color: getStatusColor(exec.status)
                          }}
                        >
                          {exec.status === 'concluido' ? 'Concluído' : 
                           exec.status === 'em_andamento' ? 'Em Andamento' : 'Pendente'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="text-sm text-slate-900 dark:text-slate-100">
                          {formatDate(exec.iniciadoEm)}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center justify-end">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatDateTime(exec.iniciadoEm).split(' ')[1]}
                        </div>
                      </td>
                    </tr>
                    
                    {/* Expanded Content */}
                    {expandedRow === exec.id && (
                      <tr className="bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-700">
                        <td colSpan={6} className="px-6 py-6">
                          <div className="max-w-4xl animate-slide-up">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                              Detalhes da Execução
                            </h4>
                            
                            {exec.observacaoGeral && (
                              <div className="mb-6 p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                                <h5 className="text-xs font-semibold text-slate-500 mb-1">Observação Geral</h5>
                                <p className="text-sm text-slate-700 dark:text-slate-300">{exec.observacaoGeral}</p>
                              </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                              {exec.itens.map((item, idx) => (
                                <div key={item.id} className="flex items-start gap-3 py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                                  <div className="mt-0.5 flex-shrink-0">
                                    {item.status === 'ok' ? (
                                      <div className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                      </div>
                                    ) : item.status === 'problema' ? (
                                      <div className="h-5 w-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                                      </div>
                                    ) : item.status === 'pendente' ? (
                                      <div className="h-5 w-5 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                      </div>
                                    ) : (
                                      <div className="h-5 w-5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 flex items-center justify-center">
                                        <span className="text-[10px]">-</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.titulo}</p>
                                    
                                    {item.valor && (
                                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1">Valor registrado: {item.valor}</p>
                                    )}
                                    
                                    {item.observacao && (
                                      <p className="text-xs text-slate-500 mt-1 italic border-l-2 border-slate-300 dark:border-slate-600 pl-2">"{item.observacao}"</p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            <div className="mt-6 flex justify-end">
                              <Button variant="outline" size="sm">Baixar PDF</Button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
