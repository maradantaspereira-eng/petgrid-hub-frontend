// Página 404 (rota "*").
//
// Exibida para qualquer endereço que não corresponda a nenhuma rota.
// A rota "*" é declarada por último no App e funciona como "qualquer outro caminho".
import { useLocation, useNavigate } from 'react-router'
import Botao from '../components/reutilizaveis/Botao'
import Cartao from '../components/reutilizaveis/Cartao'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function PaginaNaoEncontrada() {
  useTituloPagina('Página não encontrada')

  // useLocation: leitura da URL atual.
  // Por que foi escolhido: para mostrar ao usuário exatamente qual endereço
  // digitado não existe.
  // O que acontece na tela: aparece, por exemplo, "/estoque/123 não existe".
  const location = useLocation()

  // useNavigate: os botões levam de volta a páginas válidas.
  const navigate = useNavigate()

  return (
    <div className="pagina pagina--estreita pagina-404">
      <Cartao elemento="section" variante="info">
        <p className="pagina-404__codigo" aria-hidden="true">
          404
        </p>
        <h1 className="titulo-pagina">Página não encontrada</h1>
        <p>
          O endereço <code className="pagina-404__endereco">{location.pathname}</code> não existe neste sistema.
        </p>
        <div className="pagina-404__acoes">
          <Botao icone="📊" onClick={() => navigate('/')}>
            Ir para o painel
          </Botao>
          <Botao variante="secundario" icone="📦" onClick={() => navigate('/produtos')}>
            Ver produtos
          </Botao>
          <Botao variante="fantasma" icone="←" onClick={() => navigate(-1)}>
            Voltar
          </Botao>
        </div>
      </Cartao>
    </div>
  )
}
