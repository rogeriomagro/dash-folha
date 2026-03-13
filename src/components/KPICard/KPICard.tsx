import type { FolhaTotalPorMes } from '../../types';
import { formatBRLCompact, formatVariacao, formatCompetencia, formatNumero } from '../../utils/formatters';
import styles from './KPICard.module.css';

interface KPICardProps {
  title: string;
  value: string;
  competencia?: string;
  valorNumerico?: number;
  anterior?: number;
  anteriorLabel?: string;
  anoAnterior?: number;
  anoAnteriorLabel?: string;
  color?: 'default' | 'success' | 'danger' | 'warning';
}

function Variacao({ atual, anterior, label }: { atual: number; anterior: number | undefined; label: string }) {
  const v = formatVariacao(atual, anterior);
  if (!v) return null;
  return (
    <span className={`${styles.variacao} ${v.positivo ? styles.varUp : styles.varDown}`}>
      {v.positivo ? '▲' : '▼'} {v.texto}
      <span className={styles.varLabel}> {label}</span>
    </span>
  );
}

export function KPICard({ title, value, competencia, valorNumerico, anterior, anteriorLabel, anoAnterior, anoAnteriorLabel, color = 'default' }: KPICardProps) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <span className={styles.title}>{title}</span>
      <span className={styles.value}>{value}</span>
      {competencia && <span className={styles.competencia}>{formatCompetencia(competencia)}</span>}
      {valorNumerico !== undefined && (anterior !== undefined || anoAnterior !== undefined) && (
        <div className={styles.comparativos}>
          {anterior !== undefined && (
            <Variacao atual={valorNumerico} anterior={anterior} label={anteriorLabel ?? 'mês ant.'} />
          )}
          {anoAnterior !== undefined && (
            <Variacao atual={valorNumerico} anterior={anoAnterior} label={anoAnteriorLabel ?? 'ano ant.'} />
          )}
        </div>
      )}
    </div>
  );
}

// ── Variante para métricas de folha ──────────────────────────

interface KPIFolhaProps {
  title: string;
  campo: keyof Pick<FolhaTotalPorMes,
    'total_vencimentos' | 'total_descontos' | 'total_encargos_patronais' | 'total_liquido' | 'qtd_servidores'
  >;
  kpiAtual: FolhaTotalPorMes | null;
  kpiAnterior: FolhaTotalPorMes | null;
  kpiAnoAnterior: FolhaTotalPorMes | null;
  color?: KPICardProps['color'];
  isCurrency?: boolean;
}

export function KPIFolha({ title, campo, kpiAtual, kpiAnterior, kpiAnoAnterior, color, isCurrency = true }: KPIFolhaProps) {
  const valor = kpiAtual ? (kpiAtual[campo] as number) : undefined;
  const formatted = valor !== undefined
    ? (isCurrency ? formatBRLCompact(valor) : formatNumero(valor))
    : '—';

  return (
    <KPICard
      title={title}
      value={formatted}
      competencia={kpiAtual?.competencia}
      valorNumerico={valor}
      anterior={kpiAnterior ? (kpiAnterior[campo] as number) : undefined}
      anoAnterior={kpiAnoAnterior ? (kpiAnoAnterior[campo] as number) : undefined}
      color={color}
    />
  );
}
