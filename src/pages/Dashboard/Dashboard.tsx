import { useFilters } from '../../hooks/useFilters';
import { useDashboardData } from '../../hooks/useDashboardData';
import { computeInsights } from '../../utils/insights';
import { FilterBar } from '../../components/FilterBar/FilterBar';
import { KPIFolha } from '../../components/KPICard/KPICard';
import { InsightPanel } from '../../components/InsightPanel/InsightPanel';
import { DataTable } from '../../components/DataTable/DataTable';
import { EvolucaoMensalChart } from '../../charts/EvolucaoMensalChart';
import { CustoSecretariaChart } from '../../charts/CustoSecretariaChart';
import { CustoCategoriaChart } from '../../charts/CustoCategoriaChart';
import { LoadingState } from '../../components/states/LoadingState';
import { ErrorState } from '../../components/states/ErrorState';
import styles from './Dashboard.module.css';

export function Dashboard() {
  const { filtros, setAno, setCompetencia, setSecretaria, resetar } = useFilters();
  const { data, loading, error } = useDashboardData(filtros);

  const insights = data ? computeInsights(data) : [];

  return (
    <div className={styles.page}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.title}>Folha de Pagamento</h1>
            <p className={styles.subtitle}>Prefeitura Municipal de Espera Feliz — MG</p>
          </div>
          {import.meta.env.VITE_USE_MOCK === 'true' && (
            <span className={styles.mockBadge}>MOCK</span>
          )}
        </div>
      </header>

      <main className={styles.main}>
        {/* ── Filtros ────────────────────────────────────────────── */}
        <section className={styles.section}>
          <FilterBar
            filtros={filtros}
            anosDisponiveis={data?.anosDisponiveis ?? []}
            competenciasDisponiveis={data?.competenciasDisponiveis ?? []}
            secretariasDisponiveis={data?.secretariasDisponiveis ?? []}
            onAnoChange={setAno}
            onCompetenciaChange={setCompetencia}
            onSecretariaChange={setSecretaria}
            onResetar={resetar}
          />
        </section>

        {loading && <LoadingState />}
        {!loading && error && <ErrorState message={error} />}

        {!loading && !error && (
          <>
            {/* ── KPIs ───────────────────────────────────────────── */}
            <section className={styles.kpiGrid}>
              <KPIFolha
                title="Total de Vencimentos"
                campo="total_vencimentos"
                kpiAtual={data?.kpiAtual ?? null}
                kpiAnterior={data?.kpiAnterior ?? null}
                kpiAnoAnterior={data?.kpiMesmoMesAnoAnterior ?? null}
                color="default"
              />
              <KPIFolha
                title="Folha Líquida"
                campo="total_liquido"
                kpiAtual={data?.kpiAtual ?? null}
                kpiAnterior={data?.kpiAnterior ?? null}
                kpiAnoAnterior={data?.kpiMesmoMesAnoAnterior ?? null}
                color="success"
              />
              <KPIFolha
                title="Total de Descontos"
                campo="total_descontos"
                kpiAtual={data?.kpiAtual ?? null}
                kpiAnterior={data?.kpiAnterior ?? null}
                kpiAnoAnterior={data?.kpiMesmoMesAnoAnterior ?? null}
                color="danger"
              />
              <KPIFolha
                title="Encargos Patronais"
                campo="total_encargos_patronais"
                kpiAtual={data?.kpiAtual ?? null}
                kpiAnterior={data?.kpiAnterior ?? null}
                kpiAnoAnterior={data?.kpiMesmoMesAnoAnterior ?? null}
                color="warning"
              />
              <KPIFolha
                title="Servidores Ativos"
                campo="qtd_servidores"
                kpiAtual={data?.kpiAtual ?? null}
                kpiAnterior={data?.kpiAnterior ?? null}
                kpiAnoAnterior={data?.kpiMesmoMesAnoAnterior ?? null}
                isCurrency={false}
              />
            </section>

            {/* ── Insights ───────────────────────────────────────── */}
            {insights.length > 0 && (
              <section className={styles.section}>
                <InsightPanel insights={insights} />
              </section>
            )}

            {/* ── Evolução Mensal ────────────────────────────────── */}
            <section className={styles.section}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Evolução Mensal da Folha</h2>
                <EvolucaoMensalChart data={data?.evolucaoMensal ?? []} />
              </div>
            </section>

            {/* ── Gráficos lado a lado ───────────────────────────── */}
            <section className={styles.chartGrid}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Custo por Secretaria</h2>
                <CustoSecretariaChart data={data?.custoSecretaria ?? []} />
              </div>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Distribuição por Categoria</h2>
                <CustoCategoriaChart data={data?.custoCategoria ?? []} />
              </div>
            </section>

            {/* ── Tabela analítica ───────────────────────────────── */}
            <section className={styles.section}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Resumo por Secretaria</h2>
                <DataTable data={data?.custoSecretaria ?? []} />
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
