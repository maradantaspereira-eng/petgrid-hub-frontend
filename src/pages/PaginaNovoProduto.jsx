// Página Novo produto (rota "/produtos/novo").
//
// Exibe o formulário vazio. Ao salvar, cadastra o produto e volta à lista com
// uma mensagem de sucesso.
import { useNavigate } from 'react-router'
import Cartao from '../components/reutilizaveis/Cartao'
import Alerta from '../components/feedback/Alerta'
import Carregando from '../components/feedback/Carregando'
import FormularioProduto from '../components/produtos/FormularioProduto'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function PaginaNovoProduto({ categorias, carregando, erro, aoAdicionar }) {
  useTituloPagina('Novo produto')

  // useNavigate: redirecionamento de rotas.
  // Por que foi escolhido: depois de salvar (uma ação assíncrona), é preciso
  // mudar de página pelo código; um <Link> só funciona com clique do usuário.
  // O que acontece na tela: a lista de produtos abre com o aviso de sucesso,
  // enviado no "state" da navegação.
  const navigate = useNavigate()

  async function salvar(valores) {
    const produto = await aoAdicionar(valores)
    navigate('/produtos', { state: { mensagem: `Produto "${produto.nome}" cadastrado com sucesso.` } })
  }

  return (
    <div className="pagina pagina--estreita">
      <h1 className="titulo-pagina">Novo produto</h1>

      {carregando && <Carregando texto="Carregando categorias..." />}

      {erro && (
        <Alerta tipo="erro" titulo="Erro ao carregar dados">
          {erro}
        </Alerta>
      )}

      {!carregando && !erro && (
        <Cartao elemento="section">
          <FormularioProduto
            categorias={categorias}
            textoSalvar="Cadastrar produto"
            aoSalvar={salvar}
            // useNavigate também no cancelar: volta para a lista sem salvar.
            aoCancelar={() => navigate('/produtos')}
          />
        </Cartao>
      )}
    </div>
  )
}
