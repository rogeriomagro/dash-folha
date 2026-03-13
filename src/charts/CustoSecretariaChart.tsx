import ReactECharts from 'echarts-for-react';
import type { CustoTotalPorSecretaria } from '../types';
import { formatBRL, formatBRLCompact } from '../utils/formatters';
import { EmptyState } from '../components/states/EmptyState';
import styles from './Chart.module.css';

interface Props {
  data: CustoTotalPorSecretaria[];
}

function agruparPorSecretaria(data: CustoTotalPorSecretaria[]) {
  const map = new Map<string, { nome: string; venc: number; liquido: number }>();
  for (const d of data) {
    const prev = map.get(d.codigo_secretaria) ?? { nome: d.nome_secretaria, venc: 0, liquido: 0 };
    map.set(d.codigo_secretaria, {
      nome: prev.nome,
      venc: prev.venc + d.total_vencimentos,
      liquido: prev.liquido + (d.total_vencimentos - d.total_descontos),
    });
  }
  return [...map.values()]
    .sort((a, b) => b.venc - a.venc)
    .slice(0, 10);
}

function abreviar(nome: string): string {
  return nome
    .replace(/^SEC(?:\.|RETARIA)?\s+(?:MUNICIPAL\s+)?(?:DE|DA|DO)\s+/i, '')
    .replace(/^SEC\.\s*/i, '');
}

export function CustoSecretariaChart({ data }: Props) {
  if (data.length === 0) return <EmptyState />;

  const agrupado = agruparPorSecretaria(data);
  const nomes = agrupado.map((s) => abreviar(s.nome));

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'var(--color-surface-2)',
      borderColor: 'var(--color-border)',
      textStyle: { color: 'var(--color-text)', fontSize: 12 },
      formatter: (params: { seriesName: string; value: number; axisValue: string }[]) => {
        const header = `<strong style="color:var(--color-text)">${params[0]?.axisValue ?? ''}</strong>`;
        const lines = params.map((p) => {
          const color = p.seriesName === 'Vencimentos' ? '#4f8ef7' : '#34d399';
          return `<div style="margin-top:2px"><span style="color:${color}">●</span> ${p.seriesName}: <strong>${formatBRL(p.value)}</strong></div>`;
        });
        return `<div style="padding:4px 2px">${header}${lines.join('')}</div>`;
      },
    },
    legend: {
      data: ['Vencimentos', 'Líquido'],
      textStyle: { color: 'var(--color-text-muted)', fontSize: 12 },
      top: 0,
    },
    grid: { left: '2%', right: '5%', bottom: '3%', top: '44px', containLabel: true },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: 'var(--color-text-muted)',
        fontSize: 11,
        formatter: (v: number) => formatBRLCompact(v),
      },
      splitLine: { lineStyle: { color: 'var(--color-border)', type: 'dashed' } },
    },
    yAxis: {
      type: 'category',
      data: nomes,
      axisLabel: { color: 'var(--color-text-muted)', fontSize: 11 },
      axisLine: { lineStyle: { color: 'var(--color-border)' } },
      axisTick: { show: false },
    },
    series: [
      {
        name: 'Vencimentos',
        type: 'bar',
        data: agrupado.map((s) => s.venc),
        itemStyle: { color: '#4f8ef7', borderRadius: [0, 4, 4, 0] },
        barMaxWidth: 24,
      },
      {
        name: 'Líquido',
        type: 'bar',
        data: agrupado.map((s) => s.liquido),
        itemStyle: { color: '#34d399', borderRadius: [0, 4, 4, 0] },
        barMaxWidth: 24,
      },
    ],
  };

  return (
    <div className={styles.wrapper}>
      <ReactECharts option={option} style={{ height: '380px', width: '100%' }} />
    </div>
  );
}
