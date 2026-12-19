// Componente de feedback ModalConfirmacao.
//
// Janela de confirmação para ações críticas, como excluir um produto.
// Substitui o window.confirm() da versão anterior por uma janela com a
// identidade visual do sistema.
//
// Comportamento:
//   - o foco vai para "Cancelar" ao abrir (opção segura) e volta ao elemento
//     anterior ao fechar;
//   - a tecla Esc e o clique fora da janela cancelam;
//   - a tecla Tab circula apenas entre os botões do modal;
//   - durante a exclusão, o botão mostra "Excluindo..." e nada pode ser clicado.
//
// Props:
//   aberto            mostra ou esconde o modal
//   titulo            título da janela
//   children          texto da pergunta
//   textoConfirmar    texto do botão de confirmação
//   aoConfirmar       função chamada ao confirmar
//   aoCancelar        função chamada ao cancelar
//   processando       true enquanto a ação confirmada está em andamento
import { useEffect, useId, useRef } from 'react'
import Botao from '../reutilizaveis/Botao'

export default function ModalConfirmacao({
  aberto,
  titulo,
  children,
  textoConfirmar = 'Confirmar',
  aoConfirmar,
  aoCancelar,
  processando = false,
}) {
  const idTitulo = useId()
  const idDescricao = useId()

  // useRef: referências a elementos da tela, sem provocar nova renderização.
  const refJanela = useRef(null)
  const refCancelar = useRef(null)

  // Guarda os valores mais recentes para usar dentro do efeito sem reiniciá-lo.
  const refEstado = useRef({ aoCancelar, processando })
  useEffect(() => {
    refEstado.current = { aoCancelar, processando }
  })

  // useEffect: roda quando o modal abre. Coloca o foco, escuta o teclado e
  // bloqueia a rolagem da página. A limpeza desfaz tudo quando o modal fecha.
  useEffect(() => {
    if (!aberto) return undefined

    const focoAnterior = document.activeElement
    refCancelar.current?.focus()
    document.body.classList.add('sem-rolagem')

    function aoTeclar(evento) {
      if (evento.key === 'Escape' && !refEstado.current.processando) {
        refEstado.current.aoCancelar()
      }
      // Mantém o foco dentro do modal ao usar Tab e Shift+Tab.
      if (evento.key === 'Tab' && refJanela.current) {
        const focaveis = refJanela.current.querySelectorAll('button:not([disabled])')
        if (focaveis.length === 0) return
        const primeiro = focaveis[0]
        const ultimo = focaveis[focaveis.length - 1]
        if (evento.shiftKey && document.activeElement === primeiro) {
          evento.preventDefault()
          ultimo.focus()
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault()
          primeiro.focus()
        }
      }
    }

    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.classList.remove('sem-rolagem')
      focoAnterior?.focus?.()
    }
  }, [aberto])

  if (!aberto) return null

  // Clique no fundo escuro (fora da janela) cancela.
  function aoClicarFundo(evento) {
    if (evento.target === evento.currentTarget && !processando) aoCancelar()
  }

  return (
    <div className="modal-fundo" onClick={aoClicarFundo}>
      <div
        ref={refJanela}
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        aria-describedby={idDescricao}
      >
        <h2 id={idTitulo} className="modal__titulo">
          {titulo}
        </h2>
        <div id={idDescricao} className="modal__texto">
          {children}
        </div>
        <div className="modal__acoes">
          <Botao ref={refCancelar} variante="secundario" onClick={aoCancelar} desabilitado={processando}>
            Cancelar
          </Botao>
          <Botao
            variante="perigo"
            icone="🗑️"
            onClick={aoConfirmar}
            carregando={processando}
            textoCarregando="Excluindo..."
          >
            {textoConfirmar}
          </Botao>
        </div>
      </div>
    </div>
  )
}
