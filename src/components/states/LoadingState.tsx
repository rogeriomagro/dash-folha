import styles from './States.module.css';

interface Props {
  message?: string;
}

export function LoadingState({ message = 'Carregando dados...' }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} aria-hidden="true" />
      <p className={styles.message}>{message}</p>
    </div>
  );
}
