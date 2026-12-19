// Componente de feedback Carregando.
//
// Indicador animado exibido enquanto os dados são lidos.
// role="status" faz o leitor de tela anunciar o texto.
//
// Props:
//   texto   mensagem exibida ao lado do indicador

export default function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="carregando" role="status">
      <span className="carregando__indicador" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  )
}
