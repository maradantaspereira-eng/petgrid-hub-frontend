// Componente EtiquetaPreco.
//
// Etiqueta de gôndola: preço em destaque e código de barras do produto.
// Sem código EAN-13 válido, mostra apenas o preço.
//
// Props:
//   preco          preço de venda
//   codigoBarras   texto com os 13 dígitos (opcional)
import { modulosEan13 } from '../../utils/codigoBarras'
import { formatarMoeda } from '../../utils/formatacao'

export default function EtiquetaPreco({ preco, codigoBarras }) {
  const precoCompleto = formatarMoeda(preco)
  const [reais, centavos] = precoCompleto.replace(/[^\d.,]/g, '').split(',')
  const modulos = modulosEan13(codigoBarras)

  return (
    <div className="etiqueta-preco">
      {/* O leitor de tela lê o preço inteiro, e não as três partes separadas. */}
      <span className="visualmente-oculto">{precoCompleto}</span>
      <span className="etiqueta-preco__valor" aria-hidden="true">
        <small>R$</small>
        {reais}
        <small>,{centavos}</small>
      </span>

      {modulos && (
        <svg className="codigo-barras" viewBox="0 0 95 46" role="img" aria-label={`Código de barras ${codigoBarras}`}>
          <path
            d={[...modulos].map((m, x) => (m === '1' ? `M${x} 0h1v34h-1z` : '')).join('')}
            shapeRendering="crispEdges"
          />
          <text x="0" y="45" fontSize="11" textLength="95">
            {codigoBarras}
          </text>
        </svg>
      )}
    </div>
  )
}
