// Componente de estrutura Rodape.
//
// Rodapé comum a todas as páginas. Mostra de onde vêm os dados, para que
// fique claro se a aplicação está usando o JSON simulado ou a API.
import { API_URL, USAR_API } from '../../services/produtosService'

export default function Rodape() {
  const ano = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="rodape__interno">
        <p>PetGrid Hub {ano}. Gestão de produtos e estoque de pet shop.</p>
        <p className="rodape__modo">
          <span className={`rodape__ponto${USAR_API ? ' rodape__ponto--api' : ''}`} aria-hidden="true" />
          {USAR_API ? `Dados da API: ${API_URL}` : 'Dados simulados: arquivos JSON locais'}
        </p>
      </div>
    </footer>
  )
}
