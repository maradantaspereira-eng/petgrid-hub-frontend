// Desenha o código de barras EAN-13 a partir dos 13 dígitos do produto.

// Padrão de 7 módulos de cada dígito (1 = barra, 0 = espaço) no lado esquerdo, conjunto L.
const CONJUNTO_L = [
  '0001101', '0011001', '0010011', '0111101', '0100011',
  '0110001', '0101111', '0111011', '0110111', '0001011',
]

// O primeiro dígito não vira barras: ele define quais dos seis seguintes usam o conjunto G.
const PARIDADE = [
  'LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG',
  'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL',
]

const inverter = (modulos) => [...modulos].map((m) => (m === '1' ? '0' : '1')).join('')
const espelhar = (modulos) => [...modulos].reverse().join('')

// O último dígito confere os doze primeiros (pesos 1 e 3 alternados).
export function ean13Valido(codigo) {
  if (!/^\d{13}$/.test(codigo ?? '')) return false
  const soma = [...codigo].reduce((total, d, i) => total + Number(d) * (i % 2 ? 3 : 1), 0)
  return soma % 10 === 0
}

// Devolve os 95 módulos do código em texto, ou null se o código não for válido.
export function modulosEan13(codigo) {
  if (!ean13Valido(codigo)) return null
  const [primeiro, ...digitos] = [...codigo].map(Number)

  const esquerda = digitos.slice(0, 6).map((d, i) => {
    const conjuntoR = inverter(CONJUNTO_L[d])
    return PARIDADE[primeiro][i] === 'L' ? CONJUNTO_L[d] : espelhar(conjuntoR)
  })
  const direita = digitos.slice(6).map((d) => inverter(CONJUNTO_L[d]))

  return `101${esquerda.join('')}01010${direita.join('')}101`
}
