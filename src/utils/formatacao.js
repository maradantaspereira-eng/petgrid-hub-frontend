// Funções de formatação para exibir valores no padrão brasileiro.

// Formatador de moeda criado uma única vez e reaproveitado em todas as chamadas.
const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

// 1234.5 vira "R$ 1.234,50".
export function formatarMoeda(valor) {
  return formatadorMoeda.format(Number(valor) || 0)
}

// "2026-12-19" vira "19/12/2026". Sem data, mostra um traço.
export function formatarData(dataISO) {
  if (!dataISO) return '-'
  const partes = dataISO.split('-')
  if (partes.length !== 3) return dataISO
  return `${partes[2]}/${partes[1]}/${partes[0]}`
}

// 0.354 vira "35,4%".
export function formatarPercentual(valor) {
  return `${(valor * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`
}

// Escolhe singular ou plural: (1, "produto", "produtos") vira "1 produto".
export function pluralizar(quantidade, singular, plural) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`
}
