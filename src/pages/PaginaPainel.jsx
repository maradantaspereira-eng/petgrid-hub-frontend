// Página Painel (rota "/").
//
// Mostra os cinco indicadores do estoque e a lista de produtos em alerta.
// Cada indicador com alerta leva à lista de produtos já filtrada.
import { Link, useNavigate } from 'react-router'
import imagemPets from '../assets/pet.webp'
import Botao from '../components/reutilizaveis/Botao'
import Cartao from '../components/reutilizaveis/Cartao'
import Etiqueta from '../components/reutilizaveis/Etiqueta'
import Alerta from '../components/feedback/Alerta'
import Carregando from '../components/feedback/Carregando'
import { useTituloPagina } from '../hooks/useTituloPagina'
import {
  calcularIndicadores,
  nomeCategoria,
  ordenarPorGravidade,
  produtoEmAlerta,
  situacaoEstoque,
  situacaoValidade,
} from '../utils/estoque'
import { formatarMoeda, pluralizar } from '../utils/formatacao'

export default function PaginaPainel({ produtos, categorias, carregando, erro, aoTentarNovamente }) {
  useTituloPagina('Painel')

  // useNavigate: devolve uma função para trocar de página pelo código.
  // Aqui leva ao cadastro quando o usuário clica em "Cadastrar produto".
  const navigate = useNavigate()

  // Valores derivados: calculados a partir das props a cada renderização.
  // Não precisam de useState, pois sempre podem ser obtidos dos produtos.
  const indicadores = calcularIndicadores(produtos, categorias)
  const emAlerta = ordenarPorGravidade(produtos.filter(produtoEmAlerta))

  // Configuração dos cinco cartões de indicador. O campo "filtro" é enviado
  // pela navegação (state do Link) e lido na página de produtos com useLocation.
  const cartoesIndicador = [
    {
      titulo: 'Total de produtos',
      icone: '📦',
      variante: 'padrao',
      valor: indicadores.totalProdutos,
      link: { texto: 'Ver todos', filtro: '' },
    },
    {
      titulo: 'Alertas de estoque',
      icone: '📉',
      variante: 'alerta',
      valor: indicadores.estoqueCritico,
      detalhe: 'estoque atual menor ou igual ao mínimo',
      link: { texto: 'Ver estoque baixo', filtro: 'estoque-baixo' },
    },
    {
      titulo: 'Valor do estoque',
      icone: '💰',
      variante: 'sucesso',
      valor: formatarMoeda(indicadores.valorEstoque),
      detalhe: 'soma de estoque x preço de venda',
    },
    {
      titulo: 'Validade em alerta',
      icone: '⏰',
      variante: 'perigo',
      valor: indicadores.vencidos + indicadores.aVencer,
      detalhe: `${pluralizar(indicadores.vencidos, 'vencido', 'vencidos')} e ${indicadores.aVencer} a vencer em 30 dias`,
      link: { texto: 'Ver validade', filtro: 'validade-alerta' },
    },
    {
      titulo: 'Categorias',
      icone: '🏷️',
      variante: 'info',
      valor: indicadores.totalCategorias,
      detalhe: categorias.map((c) => c.nome).join(', '),
    },
  ]

  return (
    <div className="pagina">
      <section className="destaque">
        <img
          className="destaque__imagem"
          src={imagemPets}
          alt="Cachorro, gato, calopsita, hamster e peixe ao lado de ração e brinquedos"
          width="1200"
          height="675"
        />
        <div className="destaque__texto">
          <h1>PetGrid Hub</h1>
          <p>Gestão inteligente de produtos e estoque de pet shop.</p>
        </div>
      </section>

      {erro && (
        <Alerta
          tipo="erro"
          titulo="Erro ao carregar dados"
          acoes={
            <Botao variante="secundario" icone="🔄" onClick={aoTentarNovamente}>
              Tentar novamente
            </Botao>
          }
        >
          {erro}
        </Alerta>
      )}

      {carregando && <Carregando texto="Carregando indicadores..." />}

      {!carregando && !erro && (
        <>
          <section aria-labelledby="titulo-indicadores">
            <h2 id="titulo-indicadores" className="titulo-secao">
              Indicadores do estoque
            </h2>
            <div className="grade-indicadores">
              {cartoesIndicador.map((cartao) => (
                <Cartao
                  key={cartao.titulo}
                  titulo={cartao.titulo}
                  nivelTitulo={3}
                  icone={cartao.icone}
                  variante={cartao.variante}
                  className="indicador"
                >
                  <p className="indicador__valor">{cartao.valor}</p>
                  {cartao.detalhe && <p className="indicador__detalhe">{cartao.detalhe}</p>}
                  {cartao.link && (
                    // Link com "state": leva dados para a próxima página sem colocá-los na URL.
                    <Link to="/produtos" state={{ situacao: cartao.link.filtro }} className="indicador__link">
                      {cartao.link.texto} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </Cartao>
              ))}
            </div>
          </section>

          <section aria-labelledby="titulo-alertas" className="secao-alertas">
            <div className="titulo-com-acao">
              <h2 id="titulo-alertas" className="titulo-secao">
                Produtos em alerta ({emAlerta.length})
              </h2>
              <Botao icone="➕" onClick={() => navigate('/produtos/novo')}>
                Cadastrar produto
              </Botao>
            </div>

            {emAlerta.length === 0 ? (
              <Alerta tipo="sucesso" titulo="Tudo em ordem">
                Nenhum produto com estoque baixo, vencido ou a vencer.
              </Alerta>
            ) : (
              <ul className="lista-alertas">
                {emAlerta.map((produto) => {
                  const estoque = situacaoEstoque(produto)
                  const validade = situacaoValidade(produto)
                  return (
                    <li key={produto.id} className="lista-alertas__item">
                      <div>
                        <Link to={`/produtos/${produto.id}`} className="lista-alertas__nome">
                          {produto.nome}
                        </Link>
                        <small>
                          {nomeCategoria(categorias, produto)} | estoque {produto.estoque_atual} (mín.{' '}
                          {produto.estoque_minimo})
                        </small>
                      </div>
                      <div className="grupo-etiquetas">
                        {validade && validade.variante !== 'ok' && (
                          <Etiqueta variante={validade.variante} dica={validade.dica}>
                            {validade.texto}
                          </Etiqueta>
                        )}
                        {estoque.variante === 'alerta' && (
                          <Etiqueta variante={estoque.variante} dica={estoque.dica}>
                            {estoque.texto}
                          </Etiqueta>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  )
}
