// Componente CartaoProduto.
//
// Mostra um produto na visualização em cartões. É uma composição de três
// componentes reutilizáveis: Cartao (a caixa), Etiqueta (situação) e Botao (ações).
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
import { situacaoEstoque, situacaoValidade } from '../../utils/estoque'
import { formatarData, formatarMoeda } from '../../utils/formatacao'

export default function CartaoProduto({ produto, categoria, aoEditar, aoExcluir }) {
  const estoque = situacaoEstoque(produto)
  const validade = situacaoValidade(produto)

  return (
    <Cartao
      className="cartao-produto"
      variante={estoque.variante === 'alerta' || validade?.variante === 'perigo' ? 'alerta' : 'padrao'}
      // O título é um link para a página de detalhes (/produtos/:id).
      titulo={<Link to={`/produtos/${produto.id}`}>{produto.nome}</Link>}
      extra={
        <>
          {validade && (
            <Etiqueta variante={validade.variante} dica={validade.dica}>
              {validade.texto}
            </Etiqueta>
          )}
          <Etiqueta variante={estoque.variante} dica={estoque.dica}>
            {estoque.texto}
          </Etiqueta>
        </>
      }
      acoes={
        <>
          <Botao variante="editar" icone="✏️" onClick={aoEditar}>
            Editar
          </Botao>
          <Botao variante="perigo" icone="🗑️" onClick={aoExcluir}>
            Excluir
          </Botao>
        </>
      }
    >
      <dl className="lista-dados">
        <div>
          <dt>Categoria</dt>
          <dd>{categoria}</dd>
        </div>
        <div>
          <dt>Marca</dt>
          <dd>{produto.marca || '-'}</dd>
        </div>
        <div>
          <dt>Pet</dt>
          <dd>{produto.tipo_pet || 'Geral'}</dd>
        </div>
        <div>
          <dt>Estoque</dt>
          <dd>
            {produto.estoque_atual} {produto.unidade_venda || 'UN'} (mín. {produto.estoque_minimo})
          </dd>
        </div>
        <div>
          <dt>Validade</dt>
          <dd>{formatarData(produto.data_validade)}</dd>
        </div>
      </dl>
      <p className="cartao-produto__preco">{formatarMoeda(produto.preco_venda)}</p>
    </Cartao>
  )
}
