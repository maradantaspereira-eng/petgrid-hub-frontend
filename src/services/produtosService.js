// Camada de acesso aos dados. Todas as páginas passam por aqui (via useProdutos),
// então trocar a origem dos dados não exige mudar nenhum componente.
//
// Dois modos de funcionamento, escolhidos pela variável VITE_USAR_API:
//   false (padrão): simula o servidor. Lê os arquivos JSON de public/dados com
//                   fetch e guarda cadastros, edições e exclusões em memória.
//   true:           usa a API Flask do petgrid-hub-backend (VITE_API_URL).
import { diasParaData } from '../utils/datas'

// Variáveis do Vite. Valores do .env chegam sempre como texto.
export const USAR_API = import.meta.env.VITE_USAR_API === 'true'
export const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001').replace(/\/$/, '')

// Caminho público da aplicação (vite.config.js: base). Termina com "/".
const BASE_URL = import.meta.env.BASE_URL

// Atraso artificial, em milissegundos, para imitar o tempo de resposta de um servidor
// e permitir ver os indicadores de carregamento.
const ATRASO_LEITURA = 600
const ATRASO_ESCRITA = 400

// "Banco de dados" em memória do modo simulado. Começa vazio e é preenchido na
// primeira leitura do JSON. Ao recarregar a página, volta ao conteúdo original.
let bancoProdutos = null
let bancoCategorias = null

// Espera um tempo antes de continuar (simula a rede).
function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms))
}

// Copia um objeto, para que quem recebe não altere o "banco" diretamente.
function copiar(objeto) {
  return structuredClone(objeto)
}

// ---------------------------------------------------------------------------
// Conversão de dados
// ---------------------------------------------------------------------------

// Converte um produto do JSON: troca "dias_para_vencer" por "data_validade".
// Assim os exemplos de vencido e a vencer continuam corretos em qualquer data.
function converterProdutoDoJson(produtoJson) {
  const { dias_para_vencer: dias, ...resto } = produtoJson
  return { ...resto, data_validade: diasParaData(dias) }
}

// Texto vazio vira null, para campos opcionais.
function textoOuNulo(valor) {
  const texto = (valor ?? '').toString().trim()
  return texto === '' ? null : texto
}

// Prepara os dados do formulário no formato da API: tipos corretos e campos
// opcionais vazios como null.
function prepararDados(dados) {
  return {
    nome: (dados.nome ?? '').trim(),
    codigo_barras: textoOuNulo(dados.codigo_barras),
    marca: textoOuNulo(dados.marca),
    categoria_id: Number(dados.categoria_id),
    tipo_pet: textoOuNulo(dados.tipo_pet),
    unidade_venda: textoOuNulo(dados.unidade_venda),
    lote: textoOuNulo(dados.lote),
    estoque_atual: Number(dados.estoque_atual) || 0,
    estoque_minimo: Number(dados.estoque_minimo) || 0,
    custo_aquisicao: Number(dados.custo_aquisicao) || 0,
    preco_venda: Number(dados.preco_venda) || 0,
    data_entrada: textoOuNulo(dados.data_entrada),
    data_validade: textoOuNulo(dados.data_validade),
  }
}

// Mesmas validações do backend (schemas/produto.py), aplicadas também no modo
// simulado para que os dois modos se comportem igual.
function validarNoServidorSimulado(dados) {
  if (!dados.nome) throw new Error('O nome do produto é obrigatório.')
  if (!bancoCategorias.some((c) => c.id === dados.categoria_id)) {
    throw new Error('Categoria não encontrada.')
  }
  if (dados.data_entrada && dados.data_validade && dados.data_validade < dados.data_entrada) {
    throw new Error('A data de validade não pode ser anterior à data de entrada.')
  }
}

// ---------------------------------------------------------------------------
// Comunicação com a API (modo VITE_USAR_API=true)
// ---------------------------------------------------------------------------

// Lê a mensagem de erro da API: { erro: "..." } (400/404) ou lista do pydantic (422).
async function mensagemDeErro(resposta, padrao) {
  try {
    const corpo = await resposta.json()
    if (corpo.erro) return corpo.erro
    if (Array.isArray(corpo) && corpo.length) {
      const campo = (corpo[0].loc || []).join('.')
      return (campo ? `${campo}: ` : '') + String(corpo[0].msg).replace('Value error, ', '')
    }
  } catch {
    // O corpo não era JSON: usa a mensagem padrão.
  }
  return padrao
}

// Faz uma requisição à API e devolve o JSON. Em falha, lança um erro com
// mensagem clara para ser exibida na tela.
async function requisitarApi(caminho, opcoes = {}) {
  let resposta
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    })
  } catch {
    // fetch só falha aqui quando não há resposta: servidor desligado ou endereço errado.
    throw new Error(
      `Não foi possível conectar à API em ${API_URL}. Verifique se o backend está em ` +
        'execução ou defina VITE_USAR_API=false no arquivo .env para usar os dados simulados.',
    )
  }
  if (!resposta.ok) {
    throw new Error(await mensagemDeErro(resposta, `A API respondeu com erro ${resposta.status}.`))
  }
  return resposta.json()
}

// ---------------------------------------------------------------------------
// Leitura dos arquivos JSON (modo simulado)
// ---------------------------------------------------------------------------

// Lê um arquivo de public/dados. O caminho começa por BASE_URL para funcionar
// mesmo que a aplicação seja publicada em uma subpasta.
async function lerJson(arquivo) {
  let resposta
  try {
    resposta = await fetch(`${BASE_URL}dados/${arquivo}`)
  } catch {
    throw new Error(`Erro ao carregar dados: não foi possível ler o arquivo ${arquivo}.`)
  }
  if (!resposta.ok) {
    throw new Error(`Erro ao carregar dados: o arquivo ${arquivo} não foi encontrado.`)
  }
  return resposta.json()
}

// Promessa da primeira leitura. Guardá-la evita baixar os arquivos duas vezes
// quando produtos e categorias são pedidos ao mesmo tempo.
let carregamentoInicial = null

// Carrega os dois arquivos uma única vez e guarda no "banco" em memória.
function garantirBancoCarregado() {
  if (!carregamentoInicial) {
    carregamentoInicial = Promise.all([lerJson('produtos.json'), lerJson('categorias.json')])
      .then(([produtosJson, categoriasJson]) => {
        bancoCategorias = categoriasJson
        bancoProdutos = produtosJson.map(converterProdutoDoJson)
      })
      .catch((falha) => {
        // Em caso de erro, permite tentar de novo no botão "Tentar novamente".
        carregamentoInicial = null
        throw falha
      })
  }
  return carregamentoInicial
}

// Procura o produto no "banco" simulado ou lança erro igual ao da API (404).
function buscarNoBanco(id) {
  const produto = bancoProdutos.find((p) => p.id === id)
  if (!produto) throw new Error('Produto não encontrado.')
  return produto
}

// ---------------------------------------------------------------------------
// Funções públicas: usadas pelo hook useProdutos
// ---------------------------------------------------------------------------

// Equivale a GET /categorias.
export async function listarCategorias() {
  if (USAR_API) return requisitarApi('/categorias')
  await esperar(ATRASO_LEITURA)
  await garantirBancoCarregado()
  return copiar(bancoCategorias)
}

// Equivale a GET /produtos.
export async function listarProdutos() {
  if (USAR_API) return requisitarApi('/produtos')
  await esperar(ATRASO_LEITURA)
  await garantirBancoCarregado()
  return copiar(bancoProdutos)
}

// Equivale a POST /produtos. Devolve o produto completo, já com id.
export async function criarProduto(dadosFormulario) {
  const dados = prepararDados(dadosFormulario)

  if (USAR_API) {
    const { id } = await requisitarApi('/produtos', { method: 'POST', body: JSON.stringify(dados) })
    // A API responde só com o id: buscamos o produto completo.
    return requisitarApi(`/produtos/${id}`)
  }

  await esperar(ATRASO_ESCRITA)
  await garantirBancoCarregado()
  validarNoServidorSimulado(dados)
  // Novo id: maior id existente + 1, como faria o banco de dados.
  const novoId = bancoProdutos.reduce((maior, p) => Math.max(maior, p.id), 0) + 1
  const produto = { id: novoId, ...dados }
  bancoProdutos.push(produto)
  return copiar(produto)
}

// Equivale a PUT /produtos/{id}. Devolve o produto atualizado.
export async function atualizarProduto(id, dadosFormulario) {
  const dados = prepararDados(dadosFormulario)

  if (USAR_API) {
    await requisitarApi(`/produtos/${id}`, { method: 'PUT', body: JSON.stringify(dados) })
    return requisitarApi(`/produtos/${id}`)
  }

  await esperar(ATRASO_ESCRITA)
  await garantirBancoCarregado()
  const atual = buscarNoBanco(id)
  validarNoServidorSimulado(dados)
  Object.assign(atual, dados)
  return copiar(atual)
}

// Equivale a DELETE /produtos/{id}.
export async function excluirProduto(id) {
  if (USAR_API) {
    await requisitarApi(`/produtos/${id}`, { method: 'DELETE' })
    return
  }

  await esperar(ATRASO_ESCRITA)
  await garantirBancoCarregado()
  buscarNoBanco(id)
  bancoProdutos = bancoProdutos.filter((p) => p.id !== id)
}
