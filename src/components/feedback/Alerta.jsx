// Componente de feedback Alerta.
//
// Mensagem de sucesso, erro, aviso ou informação. Pode ter botão de fechar e
// pode sumir sozinha depois de alguns segundos (usado na mensagem de sucesso).
//
// Props:
//   tipo         sucesso | erro | aviso | info
//   titulo       título em negrito (opcional)
//   children     texto da mensagem
//   aoFechar     função chamada ao fechar; se existir, mostra o botão "✕"
//   autoFechar   tempo em milissegundos para fechar sozinho (opcional)
//   acoes        botões extras (ex.: "Tentar novamente")
import { useEffect, useRef } from 'react'
import Botao from '../reutilizaveis/Botao'

const ICONES = {
  sucesso: '✅',
  erro: '⛔',
  aviso: '⚠️',
  info: 'ℹ️',
}

export default function Alerta({ tipo = 'info', titulo, children, aoFechar, autoFechar, acoes }) {
  // useRef: guarda a função aoFechar mais recente sem reiniciar o temporizador
  // a cada nova renderização da página que usa o alerta.
  const aoFecharRef = useRef(aoFechar)
  useEffect(() => {
    aoFecharRef.current = aoFechar
  })

  // useEffect com limpeza: agenda o fechamento automático e cancela o
  // temporizador se o alerta sair da tela antes (desmontagem).
  useEffect(() => {
    if (!autoFechar) return undefined
    const temporizador = setTimeout(() => aoFecharRef.current?.(), autoFechar)
    return () => clearTimeout(temporizador)
  }, [autoFechar])

  // Erros usam role="alert" (lidos imediatamente); os demais, role="status".
  const papel = tipo === 'erro' ? 'alert' : 'status'

  return (
    <div className={`alerta alerta--${tipo}`} role={papel}>
      <span className="alerta__icone" aria-hidden="true">
        {ICONES[tipo]}
      </span>
      <div className="alerta__texto">
        {titulo && <strong className="alerta__titulo">{titulo}</strong>}
        <div>{children}</div>
        {acoes && <div className="alerta__acoes">{acoes}</div>}
      </div>
      {aoFechar && (
        <Botao variante="fantasma" compacto icone="✕" rotuloAcessivel="Fechar mensagem" onClick={aoFechar} />
      )}
    </div>
  )
}
