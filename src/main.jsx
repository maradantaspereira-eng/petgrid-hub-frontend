// Ponto de entrada da aplicação React, referenciado pelo index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'

// Fonte Archivo (pesos e larguras variáveis), servida pelo próprio site.
import '@fontsource-variable/archivo/wdth.css'

// Estilos globais, na ordem: variáveis, base, estrutura, componentes e páginas.
import './styles/variaveis.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/componentes.css'
import './styles/paginas.css'

// createRoot: liga o React ao <div id="root"> do index.html.
// StrictMode: no desenvolvimento, executa verificações extras (por exemplo,
// monta os efeitos duas vezes para revelar limpezas esquecidas). Não afeta o build.
// BrowserRouter: ativa o React Router usando o histórico do navegador, com
// endereços limpos como /produtos/3.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
