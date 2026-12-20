// Componente reutilizável Etiqueta.
//
// Adesivo que mostra uma situação curta: "Estoque baixo", "Vencido",
// "Vence em 12 dias". Aparece nos cartões de produto, na tabela,
// na página de detalhes e na lista de alertas do painel.
//
// Só o que exige ação tem fundo colorido; "ok" e "neutro" são texto simples.
// A situação está sempre escrita, então a informação não depende só da cor.
//
// Props:
//   children   texto da etiqueta
//   variante   ok | alerta | perigo | neutro
//   dica       explicação exibida ao parar o mouse sobre a etiqueta (atributo title)
export default function Etiqueta({ children, variante = 'neutro', dica }) {
  return (
    <span className={`etiqueta etiqueta--${variante}`} title={dica}>
      {children}
    </span>
  )
}
