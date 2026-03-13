import ReactECharts from 'echarts-for-react';
import type { FolhaTotalPorMes } from '../types';
import { formatBRL, formatBRLCompact, formatCompetencia, formatNumero } from '../utils/formatters';
import { EmptyState } from '../components/states/EmptyState';
import styles from './Chart.module.css';

interface Props {
  data: FolhaTotalPorMes[];
}

export function EvolucaoMensalChart({ data }: Props) {
  if (data.length === 0) return <EmptyState />;

  const labels = data.map((d) => formatCompetencia(d.competencia));

  // Barras do 13º salário recebem cor amarela; demais ficam azul
  const barColors = data.map((d) =>
    d.mes === 13
      ? { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#fbbf24' }, { offset: 1, color: '#d97706' }] }
      : { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#4f8ef7' }, { offset: 1, color: '#3b6fd4' }] }
  );

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'var(--color-surface-2)',
      borderColor: 'var(--color-border)',
      textStyle: { color: 'var(--color-text)', fontSize: 12 },
      formatter: (params: { axisIndex: number; axisValue: string; dataIndex: number; seriesName: string; value: number }[]) => {
        const idx = params[0]?.dataIndex ?? 0;
        const d = data[idx];
        const header = `<strong style="color:var(--color-text)">${params[0]?.axisValue ?? ''}</strong>`;
        const srv = d ? `<div style="color:var(--color-text-muted);margin-top:4px">Servidores: ${formatNumero(d.qtd_servidores)}</div>` : '';
        const lines = params.map((p) => {
          const color = p.seriesName === 'Vencimentos' ? '#4f8ef7' : '#34d399';
          return `<div style="margin-top:2px"><span style="color:${color}">●</span> ${p.seriesName}: <strong>${formatBRL(p.value)}</strong></div>`;
        });
        return `<div style="padding:4px 2px">${header}${lines.join('')}${srv}</div>`;
      },
    },
    legend: {
      data: ['Vencimentos', 'Líquido'],
      textStyle: { color: 'var(--color-text-muted)', fontSize: 12 },
      top: 0,
      right: 0,
    },
    grid: { left: '2%', right: '2%', bottom: '10%', top: '44px', containLabel: true },
    xAxis: {
      type: 'category',
      data: labels,
      axisLabel: {
        color: 'var(--color-text-muted)',
        fontSize: 11,
        rotate: data.length > 8 ? 30 : 0,
        formatter: (val: string, idx: number) =>
          data[idx]?.mes === 13 ? `{yellow|${val}}` : val,
        rich: { yellow: { color: '#fbbf24', fontWeight: 700 } },
      },
      axisLine: { lineStyle: { color: 'var(--color-border)' } },
      axisTick: { lineStyle: { color: 'var(--color-border)' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: 'var(--color-text-muted)',
        fontSize: 11,
        formatter: (v: number) => formatBRLCompact(v),
      },
      splitLine: { lineStyle: { color: 'var(--color-border)', type: 'dashed' } },
    },
    series: [
      {
        name: 'Vencimentos',
        type: 'bar',
        data: data.map((d, i) => ({ value: d.total_vencimentos, itemStyle: { color: barColors[i] } })),
        barMaxWidth: 40,
        itemStyle: { borderRadius: [4, 4, 0, 0] },
      },
      {
        name: 'Líquido',
        type: 'line',
        data: data.map((d) => d.total_liquido),
        smooth: true,
        lineStyle: { color: '#34d399', width: 2 },
        itemStyle: { color: '#34d399' },
        symbol: 'circle',
        symbolSize: 5,
        z: 10,
      },
    ],
  };

  const has13 = data.some((d) => d.mes === 13);

  return (
    <div className={styles.wrapper}>
      <ReactECharts option={option} style={{ height: '320px', width: '100%' }} />
      {has13 && (
        <p className={styles.legendNote}>
          <span className={styles.legendDot13} /> Barras amarelas = 13º salário
        </p>
      )}
    </div>
  );
}
