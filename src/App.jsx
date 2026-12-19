// Componente raiz App.
//
// Responsabilidades:
//   1. chamar o hook useProdutos UMA única vez e guardar os dados aqui;
//   2. declarar as rotas da aplicação;
//   3. distribuir os dados e as funções às páginas por props.
//
// Como o App não é desmontado ao trocar de página, os dados alterados em
// memória (cadastro, edição, exclusão) continuam visíveis em todas as rotas.
import { Route, Routes } from 'react-router'
import Layout from './components/estrutura/Layout'
import { useProdutos } from './hooks/useProdutos'
import PaginaDetalhesProduto from './pages/PaginaDetalhesProduto'
import PaginaEditarProduto from './pages/PaginaEditarProduto'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada'
import PaginaNovoProduto from './pages/PaginaNovoProduto'
import PaginaPainel from './pages/PaginaPainel'
import PaginaProdutos from './pages/PaginaProdutos'

export default function App() {
  // Hook personalizado: devolve os dados, o estado da leitura e as funções de alteração.
  const { produtos, categorias, carregando, erro, recarregar, adicionar, atualizar, excluir } = useProdutos()

  // Props comuns às páginas que exibem dados.
  const dados = { produtos, categorias, carregando, erro }

  return (
    <Routes>
      {/* Rota "pai" sem caminho próprio: desenha o Layout (menu e rodapé) e,
          dentro dele, a página filha que corresponder ao endereço. */}
      <Route element={<Layout />}>
        <Route index element={<PaginaPainel {...dados} aoTentarNovamente={recarregar} />} />
        <Route
          path="produtos"
          element={<PaginaProdutos {...dados} aoTentarNovamente={recarregar} aoExcluir={excluir} />}
        />
        {/* Rota fixa "novo" tem prioridade sobre o parâmetro ":id". */}
        <Route
          path="produtos/novo"
          element={<PaginaNovoProduto categorias={categorias} carregando={carregando} erro={erro} aoAdicionar={adicionar} />}
        />
        <Route path="produtos/:id" element={<PaginaDetalhesProduto {...dados} aoExcluir={excluir} />} />
        <Route path="produtos/:id/editar" element={<PaginaEditarProduto {...dados} aoAtualizar={atualizar} />} />
        {/* Rota de erro: "*" captura qualquer endereço não declarado acima. */}
        <Route path="*" element={<PaginaNaoEncontrada />} />
      </Route>
    </Routes>
  )
}
