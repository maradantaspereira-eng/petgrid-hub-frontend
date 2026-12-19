// Página Produtos (rota "/produtos").
//
// Lista os produtos com busca por nome ou marca, filtro por categoria, filtro
// por situação e alternância entre cartões e tabela. Também exibe a mensagem de
// sucesso enviada por outras páginas e permite excluir com confirmação.
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Botao from '../components/reutilizaveis/Botao'
import CampoFormulario from '../components/reutilizaveis/CampoFormulario'
import Alerta from '../components/feedback/Alerta'
import Carregando from '../components/feedback/Carregando'
import ModalConfirmacao from '../components/feedback/ModalConfirmacao'
import CartaoProduto from '../components/produtos/CartaoProduto'
import TabelaProdutos from '../components/produtos/TabelaProdutos'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { SITUACOES, filtrarProdutos, nomeCategoria } from '../utils/estoque'

// Tempo, em milissegundos, até a mensagem de sucesso sumir sozinha.
const TEMPO_MENSAGEM = 6000

export default function PaginaProdutos({ produtos, categorias, carregando, erro, aoTentarNovamente, aoExcluir }) {
  useTituloPagina('Produtos')

  // useNavigate: redirecionamento pelo código.
  // Por que foi escolhido: os botões "Editar" e "Novo produto" precisam abrir
  // outra rota depois de um clique, sem um link <a> na tela.
  // O que acontece na tela: a página de edição ou de cadastro é aberta.
  const navigate = useNavigate()

  // useLocation: leitura da URL atual e dos dados enviados na navegação.
  // Por que foi escolhido: o cadastro, a edição e a exclusão enviam uma
  // mensagem de sucesso no "state" da navegação, e os cartões do painel enviam
  // um filtro de situação. O useLocation é o hook que dá acesso a esse state.
  // O que acontece na tela: aparece o aviso verde "Produto cadastrado..." ou a
  // lista já abre filtrada (ex.: só estoque baixo).
  const location = useLocation()

  // useState: estado local da página. O valor inicial vem do state da navegação.
  const [mensagem, setMensagem] = useState(() =>
    location.state?.mensagem ? { texto: location.state.mensagem, chave: 0 } : null,
  )
  const [busca, setBusca] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [situacao, setSituacao] = useState(location.state?.situacao ?? '')
  const [modo, setModo] = useState('cartoes') // 'cartoes' ou 'tabela'
  const [produtoParaExcluir, setProdutoParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroAcao, setErroAcao] = useState(null)

  // useEffect: depois de ler o state da navegação, limpa esse state da
  // entrada atual do histórico (replace). Assim a mensagem não reaparece se a
  // página for recarregada ou se o usuário voltar a ela pelo navegador.
  useEffect(() => {
    if (location.state) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.state, location.pathname, navigate])

  // Valores derivados dos filtros (sem estado próprio).
  const filtrados = filtrarProdutos(produtos, { busca, categoriaId, situacao })
  const temFiltro = busca !== '' || categoriaId !== '' || situacao !== ''

  const opcoesCategoria = [
    { valor: '', rotulo: 'Todas as categorias' },
    ...categorias.map((categoria) => ({ valor: String(categoria.id), rotulo: categoria.nome })),
  ]

  function limparFiltros() {
    setBusca('')
    setCategoriaId('')
    setSituacao('')
  }

  function editar(produto) {
    navigate(`/produtos/${produto.id}/editar`)
  }

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroAcao(null)
    try {
      await aoExcluir(produtoParaExcluir.id)
      setMensagem({ texto: `Produto "${produtoParaExcluir.nome}" excluído com sucesso.`, chave: Date.now() })
    } catch (falha) {
      setErroAcao(falha.message || 'Não foi possível excluir o produto.')
    } finally {
      setExcluindo(false)
      setProdutoParaExcluir(null)
    }
  }

  const nomeCategoriaDe = (produto) => nomeCategoria(categorias, produto)

  return (
    <div className="pagina">
      <div className="titulo-com-acao">
        <h1 className="titulo-pagina">Produtos</h1>
        <Botao icone="➕" onClick={() => navigate('/produtos/novo')}>
          Novo produto
        </Botao>
      </div>

      {mensagem && (
        <Alerta key={mensagem.chave} tipo="sucesso" autoFechar={TEMPO_MENSAGEM} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </Alerta>
      )}

      {erroAcao && (
        <Alerta tipo="erro" titulo="Erro ao excluir" aoFechar={() => setErroAcao(null)}>
          {erroAcao}
        </Alerta>
      )}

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

      {/* Barra de ferramentas: busca, filtros e modo de visualização. */}
      <section className="barra-ferramentas" aria-label="Busca e filtros">
        <div className="barra-ferramentas__filtros">
          <CampoFormulario
            id="busca"
            rotulo="Buscar por nome ou marca"
            tipo="search"
            valor={busca}
            aoAlterar={setBusca}
            placeholder="Ex.: ração, Golden"
            autoComplete="off"
          />
          <CampoFormulario
            id="filtro-categoria"
            rotulo="Categoria"
            tipo="select"
            valor={categoriaId}
            aoAlterar={setCategoriaId}
            opcoes={opcoesCategoria}
          />
          <CampoFormulario
            id="filtro-situacao"
            rotulo="Situação"
            tipo="select"
            valor={situacao}
            aoAlterar={setSituacao}
            opcoes={SITUACOES}
          />
        </div>

        <div className="barra-ferramentas__visualizacao" role="group" aria-label="Modo de visualização">
          <Botao
            variante="alternar"
            icone="🗂️"
            ativo={modo === 'cartoes'}
            dica="Mostrar em cartões"
            onClick={() => setModo('cartoes')}
          >
            Cartões
          </Botao>
          <Botao
            variante="alternar"
            icone="📋"
            ativo={modo === 'tabela'}
            dica="Mostrar em tabela"
            onClick={() => setModo('tabela')}
          >
            Tabela
          </Botao>
        </div>
      </section>

      {carregando && <Carregando texto="Carregando produtos..." />}

      {!carregando && !erro && (
        <section aria-label="Resultado">
          {/* aria-live: o leitor de tela anuncia a contagem quando os filtros mudam. */}
          <div className="resumo-lista">
            <p aria-live="polite">
              Mostrando <strong>{filtrados.length}</strong> de {produtos.length} produtos
            </p>
            {temFiltro && (
              <Botao variante="fantasma" icone="✕" onClick={limparFiltros}>
                Limpar filtros
              </Botao>
            )}
          </div>

          {produtos.length === 0 ? (
            <Alerta tipo="info" titulo="Nenhum produto cadastrado">
              Cadastre o primeiro produto pelo botão "Novo produto".
            </Alerta>
          ) : filtrados.length === 0 ? (
            <Alerta tipo="aviso" titulo="Nenhum produto encontrado">
              Nenhum produto corresponde à busca e aos filtros escolhidos. Tente outro termo ou limpe os filtros.
            </Alerta>
          ) : modo === 'cartoes' ? (
            <div className="grade-produtos">
              {filtrados.map((produto) => (
                <CartaoProduto
                  key={produto.id}
                  produto={produto}
                  categoria={nomeCategoriaDe(produto)}
                  aoEditar={() => editar(produto)}
                  aoExcluir={() => setProdutoParaExcluir(produto)}
                />
              ))}
            </div>
          ) : (
            <TabelaProdutos
              produtos={filtrados}
              nomeCategoriaDe={nomeCategoriaDe}
              aoEditar={editar}
              aoExcluir={setProdutoParaExcluir}
            />
          )}
        </section>
      )}

      <ModalConfirmacao
        aberto={produtoParaExcluir !== null}
        titulo="Excluir produto?"
        textoConfirmar="Excluir"
        processando={excluindo}
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setProdutoParaExcluir(null)}
      >
        <p>
          O produto <strong>{produtoParaExcluir?.nome}</strong> será removido. Esta ação não pode ser desfeita.
        </p>
      </ModalConfirmacao>
    </div>
  )
}
