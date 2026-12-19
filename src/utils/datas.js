// Funções de data. Todas trabalham com texto no formato AAAA-MM-DD,
// o mesmo usado pela API e pelo campo <input type="date">.

// Acrescenta zero à esquerda: 7 vira "07".
function doisDigitos(numero) {
  return String(numero).padStart(2, '0')
}

// Converte um objeto Date em texto AAAA-MM-DD usando o horário local.
// Não usamos toISOString() porque ele converte para UTC e, à noite no
// Brasil, devolveria a data do dia seguinte.
export function paraTextoISO(data) {
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`
}

// Data de hoje no formato AAAA-MM-DD.
export function hojeISO() {
  return paraTextoISO(new Date())
}

// Soma (ou subtrai, se negativo) uma quantidade de dias a uma data AAAA-MM-DD.
export function somarDias(dataISO, dias) {
  const [ano, mes, dia] = dataISO.split('-').map(Number)
  const data = new Date(ano, mes - 1, dia)
  data.setDate(data.getDate() + dias)
  return paraTextoISO(data)
}

// Converte "dias_para_vencer" do JSON em uma data de validade real.
// Positivo: vence no futuro. Negativo: já venceu. Nulo: produto sem validade.
export function diasParaData(dias) {
  if (dias === null || dias === undefined) return null
  return somarDias(hojeISO(), dias)
}

// Diferença em dias entre hoje e a data informada (negativo se já passou).
export function diasAte(dataISO) {
  const [ano, mes, dia] = dataISO.split('-').map(Number)
  const alvo = new Date(ano, mes - 1, dia)
  const [aH, mH, dH] = hojeISO().split('-').map(Number)
  const hoje = new Date(aH, mH - 1, dH)
  const UM_DIA_EM_MS = 24 * 60 * 60 * 1000
  return Math.round((alvo - hoje) / UM_DIA_EM_MS)
}
