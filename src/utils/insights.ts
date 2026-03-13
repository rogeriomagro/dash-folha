/**
 * Engine de insights automáticos — orientado a regras.
 * Recebe DashboardData e retorna até 5 insights em linguagem gerencial.
 * Sem dependência de IA externa: tudo calculado localmente.
 */

import type { DashboardData, Insight } from '../types';
import { formatBRLCompact, formatCompetencia, formatCategoria } from './formatters';

function pct(valor: number, total: number): string {
  return total === 0 ? '0%' : `${((valor / total) * 100).toFixed(1)}%`;
}

function varPct(atual: number, anterior: number): number | null {
  if (!anterior || anterior === 0) return null;
  return ((atual - anterior) / anterior) * 100;
}

function sinal(v: number): string { return v >= 0 ? '+' : ''; }

export function computeInsights(data: DashboardData): Insight[] {
  const insights: Insight[] = [];
  const { kpiAtual, kpiAnterior, kpiMesmoMesAnoAnterior, custoSecretaria, custoCategoria, evolucaoMensal } = data;

  if (!kpiAtual) return [];

  const [mesStr] = kpiAtual.competencia.split('/');
  const mesNum = parseInt(mesStr, 10);

  // ── Insight 1: 13º Salário ──────────────────────────────────
  if (mesNum === 13) {
    const mesesRegulares = evolucaoMensal.filter((m) => m.mes !== 13);
    if (mesesRegulares.length > 0) {
      const media = mesesRegulares.reduce((s, m) => s + m.total_vencimentos, 0) / mesesRegulares.length;
      const diff = varPct(kpiAtual.total_vencimentos, media);
      if (diff !== null) {
        insights.push({
          id: 'decimo_terceiro',
          tipo: 'info',
          icone: '📅',
          texto: `Competência de 13º salário: folha de ${formatBRLCompact(kpiAtual.total_vencimentos)}, ${sinal(diff)}${diff.toFixed(1)}% em relação à média mensal de ${formatBRLCompact(media)}.`,
          detalhe: 'Folhas de 13º são naturalmente inferiores às mensais por incluírem apenas o abono.',
        });
      }
    }
  }

  // ── Insight 2: Variação vs. período anterior ────────────────
  if (kpiAnterior) {
    const diff = varPct(kpiAtual.total_vencimentos, kpiAnterior.total_vencimentos);
    if (diff !== null && Math.abs(diff) >= 2) {
      const tipo = diff > 5 ? 'warning' : diff < -5 ? 'warning' : 'info';
      insights.push({
        id: 'var_mes_anterior',
        tipo,
        icone: diff >= 0 ? '📈' : '📉',
        texto: `Vencimentos ${diff >= 0 ? 'subiram' : 'caíram'} ${sinal(diff)}${diff.toFixed(1)}% em relação a ${formatCompetencia(kpiAnterior.competencia)} (${formatBRLCompact(kpiAnterior.total_vencimentos)}).`,
        detalhe: diff > 8 ? 'Crescimento expressivo — verifique retroativos ou incorporações salariais.' : undefined,
      });
    }
  }

  // ── Insight 3: Variação vs. mesmo mês do ano anterior ──────
  if (kpiMesmoMesAnoAnterior) {
    const diff = varPct(kpiAtual.total_vencimentos, kpiMesmoMesAnoAnterior.total_vencimentos);
    if (diff !== null && Math.abs(diff) >= 1) {
      insights.push({
        id: 'var_ano_anterior',
        tipo: diff > 15 ? 'warning' : 'success',
        icone: '🗓️',
        texto: `Comparando com ${formatCompetencia(kpiMesmoMesAnoAnterior.competencia)}: crescimento de ${sinal(diff)}${diff.toFixed(1)}% na folha (${formatBRLCompact(kpiMesmoMesAnoAnterior.total_vencimentos)} → ${formatBRLCompact(kpiAtual.total_vencimentos)}).`,
      });
    }
  }

  // ── Insight 4: Secretaria dominante ─────────────────────────
  if (custoSecretaria.length > 0) {
    // Agrupa por secretaria
    const mapSec = new Map<string, { nome: string; venc: number }>();
    for (const s of custoSecretaria) {
      const prev = mapSec.get(s.codigo_secretaria) ?? { nome: s.nome_secretaria, venc: 0 };
      mapSec.set(s.codigo_secretaria, { nome: prev.nome, venc: prev.venc + s.total_vencimentos });
    }
    const sorted = [...mapSec.values()].sort((a, b) => b.venc - a.venc);
    const totalVenc = sorted.reduce((s, r) => s + r.venc, 0);
    const top = sorted[0];
    if (top && totalVenc > 0) {
      const participacao = (top.venc / totalVenc) * 100;
      if (participacao >= 30) {
        insights.push({
          id: 'secretaria_dominante',
          tipo: participacao > 60 ? 'warning' : 'info',
          icone: '🏛️',
          texto: `${top.nome} concentrou ${pct(top.venc, totalVenc)} dos vencimentos do período (${formatBRLCompact(top.venc)}).`,
          detalhe: participacao > 60 ? 'Alta concentração orçamentária em uma única secretaria.' : undefined,
        });
      }
    }
  }

  // ── Insight 5: Encargos patronais / vencimentos ─────────────
  if (kpiAtual.total_encargos_patronais > 0 && kpiAtual.total_vencimentos > 0) {
    const ratio = (kpiAtual.total_encargos_patronais / kpiAtual.total_vencimentos) * 100;
    insights.push({
      id: 'encargos_ratio',
      tipo: ratio > 9 ? 'warning' : 'info',
      icone: '⚖️',
      texto: `Encargos patronais representaram ${ratio.toFixed(1)}% dos vencimentos (${formatBRLCompact(kpiAtual.total_encargos_patronais)}).`,
      detalhe: ratio > 9 ? 'Proporção acima do esperado para o RGPS municipal (8%).' : undefined,
    });
  }

  // ── Insight 6: Categoria principal ──────────────────────────
  const vencCat = custoCategoria.filter((c) => c.tipo_movimento === 'VENCIMENTO');
  if (vencCat.length > 0) {
    const mapCat = new Map<string, number>();
    for (const c of vencCat) mapCat.set(c.categoria, (mapCat.get(c.categoria) ?? 0) + c.total_valor);
    const sortedCat = [...mapCat.entries()].sort((a, b) => b[1] - a[1]);
    const totalCat = sortedCat.reduce((s, [, v]) => s + v, 0);
    const [topCat, topVal] = sortedCat[0] ?? [];
    if (topCat && totalCat > 0) {
      const participacao = (topVal / totalCat) * 100;
      if (participacao < 95) { // evita ruído se só há salário base
        insights.push({
          id: 'categoria_principal',
          tipo: 'info',
          icone: '📊',
          texto: `${formatCategoria(topCat)} foi a principal categoria de vencimento: ${pct(topVal, totalCat)} do total (${formatBRLCompact(topVal)}).`,
        });
      }
    }
  }

  return insights.slice(0, 5);
}
