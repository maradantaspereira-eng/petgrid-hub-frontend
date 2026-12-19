// Hook personalizado useProdutos.
//
// O que faz: reúne em um só lugar o estado dos dados da aplicação (produtos,
// categorias, carregando e erro) e as funções que alteram esses dados.
// Por que existe: as páginas não precisam saber se os dados vêm do JSON ou da
// API; elas só recebem o resultado. Isso separa a lógica de dados da interface.
//
// Importante: o hook é chamado UMA única vez, no App. Se cada página o chamasse,
// cada uma teria a sua própria cópia do estado, e um produto cadastrado em uma
// página desapareceria ao navegar para outra.
import { useCallback, useEffect, useState } from 'react'
import * as produtosService from '../services/produtosService'

export function useProdutos() {
  // useState: guarda a lista de produtos. Quando muda, as telas que a usam
  // são desenhadas de novo com os dados novos.
  const [produtos, setProdutos] = useState([])

  // useState: guarda as categorias usadas nos seletores e no painel.
  const [categorias, setCategorias] = useState([])

  // useState: indica se a primeira leitura ainda está em andamento.
  // Começa em true para a tela mostrar o indicador de carregamento logo de início.
  const [carregando, setCarregando] = useState(true)

  // useState: mensagem de erro da leitura, ou null quando está tudo certo.
  const [erro, setErro] = useState(null)

  // useState: contador de tentativas. Ao mudar, o useEffect abaixo roda de novo.
  // É o que faz o botão "Tentar novamente" funcionar.
  const [tentativa, setTentativa] = useState(0)

  // useEffect: carrega os dados quando a aplicação é montada.
  // Por que useEffect: buscar dados é um efeito colateral (acessa algo fora do
  // React) e não pode acontecer durante a renderização.
  // Ciclo de vida:
  //   1. Montagem: a tela aparece com "carregando"; depois o efeito roda e busca os dados.
  //   2. Atualização: quando os dados chegam, os setState redesenham a tela com a lista.
  //      Se "tentativa" mudar, o efeito roda outra vez.
  //   3. Desmontagem: a função de limpeza marca "ativo = false" para ignorar uma
  //      resposta que chegue depois. No modo de desenvolvimento, o StrictMode
  //      monta, desmonta e monta de novo para testar essa limpeza.
  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro(null)
      try {
        // As duas leituras acontecem em paralelo.
        const [listaProdutos, listaCategorias] = await Promise.all([
          produtosService.listarProdutos(),
          produtosService.listarCategorias(),
        ])
        if (!ativo) return
        setProdutos(listaProdutos)
        setCategorias(listaCategorias)
      } catch (falha) {
        if (!ativo) return
        setErro(falha.message || 'Erro ao carregar dados.')
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregar()

    // Limpeza: executada antes de rodar o efeito de novo e na desmontagem.
    return () => {
      ativo = false
    }
  }, [tentativa])

  // Pede uma nova leitura (usado no botão "Tentar novamente").
  const recarregar = useCallback(() => setTentativa((t) => t + 1), [])

  // Cadastra e acrescenta o produto à lista. A forma funcional
  // setProdutos((lista) => ...) garante que usamos a lista mais recente.
  const adicionar = useCallback(async (dados) => {
    const novo = await produtosService.criarProduto(dados)
    setProdutos((lista) => [...lista, novo])
    return novo
  }, [])

  // Atualiza o produto e substitui a versão antiga na lista.
  const atualizar = useCallback(async (id, dados) => {
    const atualizado = await produtosService.atualizarProduto(id, dados)
    setProdutos((lista) => lista.map((p) => (p.id === id ? atualizado : p)))
    return atualizado
  }, [])

  // Exclui o produto e o remove da lista.
  const excluir = useCallback(async (id) => {
    await produtosService.excluirProduto(id)
    setProdutos((lista) => lista.filter((p) => p.id !== id))
  }, [])

  return { produtos, categorias, carregando, erro, recarregar, adicionar, atualizar, excluir }
}
