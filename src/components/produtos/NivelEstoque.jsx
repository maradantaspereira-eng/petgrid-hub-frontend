// Componente NivelEstoque.
//
// Barra com a quantidade em estoque e um traço na posição do estoque mínimo.
//
// Props:
//   produto   objeto do produto
export default function NivelEstoque({ produto }) {
  const atual = Number(produto.estoque_atual) || 0
  const minimo = Number(produto.estoque_minimo) || 0
  // A barra comporta pelo menos o dobro do mínimo, para o traço nunca ficar no fim.
  const limite = Math.max(atual, minimo * 2, 1)
  const porcentagem = (valor) => `${(valor / limite) * 100}%`

  return (
    <div className="nivel-estoque">
      <p className="nivel-estoque__linha">
        <strong>
          {atual} {produto.unidade_venda || 'UN'} em estoque
        </strong>
        <span>mínimo {minimo}</span>
      </p>
      {/* A barra repete os números acima, por isso fica fora do leitor de tela. */}
      <div className="nivel-estoque__trilho" aria-hidden="true">
        <div className="nivel-estoque__cheio" style={{ width: porcentagem(atual) }} />
        <span className="nivel-estoque__minimo" style={{ left: porcentagem(minimo) }} />
      </div>
    </div>
  )
}
