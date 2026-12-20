// Regras de negócio do estoque, calculadas no frontend.
// São as mesmas regras do backend (model/produto.py), para que a tela mostre
// o mesmo resultado com dados simulados ou com a API.
import { hojeISO, somarDias, diasAte } from './datas'
import { pluralizar } from './formatacao'

// Quantidade de dias usada para considerar um produto "a vencer".
export const DIAS_ALERTA_VALIDADE = 30

// Situações possíveis usadas no filtro da lista e nos links do painel.
export const SITUACOES = [
  { valor: '', rotulo: 'Todas as situações' },
  { valor: 'estoque-baixo', rotulo: 'Estoque baixo' },
  { valor: 'vencido', rotulo: 'Vencidos' },
  { valor: 'a-vencer', rotulo: 'A vencer em 30 dias' },
  { valor: 'validade-alerta', rotulo: 'Vencidos ou a vencer' },
  { valor: 'em-alerta', rotulo: 'Qualquer alerta' },
]

// Estoque baixo: estoque atual menor ou igual ao estoque mínimo.
export function estoqueBaixo(produto) {
  return (produto.estoque_atual ?? 0) <= (produto.estoque_minimo ?? 0)
}

// Classifica a validade em: sem_validade, vencido, a_vencer ou ok.
// Como as datas estão em AAAA-MM-DD, a comparação de texto já respeita a ordem.
export function statusValidade(produto) {
  const validade = produto.data_validade
  if (!validade) return 'sem_validade'
  const hoje = hojeISO()
  if (validade < hoje) return 'vencido'
  if (validade <= somarDias(hoje, DIAS_ALERTA_VALIDADE)) return 'a_vencer'
  return 'ok'
}

// Um produto está em alerta se tem estoque baixo, está vencido ou vai vencer.
export function produtoEmAlerta(produto) {
  const validade = statusValidade(produto)
  return estoqueBaixo(produto) || validade === 'vencido' || validade === 'a_vencer'
}

// Texto, variante de cor e explicação da etiqueta de estoque.
export function situacaoEstoque(produto) {
  if (estoqueBaixo(produto)) {
    return {
      texto: 'Estoque baixo',
      variante: 'alerta',
      dica: `Estoque atual (${produto.estoque_atual}) menor ou igual ao mínimo (${produto.estoque_minimo}).`,
    }
  }
  return {
    texto: 'Em estoque',
    variante: 'ok',
    dica: 'Estoque acima do mínimo definido.',
  }
}

// Texto, variante e explicação da etiqueta de validade.
// Devolve null quando o produto não tem validade: nesse caso não há etiqueta.
export function situacaoValidade(produto) {
  const status = statusValidade(produto)
  if (status === 'sem_validade') return null

  const dias = diasAte(produto.data_validade)
  if (status === 'vencido') {
    return {
      texto: 'Vencido',
      variante: 'perigo',
      dica: `Venceu há ${pluralizar(Math.abs(dias), 'dia', 'dias')}. Retire o produto da venda.`,
    }
  }
  if (status === 'a_vencer') {
    return {
      texto: dias === 0 ? 'Vence hoje' : `Vence em ${pluralizar(dias, 'dia', 'dias')}`,
      variante: 'alerta',
      dica: `Validade nos próximos ${DIAS_ALERTA_VALIDADE} dias.`,
    }
  }
  return {
    texto: 'Validade ok',
    variante: 'ok',
    dica: `Validade em mais de ${DIAS_ALERTA_VALIDADE} dias.`,
  }
}

// Nome da categoria a partir do id. Usa o nome enviado pela API, se houver.
export function nomeCategoria(categorias, produto) {
  if (produto.categoria_nome) return produto.categoria_nome
  const categoria = categorias.find((c) => c.id === produto.categoria_id)
  return categoria ? categoria.nome : '-'
}

// Margem de lucro sobre o preço de venda: (venda - custo) / venda.
export function margemLucro(produto) {
  const venda = Number(produto.preco_venda) || 0
  const custo = Number(produto.custo_aquisicao) || 0
  if (venda === 0) return 0
  return (venda - custo) / venda
}

// Indicadores do painel, equivalentes à rota GET /resumo do backend.
export function calcularIndicadores(produtos, categorias) {
  let estoqueCritico = 0
  let vencidos = 0
  let aVencer = 0
  let valorEstoque = 0

  for (const produto of produtos) {
    if (estoqueBaixo(produto)) estoqueCritico += 1
    const status = statusValidade(produto)
    if (status === 'vencido') vencidos += 1
    if (status === 'a_vencer') aVencer += 1
    // Valor do estoque: soma de estoque_atual x preco_venda.
    valorEstoque += (Number(produto.estoque_atual) || 0) * (Number(produto.preco_venda) || 0)
  }

  return {
    totalProdutos: produtos.length,
    totalCategorias: categorias.length,
    estoqueCritico,
    vencidos,
    aVencer,
    valorEstoque: Math.round(valorEstoque * 100) / 100,
  }
}

// Verifica se o produto atende ao filtro de situação escolhido.
function atendeSituacao(produto, situacao) {
  switch (situacao) {
    case 'estoque-baixo':
      return estoqueBaixo(produto)
    case 'vencido':
      return statusValidade(produto) === 'vencido'
    case 'a-vencer':
      return statusValidade(produto) === 'a_vencer'
    case 'validade-alerta':
      return ['vencido', 'a_vencer'].includes(statusValidade(produto))
    case 'em-alerta':
      return produtoEmAlerta(produto)
    default:
      return true
  }
}

// Aplica busca por nome ou marca, filtro de categoria e filtro de situação.
export function filtrarProdutos(produtos, { busca, categoriaId, situacao }) {
  const termo = busca.trim().toLowerCase()
  return produtos.filter((produto) => {
    const bateTexto =
      termo === '' ||
      (produto.nome || '').toLowerCase().includes(termo) ||
      (produto.marca || '').toLowerCase().includes(termo)
    const bateCategoria = categoriaId === '' || produto.categoria_id === Number(categoriaId)
    return bateTexto && bateCategoria && atendeSituacao(produto, situacao)
  })
}

// Ordena os produtos em alerta do mais grave para o menos grave:
// vencidos, depois a vencer, depois apenas estoque baixo.
export function ordenarPorGravidade(produtos) {
  const peso = (produto) => {
    const status = statusValidade(produto)
    if (status === 'vencido') return 0
    if (status === 'a_vencer') return 1
    return 2
  }
  return [...produtos].sort((a, b) => peso(a) - peso(b))
}
