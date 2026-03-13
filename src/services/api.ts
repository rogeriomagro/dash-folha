/**
 * Camada de acesso a dados.
 * VITE_USE_MOCK=true → dados mock (desenvolvimento offline)
 * VITE_USE_MOCK=false → Supabase real
 *
 * Componentes e hooks nunca importam supabase.ts ou mock.ts diretamente.
 */

import type {
  FolhaTotalPorMes,
  CustoTotalPorSecretaria,
  CustoTotalPorCategoria,
  SecretariaOpcao,
  DashboardData,
  Filtros,
} from '../types';

import {
  MOCK_EVOLUCAO_MENSAL,
  MOCK_CUSTO_SECRETARIA,
  MOCK_CUSTO_CATEGORIA,
  MOCK_SECRETARIAS,
} from './mock';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// ---------------------------------------------------------------
// Helpers de filtragem e comparativo temporal
// ---------------------------------------------------------------

function filtrarPorAno<T extends { ano: number }>(items: T[], ano: number | null): T[] {
  if (!ano) return items;
  return items.filter((i) => i.ano === ano);
}

function filtrarPorCompetencia<T extends { competencia: string }>(
  items: T[],
  competencia: string | null
): T[] {
  if (!competencia) return items;
  return items.filter((i) => i.competencia === competencia);
}

/**
 * Dado um array ordenado de folhas e o índice atual, retorna
 * a folha do período anterior (posição -1) e a do mesmo mês
 * no ano anterior (busca por mes === kpi.mes && ano === kpi.ano - 1).
 */
function resolverComparativos(
  serie: FolhaTotalPorMes[],
  kpiAtual: FolhaTotalPorMes | null
): { kpiAnterior: FolhaTotalPorMes | null; kpiMesmoMesAnoAnterior: FolhaTotalPorMes | null } {
  if (!kpiAtual) return { kpiAnterior: null, kpiMesmoMesAnoAnterior: null };

  const idx = serie.findIndex((m) => m.competencia === kpiAtual.competencia);
  const kpiAnterior = idx > 0 ? serie[idx - 1] : null;
  const kpiMesmoMesAnoAnterior =
    serie.find((m) => m.mes === kpiAtual.mes && m.ano === kpiAtual.ano - 1) ?? null;

  return { kpiAnterior, kpiMesmoMesAnoAnterior };
}

// ---------------------------------------------------------------
// Implementação MOCK
// ---------------------------------------------------------------

async function fetchMock(filtros: Filtros): Promise<DashboardData> {
  // Série completa ordenada para navegação temporal
  const serieCompleta = [...MOCK_EVOLUCAO_MENSAL].sort(
    (a, b) => a.ano * 100 + a.mes - (b.ano * 100 + b.mes)
  );

  const evolucaoFiltrada = filtrarPorAno(serieCompleta, filtros.ano);

  const secretariaFiltrada = filtrarPorCompetencia(
    filtros.competencia
      ? MOCK_CUSTO_SECRETARIA
      : filtrarPorAno(MOCK_CUSTO_SECRETARIA, filtros.ano),
    filtros.competencia
  ).filter((s) => (!filtros.secretaria || s.codigo_secretaria === filtros.secretaria));

  const categoriaFiltrada = filtrarPorCompetencia(
    filtros.competencia
      ? MOCK_CUSTO_CATEGORIA
      : filtrarPorAno(MOCK_CUSTO_CATEGORIA, filtros.ano),
    filtros.competencia
  );

  const kpiAtual = filtros.competencia
    ? (serieCompleta.find((m) => m.competencia === filtros.competencia) ?? null)
    : evolucaoFiltrada[evolucaoFiltrada.length - 1] ?? null;

  const { kpiAnterior, kpiMesmoMesAnoAnterior } = resolverComparativos(serieCompleta, kpiAtual);

  const anos = [...new Set(serieCompleta.map((m) => m.ano))].sort((a, b) => b - a);
  const competencias = evolucaoFiltrada.map((m) => m.competencia);

  return {
    kpiAtual,
    kpiAnterior,
    kpiMesmoMesAnoAnterior,
    evolucaoMensal: evolucaoFiltrada,
    custoSecretaria: secretariaFiltrada,
    custoCategoria: categoriaFiltrada,
    anosDisponiveis: anos,
    secretariasDisponiveis: MOCK_SECRETARIAS,
    competenciasDisponiveis: competencias,
  };
}

// ---------------------------------------------------------------
// Implementação REAL (Supabase)
// ---------------------------------------------------------------

async function fetchReal(filtros: Filtros): Promise<DashboardData> {
  const { supabase } = await import('./supabase');

  // Anos disponíveis
  const { data: tempoData } = await supabase
    .from('dim_tempo')
    .select('ano')
    .order('ano', { ascending: false });
  const anos = [...new Set((tempoData ?? []).map((t: { ano: number }) => t.ano))];

  // Secretarias disponíveis
  const { data: secData } = await supabase
    .from('dim_secretaria')
    .select('codigo_secretaria, nome_secretaria')
    .order('nome_secretaria');
  const secretariasDisponiveis: SecretariaOpcao[] = secData ?? [];

  // Série completa para navegação temporal dos comparativos
  const { data: serieData } = await supabase
    .from('folha_total_por_mes')
    .select('*')
    .order('ano', { ascending: true })
    .order('mes', { ascending: true });
  const serieCompleta: FolhaTotalPorMes[] = serieData ?? [];

  // Evolução filtrada pelo ano selecionado
  const evolucaoMensal = filtros.ano
    ? serieCompleta.filter((m) => m.ano === filtros.ano)
    : serieCompleta;

  const competenciasDisponiveis = evolucaoMensal.map((m) => m.competencia);

  // KPI da competência selecionada (ou última disponível)
  const kpiAtual = filtros.competencia
    ? (serieCompleta.find((m) => m.competencia === filtros.competencia) ?? null)
    : evolucaoMensal[evolucaoMensal.length - 1] ?? null;

  const { kpiAnterior, kpiMesmoMesAnoAnterior } = resolverComparativos(serieCompleta, kpiAtual);

  // Custo por secretaria
  let secQuery = supabase
    .from('custo_total_por_secretaria')
    .select('*')
    .order('total_vencimentos', { ascending: false });
  if (filtros.competencia) secQuery = secQuery.eq('competencia', filtros.competencia);
  else if (filtros.ano) secQuery = secQuery.eq('ano', filtros.ano);
  if (filtros.secretaria) secQuery = secQuery.eq('codigo_secretaria', filtros.secretaria);
  const { data: secViewData } = await secQuery;
  const custoSecretaria: CustoTotalPorSecretaria[] = secViewData ?? [];

  // Custo por categoria
  let catQuery = supabase
    .from('custo_total_por_categoria')
    .select('*')
    .order('total_valor', { ascending: false });
  if (filtros.competencia) catQuery = catQuery.eq('competencia', filtros.competencia);
  else if (filtros.ano) catQuery = catQuery.eq('ano', filtros.ano);
  const { data: catData } = await catQuery;
  const custoCategoria: CustoTotalPorCategoria[] = catData ?? [];

  return {
    kpiAtual,
    kpiAnterior,
    kpiMesmoMesAnoAnterior,
    evolucaoMensal,
    custoSecretaria,
    custoCategoria,
    anosDisponiveis: anos,
    secretariasDisponiveis,
    competenciasDisponiveis,
  };
}

// ---------------------------------------------------------------
// Exportação pública
// ---------------------------------------------------------------

export async function fetchDashboardData(filtros: Filtros): Promise<DashboardData> {
  return USE_MOCK ? fetchMock(filtros) : fetchReal(filtros);
}
