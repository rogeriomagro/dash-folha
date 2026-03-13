/**
 * Dados mock que espelham exatamente os schemas das views do Supabase.
 * Substituir por dados reais sem alterar nenhum componente — apenas api.ts.
 */

import type {
  FolhaTotalPorMes,
  CustoTotalPorSecretaria,
  CustoTotalPorCategoria,
  SecretariaOpcao,
} from '../types';

export const MOCK_EVOLUCAO_MENSAL: FolhaTotalPorMes[] = [
  { competencia: '01/2023', ano: 2023, mes: 1,  total_vencimentos: 3005182, total_descontos: 612000, total_encargos_patronais: 180000, total_liquido: 2393182, qtd_servidores: 1023 },
  { competencia: '02/2023', ano: 2023, mes: 2,  total_vencimentos: 3100000, total_descontos: 625000, total_encargos_patronais: 185000, total_liquido: 2475000, qtd_servidores: 972  },
  { competencia: '03/2023', ano: 2023, mes: 3,  total_vencimentos: 3080000, total_descontos: 618000, total_encargos_patronais: 182000, total_liquido: 2462000, qtd_servidores: 974  },
  { competencia: '04/2023', ano: 2023, mes: 4,  total_vencimentos: 3120000, total_descontos: 620000, total_encargos_patronais: 183000, total_liquido: 2500000, qtd_servidores: 972  },
  { competencia: '05/2023', ano: 2023, mes: 5,  total_vencimentos: 3090000, total_descontos: 615000, total_encargos_patronais: 181000, total_liquido: 2475000, qtd_servidores: 969  },
  { competencia: '06/2023', ano: 2023, mes: 6,  total_vencimentos: 3110000, total_descontos: 622000, total_encargos_patronais: 184000, total_liquido: 2488000, qtd_servidores: 967  },
  { competencia: '07/2023', ano: 2023, mes: 7,  total_vencimentos: 3050000, total_descontos: 610000, total_encargos_patronais: 179000, total_liquido: 2440000, qtd_servidores: 956  },
  { competencia: '08/2023', ano: 2023, mes: 8,  total_vencimentos: 3070000, total_descontos: 614000, total_encargos_patronais: 180000, total_liquido: 2456000, qtd_servidores: 976  },
  { competencia: '09/2023', ano: 2023, mes: 9,  total_vencimentos: 3060000, total_descontos: 611000, total_encargos_patronais: 179000, total_liquido: 2449000, qtd_servidores: 957  },
  { competencia: '10/2023', ano: 2023, mes: 10, total_vencimentos: 3045000, total_descontos: 609000, total_encargos_patronais: 178000, total_liquido: 2436000, qtd_servidores: 954  },
  { competencia: '11/2023', ano: 2023, mes: 11, total_vencimentos: 3130000, total_descontos: 627000, total_encargos_patronais: 185000, total_liquido: 2503000, qtd_servidores: 952  },
  { competencia: '12/2023', ano: 2023, mes: 12, total_vencimentos: 3020000, total_descontos: 604000, total_encargos_patronais: 177000, total_liquido: 2416000, qtd_servidores: 944  },
  { competencia: '13/2023', ano: 2023, mes: 13, total_vencimentos: 2950000, total_descontos: 472000, total_encargos_patronais: 177000, total_liquido: 2478000, qtd_servidores: 953  },
  { competencia: '01/2024', ano: 2024, mes: 1,  total_vencimentos: 3150000, total_descontos: 630000, total_encargos_patronais: 189000, total_liquido: 2520000, qtd_servidores: 837  },
  { competencia: '02/2024', ano: 2024, mes: 2,  total_vencimentos: 3200000, total_descontos: 641000, total_encargos_patronais: 192000, total_liquido: 2559000, qtd_servidores: 946  },
  { competencia: '03/2024', ano: 2024, mes: 3,  total_vencimentos: 3180000, total_descontos: 636000, total_encargos_patronais: 190000, total_liquido: 2544000, qtd_servidores: 960  },
  { competencia: '04/2024', ano: 2024, mes: 4,  total_vencimentos: 3250000, total_descontos: 650000, total_encargos_patronais: 195000, total_liquido: 2600000, qtd_servidores: 958  },
  { competencia: '05/2024', ano: 2024, mes: 5,  total_vencimentos: 3300000, total_descontos: 660000, total_encargos_patronais: 198000, total_liquido: 2640000, qtd_servidores: 963  },
  { competencia: '06/2024', ano: 2024, mes: 6,  total_vencimentos: 3270000, total_descontos: 655000, total_encargos_patronais: 196000, total_liquido: 2615000, qtd_servidores: 960  },
  { competencia: '07/2024', ano: 2024, mes: 7,  total_vencimentos: 3450000, total_descontos: 693000, total_encargos_patronais: 207000, total_liquido: 2757000, qtd_servidores: 1074 },
  { competencia: '08/2024', ano: 2024, mes: 8,  total_vencimentos: 3380000, total_descontos: 678000, total_encargos_patronais: 203000, total_liquido: 2702000, qtd_servidores: 1005 },
  { competencia: '09/2024', ano: 2024, mes: 9,  total_vencimentos: 3400000, total_descontos: 682000, total_encargos_patronais: 204000, total_liquido: 2718000, qtd_servidores: 1007 },
  { competencia: '10/2024', ano: 2024, mes: 10, total_vencimentos: 3350000, total_descontos: 671000, total_encargos_patronais: 201000, total_liquido: 2679000, qtd_servidores: 1001 },
  { competencia: '11/2024', ano: 2024, mes: 11, total_vencimentos: 3420000, total_descontos: 685000, total_encargos_patronais: 205000, total_liquido: 2735000, qtd_servidores: 1009 },
  { competencia: '12/2024', ano: 2024, mes: 12, total_vencimentos: 3500000, total_descontos: 700000, total_encargos_patronais: 210000, total_liquido: 2800000, qtd_servidores: 992  },
  { competencia: '13/2024', ano: 2024, mes: 13, total_vencimentos: 3100000, total_descontos: 496000, total_encargos_patronais: 186000, total_liquido: 2604000, qtd_servidores: 954  },
  { competencia: '01/2025', ano: 2025, mes: 1,  total_vencimentos: 3480000, total_descontos: 697000, total_encargos_patronais: 209000, total_liquido: 2783000, qtd_servidores: 916  },
  { competencia: '02/2025', ano: 2025, mes: 2,  total_vencimentos: 3510000, total_descontos: 703000, total_encargos_patronais: 210000, total_liquido: 2807000, qtd_servidores: 988  },
  { competencia: '03/2025', ano: 2025, mes: 3,  total_vencimentos: 3530000, total_descontos: 707000, total_encargos_patronais: 212000, total_liquido: 2823000, qtd_servidores: 1008 },
  { competencia: '04/2025', ano: 2025, mes: 4,  total_vencimentos: 3490000, total_descontos: 699000, total_encargos_patronais: 209000, total_liquido: 2791000, qtd_servidores: 1000 },
  { competencia: '05/2025', ano: 2025, mes: 5,  total_vencimentos: 3460000, total_descontos: 693000, total_encargos_patronais: 207000, total_liquido: 2767000, qtd_servidores: 1008 },
  { competencia: '06/2025', ano: 2025, mes: 6,  total_vencimentos: 3520000, total_descontos: 705000, total_encargos_patronais: 211000, total_liquido: 2815000, qtd_servidores: 1006 },
  { competencia: '07/2025', ano: 2025, mes: 7,  total_vencimentos: 3500000, total_descontos: 701000, total_encargos_patronais: 210000, total_liquido: 2799000, qtd_servidores: 999  },
  { competencia: '08/2025', ano: 2025, mes: 8,  total_vencimentos: 3480000, total_descontos: 697000, total_encargos_patronais: 209000, total_liquido: 2783000, qtd_servidores: 1019 },
  { competencia: '09/2025', ano: 2025, mes: 9,  total_vencimentos: 3440000, total_descontos: 689000, total_encargos_patronais: 206000, total_liquido: 2751000, qtd_servidores: 1002 },
  { competencia: '10/2025', ano: 2025, mes: 10, total_vencimentos: 3460000, total_descontos: 693000, total_encargos_patronais: 207000, total_liquido: 2767000, qtd_servidores: 1001 },
  { competencia: '11/2025', ano: 2025, mes: 11, total_vencimentos: 3490000, total_descontos: 699000, total_encargos_patronais: 209000, total_liquido: 2791000, qtd_servidores: 996  },
  { competencia: '12/2025', ano: 2025, mes: 12, total_vencimentos: 3550000, total_descontos: 711000, total_encargos_patronais: 213000, total_liquido: 2839000, qtd_servidores: 994  },
  { competencia: '13/2025', ano: 2025, mes: 13, total_vencimentos: 3200000, total_descontos: 512000, total_encargos_patronais: 192000, total_liquido: 2688000, qtd_servidores: 1003 },
  { competencia: '01/2026', ano: 2026, mes: 1,  total_vencimentos: 3594958, total_descontos: 721000, total_encargos_patronais: 215000, total_liquido: 2873958, qtd_servidores: 926  },
  { competencia: '02/2026', ano: 2026, mes: 2,  total_vencimentos: 3554717, total_descontos: 713000, total_encargos_patronais: 213000, total_liquido: 2841717, qtd_servidores: 999  },
];

export const MOCK_CUSTO_SECRETARIA: CustoTotalPorSecretaria[] = [
  { competencia: '01/2026', ano: 2026, mes: 1, codigo_secretaria: '001', nome_secretaria: 'SEC. DE EDUCAÇÃO', total_vencimentos: 1800000, total_descontos: 360000, total_encargos_patronais: 108000, qtd_servidores: 420 },
  { competencia: '01/2026', ano: 2026, mes: 1, codigo_secretaria: '002', nome_secretaria: 'SEC. DE SAÚDE', total_vencimentos: 900000, total_descontos: 180000, total_encargos_patronais: 54000, qtd_servidores: 210 },
  { competencia: '01/2026', ano: 2026, mes: 1, codigo_secretaria: '003', nome_secretaria: 'SEC. DE ADMINISTRAÇÃO', total_vencimentos: 420000, total_descontos: 84000, total_encargos_patronais: 25200, qtd_servidores: 98 },
  { competencia: '01/2026', ano: 2026, mes: 1, codigo_secretaria: '004', nome_secretaria: 'SEC. DE OBRAS', total_vencimentos: 310000, total_descontos: 62000, total_encargos_patronais: 18600, qtd_servidores: 72 },
  { competencia: '01/2026', ano: 2026, mes: 1, codigo_secretaria: '005', nome_secretaria: 'SEC. SOCIAL', total_vencimentos: 164958, total_descontos: 35000, total_encargos_patronais: 9900, qtd_servidores: 126 },
];

export const MOCK_CUSTO_CATEGORIA: CustoTotalPorCategoria[] = [
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'SALARIO_BASE', tipo_movimento: 'VENCIMENTO', total_valor: 2100000, qtd_servidores: 926 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'GRATIFICACAO', tipo_movimento: 'VENCIMENTO', total_valor: 420000, qtd_servidores: 320 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'INSALUBRIDADE_20', tipo_movimento: 'VENCIMENTO', total_valor: 280000, qtd_servidores: 180 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'DESCONTO_PREVIDENCIARIO', tipo_movimento: 'DESCONTO', total_valor: 380000, qtd_servidores: 920 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'DESCONTO_IMPOSTO', tipo_movimento: 'DESCONTO', total_valor: 210000, qtd_servidores: 650 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'DESCONTO_CONSIGNADO', tipo_movimento: 'DESCONTO', total_valor: 131000, qtd_servidores: 400 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'ENCARGO_PATRONAL', tipo_movimento: 'ENCARGO_PATRONAL', total_valor: 210000, qtd_servidores: 926 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'HORA_EXTRA', tipo_movimento: 'VENCIMENTO', total_valor: 95000, qtd_servidores: 85 },
  { competencia: '01/2026', ano: 2026, mes: 1, categoria: 'COMPLEMENTO_SALARIAL', tipo_movimento: 'VENCIMENTO', total_valor: 320000, qtd_servidores: 200 },
];

export const MOCK_SECRETARIAS: SecretariaOpcao[] = [
  { codigo_secretaria: '001', nome_secretaria: 'SEC. DE EDUCAÇÃO' },
  { codigo_secretaria: '002', nome_secretaria: 'SEC. DE SAÚDE' },
  { codigo_secretaria: '003', nome_secretaria: 'SEC. DE ADMINISTRAÇÃO' },
  { codigo_secretaria: '004', nome_secretaria: 'SEC. DE OBRAS' },
  { codigo_secretaria: '005', nome_secretaria: 'SEC. SOCIAL' },
];
