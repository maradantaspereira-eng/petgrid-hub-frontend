// Página Detalhes do produto (rota "/produtos/:id").
//
// Mostra todos os dados de um produto, a situação de estoque e de validade,
// a margem de lucro e o valor em estoque. Permite editar e excluir.
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Botao from '../components/reutilizaveis/Botao'
import Cartao from '../components/reutilizaveis/Cartao'
import Etiqueta from '../components/reutilizaveis/Etiqueta'
import Alerta from '../components/feedback/Alerta'
import Carregando from '../components/feedback/Carregando'
import ModalConfirmacao from '../components/feedback/ModalConfirmacao'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { margemLucro, nomeCategoria, situacaoEstoque, situacaoValidade } from '../utils/estoque'
import { formatarData, formatarMoeda, formatarPercentual } from '../utils/formatacao'

export default function PaginaDetalhesProduto({ produtos, categorias, carregando, erro, aoExcluir }) {
  // useParams: captura os parâmetros da URL.
  // Por que foi escolhido: a rota "/produtos/:id" tem um trecho variável; o
  // useParams devolve { id: "3" } quando o endereço é "/produtos/3".
  // O valor chega como TEXTO, por isso é convertido em número antes de comparar
  // com produto.id (3 === "3" seria falso).
  // O que acontece na tela: o produto com aquele id é exibido; se não existir,
  // aparece a mensagem "Produto não encontrado".
  const { id } = useParams()
  const idProduto = Number(id)
  const produto = produtos.find((p) => p.id === idProduto)

  // useNavigate: abre a edição e volta à lista depois de excluir.
  const navigate = useNavigate()

  // useState: controla o modal de exclusão e o indicador "Excluindo...".
  const [confirmando, setConfirmando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [erroAcao, setErroAcao] = useState(null)

  useTituloPagina(produto ? produto.nome : 'Detalhes do produto')

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroAcao(null)
    try {
      await aoExcluir(produto.id)
      navigate('/produtos', { state: { mensagem: `Produto "${produto.nome}" excluído com sucesso.` } })
    } catch (falha) {
      setErroAcao(falha.message || 'Não foi possível excluir o produto.')
      setExcluindo(false)
      setConfirmando(false)
    }
  }

  if (carregando) return <Carregando texto="Carregando produto..." />

  if (erro) {
    return (
      <Alerta tipo="erro" titulo="Erro ao carregar dados">
        {erro}
      </Alerta>
    )
  }

  // Tratamento de id inexistente (ex.: /produtos/999 ou /produtos/abc).
  // Durante a exclusão, o produto sai da lista antes da navegação; por isso
  // a mensagem não é exibida enquanto "excluindo" for true.
  if (!produto) {
    if (excluindo) return <Carregando texto="Excluindo..." />
    return (
      <div className="pagina pagina--estreita">
        <h1 className="titulo-pagina">Produto não encontrado</h1>
        <Alerta
          tipo="aviso"
          acoes={
            <Botao icone="📦" onClick={() => navigate('/produtos')}>
              Ver lista de produtos
            </Botao>
          }
        >
          Não existe produto com o código <strong>{id}</strong>. Ele pode ter sido excluído ou o endereço está
          incorreto.
        </Alerta>
      </div>
    )
  }

  const estoque = situacaoEstoque(produto)
  const validade = situacaoValidade(produto)
  const valorEmEstoque = (Number(produto.estoque_atual) || 0) * (Number(produto.preco_venda) || 0)

  // Pares rótulo e valor exibidos na lista de dados.
  const dados = [
    ['Código', `#${produto.id}`],
    ['Categoria', nomeCategoria(categorias, produto)],
    ['Marca', produto.marca || '-'],
    ['Tipo de pet', produto.tipo_pet || 'Geral'],
    ['Código de barras', produto.codigo_barras || '-'],
    ['Lote', produto.lote || '-'],
    ['Unidade de venda', produto.unidade_venda || 'UN'],
    ['Estoque atual', produto.estoque_atual],
    ['Estoque mínimo', produto.estoque_minimo],
    ['Custo de aquisição', formatarMoeda(produto.custo_aquisicao)],
    ['Preço de venda', formatarMoeda(produto.preco_venda)],
    ['Margem de lucro', formatarPercentual(margemLucro(produto))],
    ['Valor em estoque', formatarMoeda(valorEmEstoque)],
    ['Data de entrada', formatarData(produto.data_entrada)],
    ['Data de validade', formatarData(produto.data_validade)],
  ]

  return (
    <div className="pagina pagina--estreita">
      <Botao variante="fantasma" icone="←" onClick={() => navigate('/produtos')}>
        Voltar para a lista
      </Botao>

      {erroAcao && (
        <Alerta tipo="erro" titulo="Erro ao excluir" aoFechar={() => setErroAcao(null)}>
          {erroAcao}
        </Alerta>
      )}

      <Cartao
        elemento="section"
        titulo={produto.nome}
        nivelTitulo={1}
        variante={estoque.variante === 'alerta' || validade?.variante === 'perigo' ? 'alerta' : 'padrao'}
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
            <Botao
              variante="editar"
              icone="✏️"
              dica="Abre o formulário com os dados deste produto"
              onClick={() => navigate(`/produtos/${produto.id}/editar`)}
            >
              Editar
            </Botao>
            <Botao
              variante="perigo"
              icone="🗑️"
              dica="Pede confirmação antes de excluir"
              onClick={() => setConfirmando(true)}
            >
              Excluir
            </Botao>
          </>
        }
      >
        <dl className="lista-dados lista-dados--detalhes">
          {dados.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </Cartao>

      <ModalConfirmacao
        aberto={confirmando}
        titulo="Excluir produto?"
        textoConfirmar="Excluir"
        processando={excluindo}
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setConfirmando(false)}
      >
        <p>
          O produto <strong>{produto.nome}</strong> será removido. Esta ação não pode ser desfeita.
        </p>
      </ModalConfirmacao>
    </div>
  )
}
