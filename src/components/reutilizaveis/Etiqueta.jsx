// Componente reutilizável Etiqueta.
//
// Selo colorido que mostra uma situação curta: "Estoque baixo", "Vencido",
// "Vence em 12 dia(s)", "Em estoque". Aparece nos cartões de produto, na tabela,
// na página de detalhes e na lista de alertas do painel.
//
// Além da cor, cada variante tem um símbolo, para que a informação não dependa
// só da cor (acessibilidade para pessoas com daltonismo).
//
// Props:
//   children   texto da etiqueta
//   variante   ok | alerta | perigo | neutro
//   dica       explicação exibida ao parar o mouse sobre a etiqueta (atributo title)

const SIMBOLOS = {
  ok: '✓',
  alerta: '!',
  perigo: '✕',
  neutro: '•',
}

export default function Etiqueta({ children, variante = 'neutro', dica }) {
  return (
    <span className={`etiqueta etiqueta--${variante}`} title={dica}>
      <span className="etiqueta__simbolo" aria-hidden="true">
        {SIMBOLOS[variante] ?? SIMBOLOS.neutro}
      </span>
      {children}
    </span>
  )
}
