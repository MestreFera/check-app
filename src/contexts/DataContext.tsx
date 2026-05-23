'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Empresa, Unidade, Usuario, ChecklistTemplate, 
  ChecklistExecucao, Equipe, DashboardStats 
} from '../lib/types';
import { 
  mockEmpresas, mockUnidades, mockUsuarios, 
  mockTemplates, mockExecucoes, mockEquipes, mockDashboardStats 
} from '../lib/mockData';

interface DataContextType {
  empresas: Empresa[];
  unidades: Unidade[];
  usuarios: Usuario[];
  equipes: Equipe[];
  templates: ChecklistTemplate[];
  execucoes: ChecklistExecucao[];
  dashboardStats: DashboardStats;
  addExecucao: (execucao: ChecklistExecucao) => void;
  updateExecucao: (id: string, updates: Partial<ChecklistExecucao>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [unidades, setUnidades] = useState<Unidade[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [equipes, setEquipes] = useState<Equipe[]>([]);
  const [templates, setTemplates] = useState<ChecklistTemplate[]>([]);
  const [execucoes, setExecucoes] = useState<ChecklistExecucao[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>(mockDashboardStats);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Load from local storage or use mock data
    const loadData = () => {
      const storedExecucoes = localStorage.getItem('checkops_execucoes');
      
      setEmpresas(mockEmpresas);
      setUnidades(mockUnidades);
      setUsuarios(mockUsuarios);
      setEquipes(mockEquipes);
      setTemplates(mockTemplates);
      
      if (storedExecucoes) {
        try {
          setExecucoes(JSON.parse(storedExecucoes));
        } catch (e) {
          setExecucoes(mockExecucoes);
        }
      } else {
        setExecucoes(mockExecucoes);
        localStorage.setItem('checkops_execucoes', JSON.stringify(mockExecucoes));
      }
      
      setIsInitialized(true);
    };

    loadData();
  }, []);

  const addExecucao = (execucao: ChecklistExecucao) => {
    const newExecucoes = [execucao, ...execucoes];
    setExecucoes(newExecucoes);
    localStorage.setItem('checkops_execucoes', JSON.stringify(newExecucoes));
  };

  const updateExecucao = (id: string, updates: Partial<ChecklistExecucao>) => {
    const newExecucoes = execucoes.map(e => e.id === id ? { ...e, ...updates } : e);
    setExecucoes(newExecucoes);
    localStorage.setItem('checkops_execucoes', JSON.stringify(newExecucoes));
  };

  if (!isInitialized) return null; // Avoid hydration mismatch

  return (
    <DataContext.Provider value={{ 
      empresas, unidades, usuarios, equipes, templates, execucoes, dashboardStats,
      addExecucao, updateExecucao
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
