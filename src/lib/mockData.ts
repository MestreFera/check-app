// ==========================================
// CheckOps — Mock Data
// ==========================================

import { Empresa, Unidade, Usuario, ChecklistTemplate, ChecklistExecucao, Equipe } from './types';
import { daysFromNow, generateId } from './utils';

export const mockEmpresas: Empresa[] = [
  {
    id: 'emp-1',
    nome: 'Hotel Paraíso Resort',
    cnpj: '12.345.678/0001-90',
    segmento: 'hotel',
    cor: '#3B82F6',
    ativo: true,
    createdAt: '2023-01-15T10:00:00Z',
  },
  {
    id: 'emp-2',
    nome: 'MetalTech Indústria',
    cnpj: '98.765.432/0001-10',
    segmento: 'fabrica',
    cor: '#F59E0B',
    ativo: true,
    createdAt: '2023-03-22T14:30:00Z',
  },
  {
    id: 'emp-3',
    nome: 'Condomínio Villa Verde',
    cnpj: '45.678.901/0001-23',
    segmento: 'condominio',
    cor: '#10B981',
    ativo: true,
    createdAt: '2023-06-05T09:15:00Z',
  },
];

export const mockUnidades: Unidade[] = [
  {
    id: 'uni-1',
    empresaId: 'emp-1',
    nome: 'Matriz - Praia do Forte',
    endereco: 'Av. Litorânea, 1000',
    cidade: 'Mata de São João',
    estado: 'BA',
    responsavel: 'Carlos Mendes',
    ativo: true,
    createdAt: '2023-01-16T10:00:00Z',
  },
  {
    id: 'uni-2',
    empresaId: 'emp-1',
    nome: 'Filial - Búzios',
    endereco: 'Rua das Pedras, 200',
    cidade: 'Búzios',
    estado: 'RJ',
    responsavel: 'Mariana Silva',
    ativo: true,
    createdAt: '2023-02-10T10:00:00Z',
  },
  {
    id: 'uni-3',
    empresaId: 'emp-2',
    nome: 'Planta Industrial A',
    endereco: 'Polo Industrial, BR-101 Km 45',
    cidade: 'Joinville',
    estado: 'SC',
    responsavel: 'Roberto Carlos',
    ativo: true,
    createdAt: '2023-03-25T10:00:00Z',
  },
];

export const mockUsuarios: Usuario[] = [
  {
    id: 'usr-1',
    nome: 'Administrador Sistema',
    email: 'admin@checkops.com.br',
    role: 'admin',
    empresaId: 'emp-1',
    ativo: true,
    createdAt: '2023-01-01T10:00:00Z',
  },
  {
    id: 'usr-2',
    nome: 'João Inspetor',
    email: 'joao@hotelparaiso.com.br',
    role: 'operador',
    empresaId: 'emp-1',
    ativo: true,
    createdAt: '2023-01-20T10:00:00Z',
  },
  {
    id: 'usr-3',
    nome: 'Maria Gerente',
    email: 'maria@hotelparaiso.com.br',
    role: 'gerente',
    empresaId: 'emp-1',
    ativo: true,
    createdAt: '2023-01-18T10:00:00Z',
  },
];

export const mockEquipes: Equipe[] = [
  {
    id: 'eqp-1',
    nome: 'Manutenção Predial',
    empresaId: 'emp-1',
    membros: ['usr-2', 'usr-3'],
    liderId: 'usr-3',
    cor: '#3B82F6',
    ativo: true,
    createdAt: '2023-01-25T10:00:00Z',
  }
];

export const mockTemplates: ChecklistTemplate[] = [
  {
    id: 'tpl-1',
    titulo: 'Inspeção Diária de Quartos',
    descricao: 'Verificação padrão de limpeza e organização dos quartos antes do check-in.',
    empresaId: 'emp-1',
    categoria: 'Limpeza',
    frequencia: 'diario',
    ativo: true,
    createdAt: '2023-01-20T10:00:00Z',
    createdBy: 'usr-3',
    totalExecucoes: 145,
    tags: ['quartos', 'limpeza', 'diario'],
    itens: [
      { id: 'it-1', titulo: 'Camas arrumadas e lençóis trocados?', obrigatorio: true, tipo: 'verificacao', ordem: 1 },
      { id: 'it-2', titulo: 'Frigobar abastecido conforme padrão?', obrigatorio: true, tipo: 'verificacao', ordem: 2 },
      { id: 'it-3', titulo: 'Banheiro higienizado e toalhas novas?', obrigatorio: true, tipo: 'verificacao', ordem: 3 },
      { id: 'it-4', titulo: 'Ar condicionado funcionando?', obrigatorio: true, tipo: 'verificacao', ordem: 4 },
      { id: 'it-5', titulo: 'Foto do quarto finalizado', obrigatorio: false, tipo: 'foto', ordem: 5 },
    ],
  },
  {
    id: 'tpl-2',
    titulo: 'Manutenção de Piscinas',
    descricao: 'Checagem semanal dos níveis químicos e equipamentos da piscina.',
    empresaId: 'emp-1',
    categoria: 'Manutenção',
    frequencia: 'semanal',
    ativo: true,
    createdAt: '2023-02-05T10:00:00Z',
    createdBy: 'usr-3',
    totalExecucoes: 32,
    tags: ['piscina', 'quimica', 'manutencao'],
    itens: [
      { id: 'it-6', titulo: 'Nível de Cloro (ppm)', obrigatorio: true, tipo: 'numero', ordem: 1 },
      { id: 'it-7', titulo: 'Nível de pH', obrigatorio: true, tipo: 'numero', ordem: 2 },
      { id: 'it-8', titulo: 'Filtros limpos?', obrigatorio: true, tipo: 'verificacao', ordem: 3 },
      { id: 'it-9', titulo: 'Bomba d\'água funcionando sem ruídos anormais?', obrigatorio: true, tipo: 'verificacao', ordem: 4 },
      { id: 'it-10', titulo: 'Observações adicionais', obrigatorio: false, tipo: 'texto', ordem: 5 },
    ],
  },
];

export const mockExecucoes: ChecklistExecucao[] = [
  {
    id: 'exe-1',
    templateId: 'tpl-1',
    templateTitulo: 'Inspeção Diária de Quartos',
    empresaId: 'emp-1',
    empresaNome: 'Hotel Paraíso Resort',
    unidadeId: 'uni-1',
    unidadeNome: 'Matriz - Praia do Forte',
    executadoPor: 'usr-2',
    executadoPorNome: 'João Inspetor',
    iniciadoEm: daysFromNow(-1),
    finalizadoEm: daysFromNow(-1),
    status: 'concluido',
    progresso: 100,
    observacaoGeral: 'Quarto 102 pronto para check-in. Tudo em ordem.',
    itens: [
      { id: generateId(), itemTemplateId: 'it-1', titulo: 'Camas arrumadas e lençóis trocados?', status: 'ok', fotos: [], verificadoEm: daysFromNow(-1) },
      { id: generateId(), itemTemplateId: 'it-2', titulo: 'Frigobar abastecido conforme padrão?', status: 'ok', fotos: [], verificadoEm: daysFromNow(-1) },
      { id: generateId(), itemTemplateId: 'it-3', titulo: 'Banheiro higienizado e toalhas novas?', status: 'ok', fotos: [], verificadoEm: daysFromNow(-1) },
      { id: generateId(), itemTemplateId: 'it-4', titulo: 'Ar condicionado funcionando?', status: 'ok', fotos: [], verificadoEm: daysFromNow(-1) },
    ],
  },
  {
    id: 'exe-2',
    templateId: 'tpl-2',
    templateTitulo: 'Manutenção de Piscinas',
    empresaId: 'emp-1',
    empresaNome: 'Hotel Paraíso Resort',
    unidadeId: 'uni-1',
    unidadeNome: 'Matriz - Praia do Forte',
    executadoPor: 'usr-2',
    executadoPorNome: 'João Inspetor',
    iniciadoEm: daysFromNow(0),
    status: 'em_andamento',
    progresso: 50,
    itens: [
      { id: generateId(), itemTemplateId: 'it-6', titulo: 'Nível de Cloro (ppm)', status: 'ok', valor: '1.5', fotos: [], verificadoEm: daysFromNow(0) },
      { id: generateId(), itemTemplateId: 'it-7', titulo: 'Nível de pH', status: 'problema', valor: '7.8', observacao: 'pH um pouco alto, necessita ajuste.', fotos: [], verificadoEm: daysFromNow(0) },
      { id: generateId(), itemTemplateId: 'it-8', titulo: 'Filtros limpos?', status: 'pendente', fotos: [] },
      { id: generateId(), itemTemplateId: 'it-9', titulo: 'Bomba d\'água funcionando sem ruídos anormais?', status: 'nao_verificado', fotos: [] },
    ],
  }
];

export const mockDashboardStats = {
  checklistsHoje: 12,
  taxaConclusao: 85,
  problemasEncontrados: 3,
  unidadesAtivas: 3,
  checklistsPendentes: 5,
  execucoesSemana: [10, 15, 12, 18, 14, 8, 5],
  statusDistribuicao: [
    { nome: 'Concluídos', valor: 65, cor: '#10B981' },
    { nome: 'Em Andamento', valor: 20, cor: '#F59E0B' },
    { nome: 'Pendentes', valor: 15, cor: '#6B7280' },
  ],
  evolucaoMensal: [
    { mes: 'Jan', concluidos: 120, pendentes: 10, problemas: 5 },
    { mes: 'Fev', concluidos: 135, pendentes: 15, problemas: 8 },
    { mes: 'Mar', concluidos: 150, pendentes: 5, problemas: 3 },
    { mes: 'Abr', concluidos: 140, pendentes: 20, problemas: 12 },
    { mes: 'Mai', concluidos: 160, pendentes: 8, problemas: 4 },
  ],
};
