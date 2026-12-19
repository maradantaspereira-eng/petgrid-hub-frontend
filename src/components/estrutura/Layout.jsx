// Componente de estrutura Layout.
//
// Moldura comum a todas as rotas: menu no topo, conteúdo da página no meio e
// rodapé embaixo. O <Outlet /> do React Router é o lugar onde a página da rota
// atual é desenhada.
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Menu from './Menu'
import Rodape from './Rodape'

export default function Layout() {
  // useLocation: lê a URL atual para saber quando a página muda.
  const { pathname } = useLocation()

  // useEffect: sempre que o endereço muda, volta ao topo da página.
  // Sem isso, ao clicar em um produto no fim da lista, a página de detalhes
  // abriria já rolada para baixo.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="aplicacao">
      {/* Atalho para quem navega pelo teclado pular direto ao conteúdo. */}
      <a href="#conteudo" className="pular-para-conteudo">
        Pular para o conteúdo
      </a>

      <Menu />

      <main id="conteudo" className="conteudo" tabIndex={-1}>
        <Outlet />
      </main>

      <Rodape />
    </div>
  )
}
