// Hook personalizado useTituloPagina.
//
// O que faz: altera o título da aba do navegador conforme a página aberta.
// Por que existe: todas as páginas precisam disso; o hook evita repetir o mesmo
// useEffect em cada uma.
// O que acontece na tela: a aba mostra, por exemplo, "Produtos | PetGrid Hub",
// o que ajuda quem usa várias abas e leitores de tela.
import { useEffect } from 'react'

const NOME_SISTEMA = 'PetGrid Hub'

export function useTituloPagina(titulo) {
  // useEffect: roda depois da renderização e de novo sempre que "titulo" mudar
  // (por exemplo, quando o nome do produto carrega na página de detalhes).
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${NOME_SISTEMA}` : NOME_SISTEMA
  }, [titulo])
}
