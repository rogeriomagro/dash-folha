import type { Insight } from '../../types';
import styles from './InsightPanel.module.css';

interface Props {
  insights: Insight[];
}

const TIPO_CLASS: Record<string, string> = {
  info:    'info',
  success: 'success',
  warning: 'warning',
  danger:  'danger',
};

export function InsightPanel({ insights }: Props) {
  if (insights.length === 0) return null;

  return (
    <section className={styles.panel} aria-label="Insights automáticos">
      <div className={styles.header}>
        <span className={styles.headerIcon}>💡</span>
        <span className={styles.headerTitle}>Insights do Período</span>
        <span className={styles.headerCount}>{insights.length}</span>
      </div>
      <ul className={styles.list}>
        {insights.map((ins) => (
          <li key={ins.id} className={`${styles.item} ${styles[TIPO_CLASS[ins.tipo]]}`}>
            <span className={styles.icone} aria-hidden="true">{ins.icone}</span>
            <div className={styles.content}>
              <p className={styles.texto}>{ins.texto}</p>
              {ins.detalhe && <p className={styles.detalhe}>{ins.detalhe}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
