// Componente de estrutura Rodape.
//
// Rodapé comum a todas as páginas.
export default function Rodape() {
  const ano = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="rodape__interno">
        <p>PetGrid Hub {ano}. Gestão de produtos e estoque de pet shop.</p>
      </div>
    </footer>
  )
}
