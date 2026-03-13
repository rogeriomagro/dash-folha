import { useState, useEffect } from 'react';
import { fetchDashboardData } from '../services/api';
import type { DashboardData, Filtros } from '../types';

interface State {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
}

const ESTADO_VAZIO: DashboardData = {
  kpiAtual: null,
  kpiAnterior: null,
  kpiMesmoMesAnoAnterior: null,
  evolucaoMensal: [],
  custoSecretaria: [],
  custoCategoria: [],
  anosDisponiveis: [],
  secretariasDisponiveis: [],
  competenciasDisponiveis: [],
};

export function useDashboardData(filtros: Filtros) {
  const [state, setState] = useState<State>({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetchDashboardData(filtros)
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Erro ao carregar dados.';
          setState({ data: ESTADO_VAZIO, loading: false, error: msg });
        }
      });

    return () => { cancelled = true; };
  }, [filtros.ano, filtros.competencia, filtros.secretaria]);

  return state;
}
