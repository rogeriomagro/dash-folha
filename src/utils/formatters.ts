const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
});

const BRL_COMPACT = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
});

const MESES: Record<number, string> = {
  1: 'Jan', 2: 'Fev', 3: 'Mar', 4: 'Abr',
  5: 'Mai', 6: 'Jun', 7: 'Jul', 8: 'Ago',
  9: 'Set', 10: 'Out', 11: 'Nov', 12: 'Dez',
  13: '13º',
};

const CATEGORIAS: Record<string, string> = {
  SALARIO_BASE: 'Salário Base',
  INSALUBRIDADE_20: 'Insalubridade 20%',
  INSALUBRIDADE_40: 'Insalubridade 40%',
  PERICULOSIDADE: 'Periculosidade',
  HORA_EXTRA: 'Hora Extra',
  ADICIONAL_NOTURNO: 'Adicional Noturno',
  GRATIFICACAO: 'Gratificação',
  DOBRA: 'Dobra',
  AULAS_COMPLEMENTARES: 'Aulas Complementares',
  SUBSTITUICAO: 'Substituição',
  COMPLEMENTO_SALARIAL: 'Complemento Salarial',
  VANTAGEM_EVENTUAL: 'Vantagem Eventual',
  LANCAMENTO_RETROATIVO: 'Lançamento Retroativo',
  FALTAS: 'Faltas',
  FERIAS: 'Férias',
  DECIMO_TERCEIRO: '13º Salário',
  DESCONTO_PREVIDENCIARIO: 'Previdência',
  DESCONTO_IMPOSTO: 'Imposto de Renda',
  DESCONTO_CONSIGNADO: 'Empréstimo Consignado',
  OUTROS_DESCONTOS: 'Outros Descontos',
  ENCARGO_PATRONAL: 'Encargo Patronal',
  OUTROS: 'Outros',
};

/** R$ 1.234.567,89 */
export function formatBRL(value: number): string {
  return BRL.format(value);
}

/** R$ 1,2 mi */
export function formatBRLCompact(value: number): string {
  return BRL_COMPACT.format(value);
}

/** "01/2026" → "Jan/2026" */
export function formatCompetencia(competencia: string): string {
  const [mes, ano] = competencia.split('/');
  return `${MESES[parseInt(mes, 10)] ?? mes}/${ano}`;
}

/** "SALARIO_BASE" → "Salário Base" */
export function formatCategoria(categoria: string): string {
  return CATEGORIAS[categoria] ?? categoria;
}

/** 1234 → "1.234" */
export function formatNumero(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value);
}

/**
 * Variação percentual entre dois valores.
 * Retorna null se anterior for 0 ou inválido.
 * Ex.: (3600, 3400) → "+5,9%"
 */
export function formatVariacao(atual: number, anterior: number | undefined | null): {
  texto: string;
  positivo: boolean;
  valor: number;
} | null {
  if (!anterior || anterior === 0) return null;
  const v = ((atual - anterior) / anterior) * 100;
  return {
    texto: `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`,
    positivo: v >= 0,
    valor: v,
  };
}

/** 0.372 → "37,2%" */
export function formatPorcentagem(fracao: number, casas = 1): string {
  return `${(fracao * 100).toFixed(casas)}%`;
}
