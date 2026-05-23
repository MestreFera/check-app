'use client';

import React, { useState, useEffect } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { generateId } from '@/lib/utils';
import { ChecklistExecucao, ChecklistItemExecucao } from '@/lib/types';
import { CheckCircle2, AlertCircle, Clock, Camera, MessageSquare, ChevronLeft, Save, Building } from 'lucide-react';
import Link from 'next/link';

export default function ExecutarChecklistPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { templates, empresas, unidades, addExecucao } = useData();
  const { user } = useAuth();
  
  const [template, setTemplate] = useState<any>(null);
  const [empresaSelecionada, setEmpresaSelecionada] = useState('');
  const [unidadeSelecionada, setUnidadeSelecionada] = useState('');
  const [itensExecucao, setItensExecucao] = useState<ChecklistItemExecucao[]>([]);
  const [observacaoGeral, setObservacaoGeral] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tpl = templates.find(t => t.id === params.id);
    if (tpl) {
      setTemplate(tpl);
      setEmpresaSelecionada(tpl.empresaId);
      
      // Initialize items
      const initialItems: ChecklistItemExecucao[] = tpl.itens.map(item => ({
        id: generateId(),
        itemTemplateId: item.id,
        titulo: item.titulo,
        status: 'nao_verificado',
        fotos: [],
      }));
      setItensExecucao(initialItems);
      
      // Auto select unit if only one exists for this company
      const unis = unidades.filter(u => u.empresaId === tpl.empresaId);
      if (unis.length === 1) {
        setUnidadeSelecionada(unis[0].id);
      }
    }
    setLoading(false);
  }, [params.id, templates, unidades]);

  if (loading) return <div className="p-8 text-center">Carregando template...</div>;
  if (!template) return <div className="p-8 text-center text-red-500">Template não encontrado.</div>;

  const unidadesEmpresa = unidades.filter(u => u.empresaId === empresaSelecionada);

  const progresso = Math.round(
    (itensExecucao.filter(i => i.status !== 'nao_verificado').length / itensExecucao.length) * 100
  );

  const handleStatusChange = (index: number, status: 'ok' | 'pendente' | 'problema') => {
    const newItems = [...itensExecucao];
    newItems[index].status = status;
    newItems[index].verificadoEm = new Date().toISOString();
    setItensExecucao(newItems);
  };

  const handleObservacaoChange = (index: number, text: string) => {
    const newItems = [...itensExecucao];
    newItems[index].observacao = text;
    setItensExecucao(newItems);
  };

  const handleFinalizar = () => {
    if (!unidadeSelecionada) {
      alert("Por favor, selecione uma unidade.");
      return;
    }

    if (progresso < 100) {
      const confirm = window.confirm("Existem itens não verificados. Deseja finalizar mesmo assim?");
      if (!confirm) return;
    }

    const empresaInfo = empresas.find(e => e.id === empresaSelecionada);
    const unidadeInfo = unidades.find(u => u.id === unidadeSelecionada);

    const novaExecucao: ChecklistExecucao = {
      id: generateId(),
      templateId: template.id,
      templateTitulo: template.titulo,
      empresaId: empresaSelecionada,
      empresaNome: empresaInfo?.nome || '',
      unidadeId: unidadeSelecionada,
      unidadeNome: unidadeInfo?.nome || '',
      executadoPor: user?.id || '',
      executadoPorNome: user?.nome || '',
      iniciadoEm: new Date().toISOString(),
      finalizadoEm: new Date().toISOString(),
      status: progresso === 100 ? 'concluido' : 'pendente',
      progresso,
      itens: itensExecucao,
      observacaoGeral
    };

    addExecucao(novaExecucao);
    router.push('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto pb-24">
      {/* Header Sticky */}
      <div className="sticky top-[64px] z-10 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur-md pt-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/checklists">
            <Button variant="ghost" size="sm" className="px-2">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">{template.titulo}</h1>
            <p className="text-sm text-slate-500">{template.categoria} • {template.itens.length} itens de verificação</p>
          </div>
        </div>

        {/* Barra de Progresso */}
        <div className="px-2">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">Progresso</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">{progresso}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progresso}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Configuração Inicial */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Building className="h-5 w-5 text-blue-500" />
              Local da Inspeção
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Empresa
                </label>
                <select 
                  className="w-full h-10 px-3 rounded-md border border-slate-300 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 cursor-not-allowed text-slate-500"
                  value={empresaSelecionada}
                  disabled
                >
                  <option value={empresaSelecionada}>
                    {empresas.find(e => e.id === empresaSelecionada)?.nome}
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Unidade / Local <span className="text-red-500">*</span>
                </label>
                <select 
                  className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700"
                  value={unidadeSelecionada}
                  onChange={(e) => setUnidadeSelecionada(e.target.value)}
                  required
                >
                  <option value="">Selecione a unidade...</option>
                  {unidadesEmpresa.map(u => (
                    <option key={u.id} value={u.id}>{u.nome}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Itens */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold px-2">Itens de Verificação</h2>
          
          {template.itens.map((item: any, index: number) => {
            const execItem = itensExecucao[index];
            
            return (
              <Card 
                key={item.id} 
                className={`border transition-colors duration-200 ${
                  execItem.status === 'ok' ? 'border-green-200 bg-green-50/30 dark:border-green-900/50 dark:bg-green-900/10' :
                  execItem.status === 'problema' ? 'border-red-200 bg-red-50/30 dark:border-red-900/50 dark:bg-red-900/10' :
                  execItem.status === 'pendente' ? 'border-yellow-200 bg-yellow-50/30 dark:border-yellow-900/50 dark:bg-yellow-900/10' :
                  'border-slate-200 dark:border-slate-700 shadow-sm'
                }`}
              >
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 h-6 w-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">
                            {item.titulo}
                            {item.obrigatorio && <span className="text-red-500 ml-1" title="Obrigatório">*</span>}
                          </h3>
                          {item.descricao && (
                            <p className="text-sm text-slate-500 mt-1">{item.descricao}</p>
                          )}
                        </div>
                      </div>

                      {/* Expanded Actions/Inputs based on status */}
                      {execItem.status !== 'nao_verificado' && (
                        <div className="mt-4 ml-9 space-y-3 animate-slide-up">
                          {item.tipo === 'numero' && (
                            <div className="w-48">
                              <Input 
                                placeholder="Insira o valor..." 
                                type="number"
                                onChange={(e) => {
                                  const newItems = [...itensExecucao];
                                  newItems[index].valor = e.target.value;
                                  setItensExecucao(newItems);
                                }}
                              />
                            </div>
                          )}
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" leftIcon={<Camera className="h-4 w-4" />}>
                              Foto
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              leftIcon={<MessageSquare className="h-4 w-4" />}
                              onClick={() => {
                                const obs = prompt("Adicione uma observação:", execItem.observacao || "");
                                if (obs !== null) handleObservacaoChange(index, obs);
                              }}
                            >
                              Obs
                              {execItem.observacao && <span className="ml-1 h-2 w-2 rounded-full bg-blue-500 inline-block"></span>}
                            </Button>
                          </div>
                          
                          {execItem.observacao && (
                            <div className="p-3 bg-white dark:bg-slate-800 rounded-md text-sm border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                              <span className="font-semibold block mb-1">Observação:</span>
                              {execItem.observacao}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Status Buttons */}
                    <div className="flex items-center gap-2 md:ml-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
                      <button 
                        onClick={() => handleStatusChange(index, 'ok')}
                        className={`flex-1 md:flex-none h-12 md:h-10 px-4 rounded-lg border font-medium flex items-center justify-center gap-2 transition-all ${
                          execItem.status === 'ok' 
                            ? 'bg-green-600 border-green-600 text-white shadow-sm' 
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="md:hidden">OK</span>
                      </button>
                      
                      <button 
                        onClick={() => handleStatusChange(index, 'pendente')}
                        className={`flex-1 md:flex-none h-12 md:h-10 px-4 rounded-lg border font-medium flex items-center justify-center gap-2 transition-all ${
                          execItem.status === 'pendente' 
                            ? 'bg-yellow-500 border-yellow-500 text-white shadow-sm' 
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Clock className="h-5 w-5" />
                        <span className="md:hidden">N/A</span>
                      </button>
                      
                      <button 
                        onClick={() => handleStatusChange(index, 'problema')}
                        className={`flex-1 md:flex-none h-12 md:h-10 px-4 rounded-lg border font-medium flex items-center justify-center gap-2 transition-all ${
                          execItem.status === 'problema' 
                            ? 'bg-red-600 border-red-600 text-white shadow-sm' 
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <AlertCircle className="h-5 w-5" />
                        <span className="md:hidden">Erro</span>
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Observações Gerais */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              Observações Gerais e Assinatura
            </h2>
            <div className="space-y-4">
              <textarea
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows={4}
                placeholder="Insira qualquer observação geral sobre esta inspeção..."
                value={observacaoGeral}
                onChange={(e) => setObservacaoGeral(e.target.value)}
              ></textarea>
              
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700 rounded-md text-center">
                <p className="text-sm text-slate-500 mb-2">Assinatura do Responsável</p>
                <div className="h-16 flex items-center justify-center italic text-slate-400">
                  {user?.nome} (Automático)
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating Action Button (Mobile) or Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 lg:left-[260px] right-0 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3 z-20">
        <Button variant="outline">
          Salvar Rascunho
        </Button>
        <Button 
          variant="primary" 
          leftIcon={<Save className="h-4 w-4" />}
          onClick={handleFinalizar}
        >
          Finalizar Checklist
        </Button>
      </div>
    </div>
  );
}
