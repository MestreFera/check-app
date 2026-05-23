'use client';

import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Plus, Search, Filter, Play, Copy, MoreVertical, Clock, Building, CheckSquare } from 'lucide-react';
import Link from 'next/link';

export default function ChecklistsPage() {
  const { templates, empresas } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('');

  const categorias = Array.from(new Set(templates.map(t => t.categoria)));

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategoria === '' || t.categoria === selectedCategoria;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Checklists</h1>
          <p className="text-slate-500 mt-1">Gerencie e execute seus modelos de inspeção.</p>
        </div>
        <Link href="/checklists/novo">
          <Button leftIcon={<Plus className="h-4 w-4" />}>
            Novo Checklist
          </Button>
        </Link>
      </div>

      <Card className="border-none shadow-sm bg-white dark:bg-slate-800">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar checklists..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative md:w-64">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <select
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none cursor-pointer"
              value={selectedCategoria}
              onChange={(e) => setSelectedCategoria(e.target.value)}
            >
              <option value="">Todas as Categorias</option>
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => {
          const empresa = empresas.find(e => e.id === template.empresaId);
          
          return (
            <Card key={template.id} className="border-none shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
              <CardContent className="p-5 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold">
                    {template.categoria}
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
                
                <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-slate-100 line-clamp-2">
                  {template.titulo}
                </h3>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
                  {template.descricao}
                </p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-slate-500">
                    <Building className="h-3.5 w-3.5 mr-1.5" />
                    {empresa?.nome || 'Empresa não encontrada'}
                  </div>
                  <div className="flex items-center text-xs text-slate-500">
                    <CheckSquare className="h-3.5 w-3.5 mr-1.5" />
                    {template.itens.length} itens de verificação
                  </div>
                  <div className="flex items-center text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 mr-1.5" />
                    Frequência: <span className="capitalize ml-1">{template.frequencia.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 mt-auto">
                  <Link href={`/checklists/${template.id}/executar`} className="w-full">
                    <Button variant="primary" className="w-full" size="sm" leftIcon={<Play className="h-3.5 w-3.5" />}>
                      Executar
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full" size="sm" leftIcon={<Copy className="h-3.5 w-3.5" />}>
                    Duplicar
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
            <Search className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Nenhum checklist encontrado</h3>
          <p className="text-slate-500 mt-1">Tente ajustar seus filtros de busca ou crie um novo.</p>
        </div>
      )}
    </div>
  );
}
