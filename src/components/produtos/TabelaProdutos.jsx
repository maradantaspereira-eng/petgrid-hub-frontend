// Componente TabelaProdutos.
//
// Visualização em tabela. A tabela fica dentro de uma caixa com rolagem
// horizontal própria: em telas estreitas, só a tabela rola, não a página.
//
// Props:
//   produtos         lista já filtrada
//   nomeCategoriaDe  função que recebe o produto e devolve o nome da categoria
//   aoEditar         função chamada com o produto ao clicar em editar
//   aoExcluir        função chamada com o produto ao clicar em excluir
import { Link } from 'react-router'
import Botao from '../reutilizaveis/Botao'
import Etiqueta from '../reutilizaveis/Etiqueta'
import { situacaoEstoque, situacaoValidade } from '../../utils/estoque'
import { formatarData, formatarMoeda } from '../../utils/formatacao'

export default function TabelaProdutos({ produtos, nomeCategoriaDe, aoEditar, aoExcluir }) {
  return (
    // tabIndex={0} permite rolar a tabela pelo teclado (setas) quando ela é larga.
    <div className="tabela-rolagem" tabIndex={0} role="region" aria-label="Tabela de produtos">
      <table className="tabela">
        <caption className="visualmente-oculto">Produtos cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Produto</th>
            <th scope="col">Categoria</th>
            <th scope="col">Pet</th>
            <th scope="col">Estoque</th>
            <th scope="col">Preço</th>
            <th scope="col">Validade</th>
            <th scope="col">Situação</th>
            <th scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => {
            const estoque = situacaoEstoque(produto)
            const validade = situacaoValidade(produto)
            return (
              <tr key={produto.id}>
                <td>
                  <Link to={`/produtos/${produto.id}`} className="tabela__nome">
                    {produto.nome}
                  </Link>
                  <small className="tabela__marca">{produto.marca || '-'}</small>
                </td>
                <td>{nomeCategoriaDe(produto)}</td>
                <td>{produto.tipo_pet || '-'}</td>
                <td>
                  {produto.estoque_atual} {produto.unidade_venda || 'UN'}
                </td>
                <td>{formatarMoeda(produto.preco_venda)}</td>
                <td>{formatarData(produto.data_validade)}</td>
                <td>
                  <div className="grupo-etiquetas">
                    {validade && (
                      <Etiqueta variante={validade.variante} dica={validade.dica}>
                        {validade.texto}
                      </Etiqueta>
                    )}
                    <Etiqueta variante={estoque.variante} dica={estoque.dica}>
                      {estoque.texto}
                    </Etiqueta>
                  </div>
                </td>
                <td>
                  {/* O texto do botão é curto; o rotuloAcessivel diz ao leitor de tela
                      qual produto será editado ou excluído. */}
                  <div className="tabela__acoes">
                    <Botao
                      variante="editar"
                      compacto
                      dica="Editar produto"
                      rotuloAcessivel={`Editar ${produto.nome}`}
                      onClick={() => aoEditar(produto)}
                    >
                      Editar
                    </Botao>
                    <Botao
                      variante="perigo"
                      compacto
                      dica="Excluir produto"
                      rotuloAcessivel={`Excluir ${produto.nome}`}
                      onClick={() => aoExcluir(produto)}
                    >
                      Excluir
                    </Botao>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
