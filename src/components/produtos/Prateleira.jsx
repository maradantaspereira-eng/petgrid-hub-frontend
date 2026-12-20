// Componente Prateleira.
//
// Parte de cima do cartão: o produto apoiado na prateleira e a etiqueta de preço.
// O desenho também informa a situação: vencido fica sem cor e esgotado quase some.
//
// Props:
//   produto     objeto do produto
//   categoria   nome da categoria, usada quando o produto não tem desenho próprio
import EtiquetaPreco from './EtiquetaPreco'
import { statusValidade } from '../../utils/estoque'

// Carrega todos os desenhos da pasta: { '../../assets/produtos/coleira.svg': url, ... }
const desenhos = import.meta.glob('../../assets/produtos/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
})

// Desenho usado em produtos novos, que ainda não têm o campo "imagem".
const desenhoDaCategoria = {
  Rações: 'racao-caes',
  Petiscos: 'bifinho',
  Higiene: 'shampoo',
  Brinquedos: 'bolinha',
  Medicamentos: 'vermifugo',
  Acessórios: 'coleira',
}

function enderecoDoDesenho(produto, categoria) {
  const nome = produto.imagem ?? desenhoDaCategoria[categoria]
  return desenhos[`../../assets/produtos/${nome}.svg`] ?? desenhos['../../assets/produtos/caixa.svg']
}

export default function Prateleira({ produto, categoria }) {
  const classes = [
    'prateleira',
    statusValidade(produto) === 'vencido' && 'prateleira--vencido',
    !produto.estoque_atual && 'prateleira--esgotado',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {/* alt vazio: o nome do produto vem logo abaixo, em texto. */}
      <img
        className="prateleira__produto"
        src={enderecoDoDesenho(produto, categoria)}
        alt=""
        width="240"
        height="200"
      />
      <div className="prateleira__borda">
        <EtiquetaPreco preco={produto.preco_venda} codigoBarras={produto.codigo_barras} />
      </div>
    </div>
  )
}
