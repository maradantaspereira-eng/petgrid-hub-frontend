// Componente reutilizável Botao.
//
// Um único componente para todos os botões do sistema: salvar, cancelar, editar,
// excluir, alternar visualização, tentar novamente e confirmar no modal.
// A aparência muda pela prop "variante" e o texto vem em "children".
//
// Props:
//   children           texto do botão
//   variante           primario | secundario | perigo | editar | alternar | fantasma
//   tipo               button | submit (atributo type do HTML)
//   onClick            função chamada no clique
//   dica               texto da tooltip exibida ao passar o mouse ou focar pelo teclado
//   rotuloAcessivel    nome completo lido por leitores de tela (ex.: "Editar Coleira")
//   ativo              true/false para botões de alternância (aria-pressed)
//   carregando         mostra um indicador girando e bloqueia novos cliques
//   textoCarregando    texto exibido enquanto carrega (ex.: "Salvando...")
//   desabilitado       bloqueia o botão
//   compacto           versão menor, usada dentro da tabela
//   larguraTotal       ocupa toda a largura disponível
//   ref                referência ao <button> (React 19 aceita ref como prop),
//                      usada pelo modal para colocar o foco no botão
import { useId } from 'react'

export default function Botao({
  children,
  variante = 'primario',
  tipo = 'button',
  onClick,
  dica,
  rotuloAcessivel,
  ativo,
  carregando = false,
  textoCarregando,
  desabilitado = false,
  compacto = false,
  larguraTotal = false,
  ref,
}) {
  // useId: cria um id único e estável para ligar o botão à sua tooltip
  // (aria-describedby), mesmo que o Botao apareça várias vezes na tela.
  const idDica = useId()

  const classes = [
    'botao',
    `botao--${variante}`,
    compacto && 'botao--compacto',
    larguraTotal && 'botao--largura-total',
    ativo && 'botao--ativo',
    carregando && 'botao--carregando',
  ]
    .filter(Boolean)
    .join(' ')

  const botao = (
    <button
      ref={ref}
      type={tipo}
      className={classes}
      onClick={onClick}
      disabled={desabilitado || carregando}
      aria-label={rotuloAcessivel}
      aria-pressed={ativo === undefined ? undefined : ativo}
      aria-busy={carregando || undefined}
      aria-describedby={dica ? idDica : undefined}
    >
      {carregando && <span className="botao__spinner" aria-hidden="true" />}
      {(children || (carregando && textoCarregando)) && (
        <span>{carregando && textoCarregando ? textoCarregando : children}</span>
      )}
    </button>
  )

  // Sem dica, devolve só o botão. Com dica, envolve o botão para posicionar a tooltip.
  if (!dica) return botao

  return (
    <span className={`botao-com-dica${larguraTotal ? ' botao-com-dica--largura-total' : ''}`}>
      {botao}
      <span id={idDica} role="tooltip" className="dica">
        {dica}
      </span>
    </span>
  )
}
