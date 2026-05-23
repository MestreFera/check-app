// ==========================================
// CheckOps — Constants & Labels
// ==========================================

import { SegmentoLabels, RoleLabels, FrequenciaLabels, StatusLabels, ItemStatusLabels } from './types';

export const SEGMENTO_LABELS: SegmentoLabels = {
  hotel: 'Hotel / Pousada',
  fabrica: 'Fábrica / Indústria',
  condominio: 'Condomínio',
  manutencao: 'Manutenção',
  hospital: 'Hospital / Clínica',
  outro: 'Outro',
};

export const ROLE_LABELS: RoleLabels = {
  admin: 'Administrador',
  gerente: 'Gerente',
  operador: 'Operador',
  visualizador: 'Visualizador',
};

export const FREQUENCIA_LABELS: FrequenciaLabels = {
  diario: 'Diário',
  semanal: 'Semanal',
  mensal: 'Mensal',
  sob_demanda: 'Sob Demanda',
};

export const STATUS_LABELS: StatusLabels = {
  em_andamento: 'Em Andamento',
  concluido: 'Concluído',
  pendente: 'Pendente',
};

export const ITEM_STATUS_LABELS: ItemStatusLabels = {
  ok: 'OK',
  pendente: 'Pendente',
  problema: 'Problema',
  nao_verificado: 'Não Verificado',
};

export const ESTADOS_BR = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
  'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
  'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

export const CATEGORIAS_CHECKLIST = [
  'Limpeza',
  'Manutenção',
  'Segurança',
  'Inspeção',
  'Qualidade',
  'EPI',
  'Infraestrutura',
  'Operacional',
  'Auditoria',
  'Outro',
];
