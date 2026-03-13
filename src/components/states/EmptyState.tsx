import styles from './States.module.css';

interface Props {
  message?: string;
}

export function EmptyState({ message = 'Nenhum dado para os filtros selecionados.' }: Props) {
  return (
    <div className={styles.container}>
      <span className={styles.icon} aria-hidden="true">📭</span>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
