import ReactECharts from 'echarts-for-react';
import type { CustoTotalPorCategoria } from '../types';
import { formatBRL, formatBRLCompact, formatCategoria } from '../utils/formatters';
import { EmptyState } from '../components/states/EmptyState';
import styles from './Chart.module.css';

interface Props {
  data: CustoTotalPorCategoria[];
}

const PALETTE = [
  '#4f8ef7', '#34d399', '#fbbf24', '#f87171', '#a78bfa',
  '#38bdf8', '#fb923c', '#4ade80', '#e879f9', '#94a3b8',
];

const TOP_N = 5;

export function CustoCategoriaChart({ data }: Props) {
  const vencimentos = data.filter((d) => d.tipo_movimento === 'VENCIMENTO');
  if (vencimentos.length === 0) return <EmptyState />;

  // Agrupar por categoria somando todos os meses
  const map = new Map<string, number>();
  for (const d of vencimentos) {
    map.set(d.categoria, (map.get(d.categoria) ?? 0) + d.total_valor);
  }
  const sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);

  // Top N + "Outros" agrupado
  const top = sorted.slice(0, TOP_N);
  const outros = sorted.slice(TOP_N);
  const outrosTotal = outros.reduce((s, [, v]) => s + v, 0);

  const chartData = [
    ...top.map(([cat, val], i) => ({
      name: formatCategoria(cat),
      value: val,
      itemStyle: { color: PALETTE[i % PALETTE.length] },
    })),
    ...(outrosTotal > 0
      ? [{ name: 'Outros', value: outrosTotal, itemStyle: { color: '#475569' } }]
      : []),
  ];

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'var(--color-surface-2)',
      borderColor: 'var(--color-border)',
      textStyle: { color: 'var(--color-text)', fontSize: 12 },
      formatter: (p: { name: string; value: number; percent: number }) =>
        `<strong>${p.name}</strong><br/>${formatBRL(p.value)}<br/>${p.percent.toFixed(1)}% do total`,
    },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'middle',
      textStyle: { color: 'var(--color-text-muted)', fontSize: 11 },
      formatter: (name: string) => {
        const item = chartData.find((d) => d.name === name);
        return item ? `${name}  ${formatBRLCompact(item.value)}` : name;
      },
    },
    series: [
      {
        name: 'Vencimentos',
        type: 'pie',
        radius: ['40%', '68%'],
        center: ['36%', '50%'],
        avoidLabelOverlap: false,
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 13,
            fontWeight: 'bold',
            color: 'var(--color-text)',
            formatter: (p: { name: string; percent: number }) => `${p.name}\n${p.percent.toFixed(1)}%`,
          },
          itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.5)' },
        },
        data: chartData,
      },
    ],
  };

  return (
    <div className={styles.wrapper}>
      <ReactECharts option={option} style={{ height: '360px', width: '100%' }} />
    </div>
  );
}
