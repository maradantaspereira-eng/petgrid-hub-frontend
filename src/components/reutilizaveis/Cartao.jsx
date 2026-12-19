// Componente reutilizável Cartao.
//
// Caixa com borda, cabeçalho opcional, conteúdo e rodapé de ações.
// Usa composição: o que vai dentro do cartão é passado em "children", então o
// mesmo componente serve para os indicadores do painel, os produtos da lista,
// os detalhes do produto e o formulário.
//
// Props:
//   titulo        texto do cabeçalho
//   nivelTitulo   nível do título (2 = <h2>, 3 = <h3>...), para manter a hierarquia da página
//   icone         emoji ou símbolo antes do título
//   extra         conteúdo extra no cabeçalho (ex.: etiquetas de situação)
//   variante      padrao | alerta | sucesso | perigo | info (cor da borda de destaque)
//   acoes         botões exibidos no rodapé do cartão
//   children      conteúdo principal
//   elemento      tag HTML usada (article, section, div)
//   className     classes extras para ajustes de layout

export default function Cartao({
  titulo,
  nivelTitulo = 2,
  icone,
  extra,
  variante = 'padrao',
  acoes,
  children,
  elemento: Elemento = 'article',
  className = '',
}) {
  // Escolhe a tag do título dinamicamente: h2, h3, h4...
  const Titulo = `h${nivelTitulo}`

  return (
    <Elemento className={`cartao cartao--${variante} ${className}`.trim()}>
      {(titulo || extra) && (
        <header className="cartao__cabecalho">
          {titulo && (
            <Titulo className="cartao__titulo">
              {icone && (
                <span className="cartao__icone" aria-hidden="true">
                  {icone}
                </span>
              )}
              {titulo}
            </Titulo>
          )}
          {extra && <div className="cartao__extra">{extra}</div>}
        </header>
      )}

      <div className="cartao__conteudo">{children}</div>

      {acoes && <footer className="cartao__acoes">{acoes}</footer>}
    </Elemento>
  )
}
