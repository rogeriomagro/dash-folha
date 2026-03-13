// ---------------------------------------------------------------
// Tipos TypeScript correspondendo às views analíticas do Supabase
// ---------------------------------------------------------------

/** view: folha_total_por_mes */
export interface FolhaTotalPorMes {
  competencia: string;        // "01/2026"
  ano: number;
  mes: number;                // 1-13
  total_vencimentos: number;
  total_descontos: number;
  total_encargos_patronais: number;
  total_liquido: number;
  qtd_servidores: number;
}

/** view: custo_total_por_secretaria */
export interface CustoTotalPorSecretaria {
  competencia: string;
  ano: number;
  mes: number;
  codigo_secretaria: string;
  nome_secretaria: string;
  total_vencimentos: number;
  total_descontos: number;
  total_encargos_patronais: number;
  qtd_servidores: number;
}

/** view: custo_total_por_categoria */
export interface CustoTotalPorCategoria {
  competencia: string;
  ano: number;
  mes: number;
  categoria: string;
  tipo_movimento: 'VENCIMENTO' | 'DESCONTO' | 'ENCARGO_PATRONAL';
  total_valor: number;
  qtd_servidores: number;
}

/** view: custo_total_por_cargo */
export interface CustoTotalPorCargo {
  competencia: string;
  ano: number;
  mes: number;
  codigo_cargo: string;
  nome_cargo: string;
  total_vencimentos: number;
  qtd_servidores: number;
  custo_medio_por_servidor: number;
}

/** view: custo_total_por_regime */
export interface CustoTotalPorRegime {
  competencia: string;
  ano: number;
  mes: number;
  codigo_regime: string;
  descricao_regime: string;
  total_vencimentos: number;
  total_descontos: number;
  total_encargos_patronais: number;
  qtd_servidores: number;
}

// ---------------------------------------------------------------
// Tipos para opções de filtro
// ---------------------------------------------------------------

export interface AnoOpcao {
  ano: number;
}

export interface SecretariaOpcao {
  codigo_secretaria: string;
  nome_secretaria: string;
}

// ---------------------------------------------------------------
// Estado dos filtros ativos
// ---------------------------------------------------------------

export interface Filtros {
  ano: number | null;
  competencia: string | null;   // "01/2026" | null = todos os meses do ano
  secretaria: string | null;    // codigo_secretaria | null = todas
}

// ---------------------------------------------------------------
// Insights automáticos
// ---------------------------------------------------------------

export type InsightTipo = 'info' | 'success' | 'warning' | 'danger';

export interface Insight {
  id: string;
  tipo: InsightTipo;
  icone: string;
  texto: string;
  detalhe?: string;
}

// ---------------------------------------------------------------
// Dados consolidados para o Dashboard
// ---------------------------------------------------------------

export interface DashboardData {
  kpiAtual: FolhaTotalPorMes | null;
  kpiAnterior: FolhaTotalPorMes | null;            // competência imediatamente anterior
  kpiMesmoMesAnoAnterior: FolhaTotalPorMes | null; // mesma comp. do ano anterior
  evolucaoMensal: FolhaTotalPorMes[];
  custoSecretaria: CustoTotalPorSecretaria[];
  custoCategoria: CustoTotalPorCategoria[];
  anosDisponiveis: number[];
  secretariasDisponiveis: SecretariaOpcao[];
  competenciasDisponiveis: string[];
}
