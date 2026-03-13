import type { Filtros, SecretariaOpcao } from '../../types';
import { formatCompetencia } from '../../utils/formatters';
import styles from './FilterBar.module.css';

interface Props {
  filtros: Filtros;
  anosDisponiveis: number[];
  competenciasDisponiveis: string[];
  secretariasDisponiveis: SecretariaOpcao[];
  onAnoChange: (ano: number | null) => void;
  onCompetenciaChange: (comp: string | null) => void;
  onSecretariaChange: (cod: string | null) => void;
  onResetar: () => void;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  children: React.ReactNode;
}

function SelectField({ label, value, onChange, disabled, children }: SelectFieldProps) {
  return (
    <label className={`${styles.field} ${disabled ? styles.fieldDisabled : ''}`}>
      <span className={styles.label}>{label}</span>
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {children}
      </select>
    </label>
  );
}

export function FilterBar({ filtros, anosDisponiveis, competenciasDisponiveis, secretariasDisponiveis, onAnoChange, onCompetenciaChange, onSecretariaChange, onResetar }: Props) {
  const temFiltroAtivo = !!(filtros.ano || filtros.competencia || filtros.secretaria);

  return (
    <div className={styles.bar}>
      <div className={styles.left}>
        <span className={styles.barTitle}>Filtros</span>
        <div className={styles.filters}>

          <SelectField
            label="Ano"
            value={filtros.ano?.toString() ?? ''}
            onChange={(v) => onAnoChange(v ? Number(v) : null)}
          >
            <option value="">Todos os anos</option>
            {anosDisponiveis.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </SelectField>

          <SelectField
            label="Competência"
            value={filtros.competencia ?? ''}
            onChange={(v) => onCompetenciaChange(v || null)}
            disabled={competenciasDisponiveis.length === 0}
          >
            <option value="">Todas as competências</option>
            {competenciasDisponiveis.map((c) => (
              <option key={c} value={c}>{formatCompetencia(c)}</option>
            ))}
          </SelectField>

          <SelectField
            label="Secretaria"
            value={filtros.secretaria ?? ''}
            onChange={(v) => onSecretariaChange(v || null)}
          >
            <option value="">Todas as secretarias</option>
            {secretariasDisponiveis.map((s) => (
              <option key={s.codigo_secretaria} value={s.codigo_secretaria}>
                {s.nome_secretaria}
              </option>
            ))}
          </SelectField>

        </div>
      </div>

      {temFiltroAtivo && (
        <button className={styles.resetBtn} onClick={onResetar} title="Limpar todos os filtros">
          ✕ Limpar
        </button>
      )}
    </div>
  );
}
