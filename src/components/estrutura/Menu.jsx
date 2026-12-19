// Componente de estrutura Menu.
//
// Barra de navegação superior, igual em todas as páginas.
// No celular, os links ficam recolhidos atrás do botão "Menu".
import { useState } from 'react'
import { Link, useLocation } from 'react-router'

// Links do menu. "estaAtivo" decide, a partir do endereço atual, se o link
// corresponde à página aberta.
const LINKS = [
  {
    para: '/',
    rotulo: 'Painel',
    icone: '📊',
    estaAtivo: (caminho) => caminho === '/',
  },
  {
    para: '/produtos',
    rotulo: 'Produtos',
    icone: '📦',
    // Lista, detalhes e edição pertencem à seção "Produtos".
    estaAtivo: (caminho) => caminho.startsWith('/produtos') && caminho !== '/produtos/novo',
  },
  {
    para: '/produtos/novo',
    rotulo: 'Novo produto',
    icone: '➕',
    estaAtivo: (caminho) => caminho === '/produtos/novo',
  },
]

export default function Menu() {
  // useLocation: lê a URL atual.
  // Por que foi escolhido: o menu precisa saber qual página está aberta para
  // destacá-la; o useLocation devolve o "pathname" (ex.: "/produtos/3").
  // O que acontece na tela: o link da página aberta fica com fundo destacado
  // e recebe aria-current="page", anunciado pelos leitores de tela.
  const { pathname } = useLocation()

  // useState: controla se o menu recolhido do celular está aberto.
  const [aberto, setAberto] = useState(false)

  return (
    <header className="menu">
      <div className="menu__interno">
        <Link to="/" className="menu__marca" onClick={() => setAberto(false)}>
          <span aria-hidden="true">🐾</span> PetGrid Hub
        </Link>

        {/* Botão visível só em telas pequenas (ver layout.css). */}
        <button
          type="button"
          className="menu__alternar"
          aria-expanded={aberto}
          aria-controls="menu-links"
          onClick={() => setAberto((valor) => !valor)}
        >
          <span aria-hidden="true">{aberto ? '✕' : '☰'}</span> Menu
        </button>

        <nav aria-label="Navegação principal">
          <ul id="menu-links" className={`menu__links${aberto ? ' menu__links--aberto' : ''}`}>
            {LINKS.map((link) => {
              const ativo = link.estaAtivo(pathname)
              return (
                <li key={link.para}>
                  <Link
                    to={link.para}
                    className={`menu__link${ativo ? ' menu__link--ativo' : ''}`}
                    aria-current={ativo ? 'page' : undefined}
                    onClick={() => setAberto(false)}
                  >
                    <span aria-hidden="true">{link.icone}</span> {link.rotulo}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
