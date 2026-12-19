// Componente reutilizável CampoFormulario.
//
// Junta rótulo (<label>), controle (<input> ou <select>), texto de ajuda e
// mensagem de erro. É usado nos 13 campos do cadastro e da edição e também na
// busca e nos filtros da lista de produtos.
//
// Props:
//   id               id do controle; liga o <label> ao campo (obrigatório)
//   rotulo           texto do <label>
//   tipo             text | number | date | search | select
//   valor            valor atual (componente controlado pelo estado da página)
//   aoAlterar        função chamada com o novo valor a cada alteração
//   opcoes           lista { valor, rotulo } usada quando tipo = "select"
//   obrigatorio      mostra o asterisco e marca o campo como obrigatório
//   erro             mensagem de erro; deixa a borda vermelha e é lida pelo leitor de tela
//   ajuda            texto de apoio abaixo do campo
//   ocultarRotulo    esconde o rótulo visualmente, mas mantém para leitores de tela
//   ...atributos     outros atributos do HTML (placeholder, min, step, autoComplete...)

export default function CampoFormulario({
  id,
  rotulo,
  tipo = 'text',
  valor,
  aoAlterar,
  opcoes = [],
  obrigatorio = false,
  erro,
  ajuda,
  ocultarRotulo = false,
  ...atributos
}) {
  // Ids das mensagens, para que o leitor de tela leia a ajuda e o erro junto com o campo.
  const idAjuda = ajuda ? `${id}-ajuda` : null
  const idErro = erro ? `${id}-erro` : null
  const descritoPor = [idAjuda, idErro].filter(Boolean).join(' ') || undefined

  // Atributos comuns ao <input> e ao <select>.
  const propriedadesControle = {
    id,
    name: id,
    className: 'campo__controle',
    value: valor ?? '',
    onChange: (evento) => aoAlterar(evento.target.value),
    'aria-required': obrigatorio || undefined,
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': descritoPor,
    ...atributos,
  }

  return (
    <div className={`campo${erro ? ' campo--erro' : ''}`}>
      <label htmlFor={id} className={ocultarRotulo ? 'visualmente-oculto' : 'campo__rotulo'}>
        {rotulo}
        {obrigatorio && (
          <span className="campo__obrigatorio" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      {tipo === 'select' ? (
        <select {...propriedadesControle}>
          {opcoes.map((opcao) => (
            <option key={opcao.valor} value={opcao.valor}>
              {opcao.rotulo}
            </option>
          ))}
        </select>
      ) : (
        <input type={tipo} {...propriedadesControle} />
      )}

      {ajuda && (
        <small id={idAjuda} className="campo__ajuda">
          {ajuda}
        </small>
      )}

      {erro && (
        <span id={idErro} className="campo__erro">
          {erro}
        </span>
      )}
    </div>
  )
}
