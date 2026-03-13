import { useState, useCallback } from 'react';
import type { Filtros } from '../types';

const FILTROS_INICIAIS: Filtros = {
  ano: new Date().getFullYear(),
  competencia: null,
  secretaria: null,
};

export function useFilters() {
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS);

  const setAno = useCallback((ano: number | null) => {
    setFiltros((prev) => ({ ...prev, ano, competencia: null }));
  }, []);

  const setCompetencia = useCallback((competencia: string | null) => {
    setFiltros((prev) => ({
      ...prev,
      competencia,
      ano: competencia ? parseInt(competencia.split('/')[1], 10) : prev.ano,
    }));
  }, []);

  const setSecretaria = useCallback((secretaria: string | null) => {
    setFiltros((prev) => ({ ...prev, secretaria }));
  }, []);

  const resetar = useCallback(() => {
    setFiltros(FILTROS_INICIAIS);
  }, []);

  return { filtros, setAno, setCompetencia, setSecretaria, resetar };
}
