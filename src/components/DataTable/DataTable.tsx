import { useState } from 'react';
import type { CustoTotalPorSecretaria } from '../../types';
import { formatBRL, formatNumero, formatPorcentagem } from '../../utils/formatters';
import { EmptyState } from '../states/EmptyState';
import styles from './DataTable.module.css';

interface Props {
  data: CustoTotalPorSecretaria[];
}

type SortKey = 'nome' | 'venc' | 'desc' | 'encargos' | 'liquido' | 'servidores' | 'pct';

interface Row {
  nome: string;
  venc: number;
  desc: number;
  encargos: number;
  liquido: number;
  servidores: number;
  pct: number;
}

function agrupar(data: CustoTotalPorSecretaria[]): Row[] {
  const map = new Map<string, { nome: string; venc: number; desc: number; encargos: number; srv: number }>();
  for (const d of data) {
    const prev = map.get(d.codigo_secretaria) ?? { nome: d.nome_secretaria, venc: 0, desc: 0, encargos: 0, srv: 0 };
    map.set(d.codigo_secretaria, {
      nome: prev.nome,
      venc: prev.venc + d.total_vencimentos,
      desc: prev.desc + d.total_descontos,
      encargos: prev.encargos + d.total_encargos_patronais,
      srv: Math.max(prev.srv, d.qtd_servidores),
    });
  }
  const rows = [...map.values()];
  const totalVenc = rows.reduce((s, r) => s + r.venc, 0);
  return rows.map((r) => ({
    nome: r.nome,
    venc: r.venc,
    desc: r.desc,
    encargos: r.encargos,
    liquido: r.venc - r.desc,
    servidores: r.srv,
    pct: totalVenc > 0 ? r.venc / totalVenc : 0,
  }));
}

export function DataTable({ data }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('venc');
  const [sortAsc, setSortAsc] = useState(false);

  if (data.length === 0) return <EmptyState />;

  const rows = agrupar(data).sort((a, b) => {
    const va = a[sortKey] as number | string;
    const vb = b[sortKey] as number | string;
    if (typeof va === 'string') return sortAsc ? va.localeCompare(vb as string) : (vb as string).localeCompare(va);
    return sortAsc ? (va as number) - (vb as number) : (vb as number) - (va as number);
  });

  const totalVenc = rows.reduce((s, r) => s + r.venc, 0);
  const totalDesc = rows.reduce((s, r) => s + r.desc, 0);
  const totalEnc  = rows.reduce((s, r) => s + r.encargos, 0);
  const totalLiq  = rows.reduce((s, r) => s + r.liquido, 0);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortAsc((p) => !p);
    else { setSortKey(key); setSortAsc(false); }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (k !== sortKey) return <span className={styles.sortNeutral}>⇅</span>;
    return <span className={styles.sortActive}>{sortAsc ? '↑' : '↓'}</span>;
  }

  function Th({ label, k, align = 'right' }: { label: string; k: SortKey; align?: string }) {
    return (
      <th
        className={`${styles.th} ${align === 'left' ? styles.thLeft : styles.thRight} ${sortKey === k ? styles.thActive : ''}`}
        onClick={() => toggleSort(k)}
      >
        {label} <SortIcon k={k} />
      </th>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <Th label="Secretaria"        k="nome"       align="left" />
            <Th label="Part. %" k="pct" />
            <Th label="Vencimentos"       k="venc" />
            <Th label="Descontos"         k="desc" />
            <Th label="Encargos Patron."  k="encargos" />
            <Th label="Líquido"           k="liquido" />
            <Th label="Servidores"        k="servidores" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.nome} className={styles.row}>
              <td className={styles.nome}>
                <div className={styles.nomeBar}>
                  <span>{r.nome}</span>
                  <div className={styles.bar} style={{ width: `${(r.pct * 100).toFixed(1)}%` }} />
                </div>
              </td>
              <td className={styles.pct}>{formatPorcentagem(r.pct)}</td>
              <td className={styles.num}>{formatBRL(r.venc)}</td>
              <td className={`${styles.num} ${styles.desc}`}>{formatBRL(r.desc)}</td>
              <td className={styles.num}>{formatBRL(r.encargos)}</td>
              <td className={`${styles.num} ${styles.liquido}`}>{formatBRL(r.liquido)}</td>
              <td className={styles.num}>{formatNumero(r.servidores)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className={styles.total}>
            <td className={styles.nome}>Total</td>
            <td className={styles.pct}>100%</td>
            <td className={styles.num}>{formatBRL(totalVenc)}</td>
            <td className={`${styles.num} ${styles.desc}`}>{formatBRL(totalDesc)}</td>
            <td className={styles.num}>{formatBRL(totalEnc)}</td>
            <td className={`${styles.num} ${styles.liquido}`}>{formatBRL(totalLiq)}</td>
            <td className={styles.num}>—</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
