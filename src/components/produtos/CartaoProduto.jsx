// Componente CartaoProduto.
//
// Mostra um produto na visualização em cartões, como em uma gôndola de loja:
// imagem, título, descrição e botões. É uma composição de Cartao, Etiqueta e
// Botao (reutilizáveis) com Prateleira e NivelEstoque (específicos de produto).
//
// Props:
//   produto     objeto do produto
//   categoria   nome da categoria
//   aoEditar    função chamada no botão "Editar"
//   aoExcluir   função chamada no botão "Excluir"
import { Link } from 'react-router'
import Botao from '../reutilizaveis/Botao'
import Cartao from '../reutilizaveis/Cartao'
import Etiqueta from '../reutilizaveis/Etiqueta'
import NivelEstoque from './NivelEstoque'
import Prateleira from './Prateleira'
import { situacaoEstoque, situacaoValidade } from '../../utils/estoque'
import { formatarData } from '../../utils/formatacao'

// Monta a descrição com os dados do cadastro: "Rações para cães. Marca Golden."
function descrever(produto, categoria) {
  const pet = produto.tipo_pet?.toLowerCase()
  const publico = !pet || pet === 'todos' || pet === 'geral' ? 'todos os pets' : pet
  const marca = produto.marca ? ` Marca ${produto.marca}.` : ''
  return `${categoria} para ${publico}.${marca}`
}

export default function CartaoProduto({ produto, categoria, aoEditar, aoExcluir }) {
  // Só o que exige ação vira aviso. Produto em ordem não recebe etiqueta.
  const avisos = [situacaoValidade(produto), situacaoEstoque(produto)].filter(
    (situacao) => situacao && situacao.variante !== 'ok',
  )

  return (
    <Cartao
      className="cartao-produto"
      variante="prateleira"
      imagem={<Prateleira produto={produto} categoria={categoria} />}
      // O título é um link para a página de detalhes (/produtos/:id).
      titulo={<Link to={`/produtos/${produto.id}`}>{produto.nome}</Link>}
      extra={
        avisos.length > 0 &&
        avisos.map((aviso) => (
          <Etiqueta key={aviso.texto} variante={aviso.variante} dica={aviso.dica}>
            {aviso.texto}
          </Etiqueta>
        ))
      }
      acoes={
        <>
          <Botao variante="editar" onClick={aoEditar}>
            Editar
          </Botao>
          <Botao variante="perigo" onClick={aoExcluir}>
            Excluir
          </Botao>
        </>
      }
    >
      <p className="cartao-produto__descricao">{descrever(produto, categoria)}</p>
      <NivelEstoque produto={produto} />
      {produto.data_validade && <p>Validade {formatarData(produto.data_validade)}</p>}
    </Cartao>
  )
}
