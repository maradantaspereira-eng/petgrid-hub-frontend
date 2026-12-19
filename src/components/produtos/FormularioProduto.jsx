// Componente FormularioProduto.
//
// Formulário usado no cadastro (/produtos/novo) e na edição (/produtos/:id/editar).
// A página decide o que fazer ao salvar e ao cancelar; o formulário cuida dos
// campos, da validação e do feedback visual.
//
// Props:
//   categorias        lista de categorias para o seletor
//   valoresIniciais   produto a editar (omitido no cadastro)
//   textoSalvar       texto do botão principal
//   aoSalvar          função assíncrona que recebe os valores e grava
//   aoCancelar        função chamada no botão "Cancelar"
import { useState } from 'react'
import Botao from '../reutilizaveis/Botao'
import CampoFormulario from '../reutilizaveis/CampoFormulario'
import Alerta from '../feedback/Alerta'
import { hojeISO } from '../../utils/datas'
import { formatarPercentual } from '../../utils/formatacao'

const OPCOES_TIPO_PET = [
  { valor: '', rotulo: 'Selecione' },
  { valor: 'Cães', rotulo: 'Cães' },
  { valor: 'Gatos', rotulo: 'Gatos' },
  { valor: 'Aves', rotulo: 'Aves' },
  { valor: 'Roedores', rotulo: 'Roedores' },
  { valor: 'Peixes', rotulo: 'Peixes' },
  { valor: 'Todos', rotulo: 'Todos' },
]

const OPCOES_UNIDADE = [
  { valor: 'UN', rotulo: 'UN (unidade)' },
  { valor: 'KG', rotulo: 'KG (quilo)' },
  { valor: 'L', rotulo: 'L (litro)' },
  { valor: 'PCT', rotulo: 'PCT (pacote)' },
]

// Ordem dos campos na tela. Usada para levar o foco ao primeiro campo com erro.
const ORDEM_CAMPOS = [
  'nome',
  'codigo_barras',
  'marca',
  'categoria_id',
  'tipo_pet',
  'unidade_venda',
  'lote',
  'estoque_atual',
  'estoque_minimo',
  'custo_aquisicao',
  'preco_venda',
  'data_entrada',
  'data_validade',
]

// Converte o produto em valores de formulário. Os campos HTML trabalham com
// texto, por isso números e nulos viram texto.
function valoresDoProduto(produto) {
  if (!produto) {
    return {
      nome: '',
      codigo_barras: '',
      marca: '',
      categoria_id: '',
      tipo_pet: '',
      unidade_venda: 'UN',
      lote: '',
      estoque_atual: '0',
      estoque_minimo: '0',
      custo_aquisicao: '0',
      preco_venda: '0',
      data_entrada: hojeISO(),
      data_validade: '',
    }
  }
  const valores = {}
  for (const campo of ORDEM_CAMPOS) {
    valores[campo] = produto[campo] === null || produto[campo] === undefined ? '' : String(produto[campo])
  }
  return valores
}

// Valida um número: vazio é aceito (vira zero), negativo não.
function erroNumero(texto, { inteiro = false } = {}) {
  if (texto === '') return null
  const numero = Number(texto)
  if (Number.isNaN(numero)) return 'Informe um número válido.'
  if (numero < 0) return 'O valor não pode ser negativo.'
  if (inteiro && !Number.isInteger(numero)) return 'Informe um número inteiro.'
  return null
}

// Regras de validação do formulário. Função pura: recebe os valores e devolve
// um objeto { campo: mensagem } apenas com os campos inválidos.
function validar(valores) {
  const erros = {}

  if (valores.nome.trim() === '') erros.nome = 'Informe o nome do produto.'
  if (valores.categoria_id === '') erros.categoria_id = 'Selecione uma categoria.'

  const numeros = [
    ['estoque_atual', true],
    ['estoque_minimo', true],
    ['custo_aquisicao', false],
    ['preco_venda', false],
  ]
  for (const [campo, inteiro] of numeros) {
    const mensagem = erroNumero(valores[campo], { inteiro })
    if (mensagem) erros[campo] = mensagem
  }

  // Datas em AAAA-MM-DD podem ser comparadas como texto.
  if (valores.data_entrada && valores.data_validade && valores.data_validade < valores.data_entrada) {
    erros.data_validade = 'A validade não pode ser anterior à data de entrada.'
  }

  return erros
}

export default function FormularioProduto({
  categorias,
  valoresIniciais,
  textoSalvar = 'Salvar',
  aoSalvar,
  aoCancelar,
}) {
  // useState: valores digitados. Cada campo é "controlado": o que aparece no
  // campo é sempre o que está no estado.
  const [valores, setValores] = useState(() => valoresDoProduto(valoresIniciais))

  // useState: mensagens de erro de cada campo.
  const [erros, setErros] = useState({})

  // useState: true enquanto o "servidor" processa o envio.
  const [salvando, setSalvando] = useState(false)

  // useState: erro devolvido pelo serviço ao salvar (ex.: API desligada).
  const [erroEnvio, setErroEnvio] = useState(null)

  // Cria a função de alteração de um campo: atualiza o valor e apaga o erro
  // daquele campo, dando retorno imediato de que o problema foi corrigido.
  function alterar(campo) {
    return (novoValor) => {
      setValores((atual) => ({ ...atual, [campo]: novoValor }))
      if (erros[campo]) {
        setErros((atual) => {
          const { [campo]: _removido, ...resto } = atual
          return resto
        })
      }
    }
  }

  async function aoEnviar(evento) {
    // Impede o recarregamento da página, comportamento padrão do <form>.
    evento.preventDefault()

    const novosErros = validar(valores)
    setErros(novosErros)

    // Com erro, leva o foco ao primeiro campo inválido e não envia.
    const primeiroInvalido = ORDEM_CAMPOS.find((campo) => novosErros[campo])
    if (primeiroInvalido) {
      document.getElementById(primeiroInvalido)?.focus()
      return
    }

    setSalvando(true)
    setErroEnvio(null)
    try {
      await aoSalvar(valores)
      // Em caso de sucesso, a página navega para outra rota e o formulário sai da tela.
    } catch (falha) {
      setErroEnvio(falha.message || 'Não foi possível salvar o produto.')
      setSalvando(false)
    }
  }

  // Valor derivado: calculado a cada renderização, sem precisar de estado próprio.
  const custo = Number(valores.custo_aquisicao) || 0
  const preco = Number(valores.preco_venda) || 0
  const ajudaPreco =
    preco > 0
      ? `Margem estimada: ${formatarPercentual((preco - custo) / preco)}${preco < custo ? ' (abaixo do custo)' : ''}`
      : 'Informe o preço para ver a margem.'

  const opcoesCategoria = [
    { valor: '', rotulo: 'Selecione' },
    ...categorias.map((categoria) => ({ valor: String(categoria.id), rotulo: categoria.nome })),
  ]

  const quantidadeErros = Object.keys(erros).length

  return (
    // noValidate: desliga os balões nativos do navegador para usar as mensagens
    // próprias, iguais em todos os navegadores.
    <form className="formulario" onSubmit={aoEnviar} noValidate>
      {erroEnvio && (
        <Alerta tipo="erro" titulo="Não foi possível salvar">
          {erroEnvio}
        </Alerta>
      )}

      {quantidadeErros > 0 && (
        <Alerta tipo="aviso">
          Corrija {quantidadeErros === 1 ? 'o campo destacado' : `os ${quantidadeErros} campos destacados`} para
          continuar.
        </Alerta>
      )}

      <p className="formulario__nota">
        Campos com <span aria-hidden="true">*</span> são obrigatórios.
      </p>

      <fieldset className="formulario__grupo">
        <legend>Identificação</legend>
        <div className="grade-formulario">
          <CampoFormulario
            id="nome"
            rotulo="Nome do produto"
            obrigatorio
            valor={valores.nome}
            aoAlterar={alterar('nome')}
            erro={erros.nome}
            placeholder="Ex.: Ração Premium Adultos 15kg"
            maxLength={200}
          />
          <CampoFormulario
            id="codigo_barras"
            rotulo="Código de barras"
            valor={valores.codigo_barras}
            aoAlterar={alterar('codigo_barras')}
            placeholder="7891234567890"
            inputMode="numeric"
            maxLength={50}
          />
          <CampoFormulario
            id="marca"
            rotulo="Marca"
            valor={valores.marca}
            aoAlterar={alterar('marca')}
            placeholder="Ex.: Golden, Premier"
            maxLength={100}
          />
          <CampoFormulario
            id="categoria_id"
            rotulo="Categoria"
            tipo="select"
            obrigatorio
            valor={valores.categoria_id}
            aoAlterar={alterar('categoria_id')}
            opcoes={opcoesCategoria}
            erro={erros.categoria_id}
          />
          <CampoFormulario
            id="tipo_pet"
            rotulo="Tipo de pet"
            tipo="select"
            valor={valores.tipo_pet}
            aoAlterar={alterar('tipo_pet')}
            opcoes={OPCOES_TIPO_PET}
          />
          <CampoFormulario
            id="unidade_venda"
            rotulo="Unidade de venda"
            tipo="select"
            valor={valores.unidade_venda}
            aoAlterar={alterar('unidade_venda')}
            opcoes={OPCOES_UNIDADE}
          />
          <CampoFormulario
            id="lote"
            rotulo="Lote"
            valor={valores.lote}
            aoAlterar={alterar('lote')}
            placeholder="Ex.: LOTE-2026-09"
            maxLength={50}
          />
        </div>
      </fieldset>

      <fieldset className="formulario__grupo">
        <legend>Estoque e preços</legend>
        <div className="grade-formulario">
          <CampoFormulario
            id="estoque_atual"
            rotulo="Estoque atual"
            tipo="number"
            min="0"
            step="1"
            inputMode="numeric"
            valor={valores.estoque_atual}
            aoAlterar={alterar('estoque_atual')}
            erro={erros.estoque_atual}
          />
          <CampoFormulario
            id="estoque_minimo"
            rotulo="Estoque mínimo"
            tipo="number"
            min="0"
            step="1"
            inputMode="numeric"
            valor={valores.estoque_minimo}
            aoAlterar={alterar('estoque_minimo')}
            erro={erros.estoque_minimo}
            ajuda="Abaixo ou igual a este valor, o produto entra em alerta."
          />
          <CampoFormulario
            id="custo_aquisicao"
            rotulo="Custo de aquisição (R$)"
            tipo="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            valor={valores.custo_aquisicao}
            aoAlterar={alterar('custo_aquisicao')}
            erro={erros.custo_aquisicao}
          />
          <CampoFormulario
            id="preco_venda"
            rotulo="Preço de venda (R$)"
            tipo="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            valor={valores.preco_venda}
            aoAlterar={alterar('preco_venda')}
            erro={erros.preco_venda}
            ajuda={ajudaPreco}
          />
        </div>
      </fieldset>

      <fieldset className="formulario__grupo">
        <legend>Datas</legend>
        <div className="grade-formulario">
          <CampoFormulario
            id="data_entrada"
            rotulo="Data de entrada"
            tipo="date"
            valor={valores.data_entrada}
            aoAlterar={alterar('data_entrada')}
          />
          <CampoFormulario
            id="data_validade"
            rotulo="Data de validade"
            tipo="date"
            valor={valores.data_validade}
            aoAlterar={alterar('data_validade')}
            erro={erros.data_validade}
            ajuda="Deixe em branco se o produto não tiver validade."
          />
        </div>
      </fieldset>

      <div className="formulario__acoes">
        <Botao variante="secundario" onClick={aoCancelar} desabilitado={salvando}>
          Cancelar
        </Botao>
        <Botao tipo="submit" icone="💾" carregando={salvando} textoCarregando="Salvando...">
          {textoSalvar}
        </Botao>
      </div>
    </form>
  )
}
