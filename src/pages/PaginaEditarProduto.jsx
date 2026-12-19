// Página Editar produto (rota "/produtos/:id/editar").
//
// Abre o formulário preenchido com os dados do produto do id da URL.
import { useNavigate, useParams } from 'react-router'
import Botao from '../components/reutilizaveis/Botao'
import Cartao from '../components/reutilizaveis/Cartao'
import Alerta from '../components/feedback/Alerta'
import Carregando from '../components/feedback/Carregando'
import FormularioProduto from '../components/produtos/FormularioProduto'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function PaginaEditarProduto({ produtos, categorias, carregando, erro, aoAtualizar }) {
  // useParams: lê o ":id" da URL "/produtos/:id/editar".
  // Chega como texto ("3") e é convertido em número para comparar com produto.id.
  const { id } = useParams()
  const idProduto = Number(id)
  const produto = produtos.find((p) => p.id === idProduto)

  // useNavigate: volta à lista depois de salvar e volta aos detalhes ao cancelar.
  const navigate = useNavigate()

  useTituloPagina(produto ? `Editar ${produto.nome}` : 'Editar produto')

  async function salvar(valores) {
    const atualizado = await aoAtualizar(idProduto, valores)
    navigate('/produtos', { state: { mensagem: `Produto "${atualizado.nome}" atualizado com sucesso.` } })
  }

  if (carregando) return <Carregando texto="Carregando produto..." />

  if (erro) {
    return (
      <Alerta tipo="erro" titulo="Erro ao carregar dados">
        {erro}
      </Alerta>
    )
  }

  // Tratamento de id inexistente.
  if (!produto) {
    return (
      <div className="pagina pagina--estreita">
        <h1 className="titulo-pagina">Produto não encontrado</h1>
        <Alerta
          tipo="aviso"
          acoes={
            <Botao icone="📦" onClick={() => navigate('/produtos')}>
              Ver lista de produtos
            </Botao>
          }
        >
          Não é possível editar: não existe produto com o código <strong>{id}</strong>.
        </Alerta>
      </div>
    )
  }

  return (
    <div className="pagina pagina--estreita">
      <h1 className="titulo-pagina">Editar produto</h1>
      <p className="subtitulo-pagina">{produto.nome}</p>

      <Cartao elemento="section">
        <FormularioProduto
          // key: se o id mudar, o React recria o formulário com os novos valores iniciais.
          key={produto.id}
          categorias={categorias}
          valoresIniciais={produto}
          textoSalvar="Salvar alterações"
          aoSalvar={salvar}
          aoCancelar={() => navigate(`/produtos/${produto.id}`)}
        />
      </Cartao>
    </div>
  )
}
