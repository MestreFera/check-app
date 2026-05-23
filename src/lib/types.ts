// ==========================================
// CheckOps — Type Definitions
// ==========================================

export interface Empresa {
  id: string;
  nome: string;
  cnpj: string;
  segmento: 'hotel' | 'fabrica' | 'condominio' | 'manutencao' | 'hospital' | 'outro';
  logo?: string;
  cor?: string;
  ativo: boolean;
  createdAt: string;
}

export interface Unidade {
  id: string;
  empresaId: string;
  nome: string;
  endereco: string;
  cidade: string;
  estado: string;
  responsavel: string;
  telefone?: string;
  ativo: boolean;
  createdAt: string;
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha?: string;
  role: 'admin' | 'gerente' | 'operador' | 'visualizador';
  empresaId: string;
  avatar?: string;
  equipeId?: string;
  ativo: boolean;
  createdAt: string;
  ultimoAcesso?: string;
}

export interface Equipe {
  id: string;
  nome: string;
  descricao?: string;
  empresaId: string;
  membros: string[];
  liderId: string;
  cor: string;
  ativo: boolean;
  createdAt: string;
}

export interface ChecklistTemplate {
  id: string;
  titulo: string;
  descricao: string;
  empresaId: string;
  categoria: string;
  frequencia: 'diario' | 'semanal' | 'mensal' | 'sob_demanda';
  itens: ChecklistItemTemplate[];
  tags: string[];
  ativo: boolean;
  createdAt: string;
  createdBy: string;
  totalExecucoes: number;
}

export interface ChecklistItemTemplate {
  id: string;
  titulo: string;
  descricao?: string;
  obrigatorio: boolean;
  tipo: 'verificacao' | 'texto' | 'numero' | 'foto' | 'selecao';
  opcoes?: string[];
  ordem: number;
}

export interface ChecklistExecucao {
  id: string;
  templateId: string;
  templateTitulo: string;
  empresaId: string;
  empresaNome: string;
  unidadeId: string;
  unidadeNome: string;
  executadoPor: string;
  executadoPorNome: string;
  iniciadoEm: string;
  finalizadoEm?: string;
  status: 'em_andamento' | 'concluido' | 'pendente';
  itens: ChecklistItemExecucao[];
  observacaoGeral?: string;
  progresso: number;
}

export interface ChecklistItemExecucao {
  id: string;
  itemTemplateId: string;
  titulo: string;
  status: 'ok' | 'pendente' | 'problema' | 'nao_verificado';
  observacao?: string;
  fotos: string[];
  valor?: string | number;
  verificadoEm?: string;
}

export interface Notificacao {
  id: string;
  tipo: 'alerta' | 'info' | 'sucesso' | 'pendente';
  titulo: string;
  mensagem: string;
  lida: boolean;
  createdAt: string;
  link?: string;
}

export interface AtividadeTimeline {
  id: string;
  tipo: 'checklist_concluido' | 'checklist_iniciado' | 'problema_encontrado' | 'empresa_criada' | 'usuario_criado';
  titulo: string;
  descricao: string;
  usuario: string;
  usuarioAvatar?: string;
  data: string;
  metadata?: Record<string, string>;
}

export interface DashboardStats {
  checklistsHoje: number;
  taxaConclusao: number;
  problemasEncontrados: number;
  unidadesAtivas: number;
  checklistsPendentes: number;
  execucoesSemana: number[];
  statusDistribuicao: { nome: string; valor: number; cor: string }[];
  evolucaoMensal: { mes: string; concluidos: number; pendentes: number; problemas: number }[];
}

export interface FiltroState {
  empresa: string;
  unidade: string;
  usuario: string;
  status: string;
  dataInicio: string;
  dataFim: string;
  checklist: string;
  busca: string;
}

export type SegmentoLabels = {
  [key in Empresa['segmento']]: string;
};

export type RoleLabels = {
  [key in Usuario['role']]: string;
};

export type FrequenciaLabels = {
  [key in ChecklistTemplate['frequencia']]: string;
};

export type StatusLabels = {
  [key in ChecklistExecucao['status']]: string;
};

export type ItemStatusLabels = {
  [key in ChecklistItemExecucao['status']]: string;
};
