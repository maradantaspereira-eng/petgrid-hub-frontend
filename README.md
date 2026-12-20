# PetGrid Hub

Aplicação web em React para gestão de produtos e controle de estoque de pet shop.

---

## Sumário

1. [Sobre o projeto](#sobre-o-projeto)
2. [Funcionalidades do sistema](#funcionalidades-do-sistema)
3. [Páginas do sistema](#páginas-do-sistema)
4. [Tecnologias](#tecnologias)
5. [Instalação rápida](#instalação-rápida)
6. [Instalação detalhada do frontend](#instalação-detalhada-do-frontend)
7. [Build passo a passo](#build-passo-a-passo)
8. [Backend opcional](#backend-opcional)
9. [Estrutura de pastas](#estrutura-de-pastas)
10. [Componentes reutilizáveis](#componentes-reutilizáveis)
11. [Hooks utilizados](#hooks-utilizados)
12. [Dados simulados](#dados-simulados)
13. [Layout responsivo](#layout-responsivo)
14. [Conceitos-chave do React](#conceitos-chave-do-react)
15. [Problemas comuns](#problemas-comuns)
16. [Mudanças em relação à versão anterior](#mudanças-em-relação-à-versão-anterior)
17. [Autoria](#autoria)

---

## Sobre o projeto

**Problema.** Pet shops vendem itens com validade, como rações, petiscos e medicamentos. Sem controle, produtos vencem na prateleira e o estoque acaba sem aviso.

**Solução.** O PetGrid Hub reúne em um painel os indicadores do estoque. Ele mostra quais produtos estão com estoque baixo, vencidos ou perto de vencer.

**Objetivo do MVP.** Aplicar os conceitos de React: componentização, props, estado, hooks e roteamento de páginas. Os dados vêm de arquivos JSON que simulam um servidor.

**Evolução.** Esta é a segunda versão do frontend. A primeira foi feita com HTML, CSS e JavaScript puro e está preservada na tag [`v1-prova-anterior`](https://github.com/maradantaspereira-eng/petgrid-hub-frontend/tree/v1-prova-anterior).

> É uma aplicação web responsiva. Funciona no navegador do computador, do tablet e do celular. Não é um aplicativo móvel nativo.

---

## Funcionalidades do sistema

- **Painel de indicadores**: mostra o total de produtos, os alertas de estoque, o valor do estoque, a validade em alerta e as categorias.
- **Atalhos do painel**: os indicadores com alerta abrem a lista de produtos já filtrada.
- **Lista de produtos em alerta**: ordenada do caso mais grave (vencido) ao menos grave (estoque baixo).
- **Cadastro de produto**: formulário com validação e mensagens de erro em cada campo.
- **Edição de produto**: o mesmo formulário, já preenchido.
- **Exclusão com confirmação**: uma janela pede confirmação antes de excluir.
- **Detalhes do produto**: todos os dados, a margem de lucro e o valor em estoque.
- **Cartões ou tabela**: dois modos de visualização da lista.
- **Busca e filtros**: busca por nome ou marca, filtro por categoria e filtro por situação.
- **Alertas visuais**: etiquetas de estoque baixo, produto vencido e produto a vencer.
- **Feedback ao usuário**: indicador de carregamento, mensagens de sucesso e de erro, tooltips e aviso de lista vazia.
- **Página 404**: aparece para qualquer endereço inexistente.
- **API opcional**: pode usar o backend Flask no lugar dos arquivos JSON.

---

## Páginas do sistema

| Página | Rota | O que o usuário faz | Captura de tela |
|---|---|---|---|
| Painel | `/` | Vê os indicadores e os produtos em alerta. Clica em um indicador para abrir a lista filtrada. | ![Painel](docs/capturas/painel-1280.png) |
| Lista de produtos | `/produtos` | Busca, filtra, alterna entre cartões e tabela, edita e exclui. | ![Lista em cartões](docs/capturas/produtos-1280.png) ![Lista em tabela](docs/capturas/tabela-1280.png) |
| Cadastro | `/produtos/novo` | Preenche o formulário e cadastra um produto. | ![Cadastro](docs/capturas/novo-1280.png) |
| Detalhes | `/produtos/:id` | Vê todos os dados de um produto. Abre a edição ou exclui. | ![Detalhes](docs/capturas/detalhes-1280.png) |
| Edição | `/produtos/:id/editar` | Altera os dados e salva. | ![Edição](docs/capturas/editar-1280.png) |
| Página 404 | `*` (qualquer outra) | Vê o endereço inválido e volta a uma página válida. | ![Página 404](docs/capturas/404-1280.png) |

O `:id` é o código do produto. Exemplo: `/produtos/3` abre o produto 3. Se o código não existir, a página mostra "Produto não encontrado".

---

## Tecnologias

| Tecnologia | Versão | Finalidade |
|---|---|---|
| Node.js | 24.15.0 (mínimo 22.22.0) | Ambiente que executa o Vite e o npm |
| npm | 11.12.1 | Instala as dependências e executa os scripts |
| React | 19.3.1 | Biblioteca para construir a interface com componentes |
| React DOM | 19.3.1 | Desenha os componentes React no navegador |
| React Router | 8.5.5 (pacote `react-router`) | Navegação entre páginas e hooks de rota |
| Vite | 8.4.4 | Servidor de desenvolvimento e build de produção |
| @vitejs/plugin-react | 6.3.1 | Suporte a JSX e atualização instantânea no Vite |
| Archivo (`@fontsource-variable/archivo`) | 5.3.1 | Fonte do site, instalada com o projeto (licença aberta OFL) |
| CSS próprio | - | Estilos próprios, inspirados na gôndola de loja, sem framework |

> O React Router 8 exige Node.js 22.22.0 ou superior. Por isso essa é a versão mínima do projeto.

---

## Instalação rápida

Requisitos: **Git** e **Node.js 22.22 ou superior**.

```bash
git clone https://github.com/maradantaspereira-eng/petgrid-hub-frontend.git
cd petgrid-hub-frontend
npm install
npm run dev
```

Abra http://localhost:5173 no navegador. Não é preciso ligar o backend.

---

## Instalação detalhada do frontend

Siga estes passos se você nunca usou React.

### 1. Instale o Git e o Node.js

- Git: https://git-scm.com/downloads
- Node.js: https://nodejs.org (baixe a versão **LTS**, que já traz o npm)

### 2. Confira as instalações

Abra o terminal (no Windows, o Prompt de Comando ou o PowerShell) e execute um comando por vez:

```bash
git --version
```

Resultado esperado: algo como `git version 2.54.0`.

```bash
node -v
```

Resultado esperado: `v22.22.0` ou superior (exemplo: `v24.15.0`).

```bash
npm -v
```

Resultado esperado: um número de versão (exemplo: `11.12.1`).

### 3. Clone o repositório e entre na pasta

```bash
git clone https://github.com/maradantaspereira-eng/petgrid-hub-frontend.git
```

Resultado esperado: o Git cria a pasta `petgrid-hub-frontend`.

```bash
cd petgrid-hub-frontend
```

Resultado esperado: o terminal passa a trabalhar dentro da pasta do projeto.

### 4. Instale as dependências

```bash
npm install
```

Resultado esperado: o npm cria a pasta `node_modules` e termina com `found 0 vulnerabilities`. Esse passo é feito só uma vez.

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Resultado esperado:

```
VITE v8.4.4  ready in ... ms
➜  Local:   http://localhost:5173/
```

Abra http://localhost:5173 no navegador. Ao salvar um arquivo do projeto, a tela atualiza sozinha.

Para parar o servidor, pressione `Ctrl + C` no terminal.

---

## Build passo a passo

O build gera a versão final, otimizada, pronta para publicar.

### 1. Gere o build

```bash
npm run build
```

Resultado esperado:

```
vite v8.4.4 building client environment for production...
✓ 144 modules transformed.
dist/index.html                   0.82 kB
dist/assets/archivo-latin-wdth-normal-[hash].woff2      90.10 kB
dist/assets/pet-[hash].webp      94.68 kB
dist/assets/index-[hash].css     22.60 kB
dist/assets/index-[hash].js     306.18 kB
✓ built in ...ms
```

### 2. Confira a pasta `dist`

| Item | O que é |
|---|---|
| `dist/index.html` | Página de entrada, já apontando para os arquivos finais |
| `dist/assets/index-[hash].js` | Todo o JavaScript da aplicação, reduzido (minificado) |
| `dist/assets/index-[hash].css` | Todo o CSS, reduzido |
| `dist/assets/archivo-*.woff2` | Fonte Archivo. O navegador baixa só o arquivo de que precisa |
| `dist/assets/pet-[hash].webp` | Imagem do painel |
| `dist/dados/` | Os arquivos JSON, copiados da pasta `public` |
| `dist/favicon.png` | Ícone da aba do navegador |

O `[hash]` é um código que muda quando o conteúdo muda. Ele força o navegador a baixar a versão nova.

### 3. Confira o build localmente

```bash
npm run preview
```

Resultado esperado: `Local: http://localhost:4173/`. Abra esse endereço e navegue por todas as páginas.

> O `preview` serve apenas para conferir o build no seu computador. **Não é um servidor de produção.** Para publicar, envie o conteúdo de `dist` a um serviço de hospedagem de sites estáticos.

### 4. Opções usadas em `vite.config.js`

| Opção | Valor | O que faz |
|---|---|---|
| `plugins` | `[react()]` | Ativa o suporte a JSX e a atualização instantânea do React |
| `base` | `'/'` | Caminho público da aplicação. Com `/`, ela fica na raiz do domínio |
| `build.outDir` | `'dist'` | Pasta onde o build é gravado |
| `build.assetsDir` | `'assets'` | Subpasta de `dist` para JavaScript, CSS e imagens |
| `build.sourcemap` | `false` | Não gera mapas do código-fonte (`.map`) |
| `build.emptyOutDir` | `true` | Limpa a pasta `dist` antes de cada build |

Os valores de `build` acima são os padrões do Vite. Eles foram declarados apenas para fins didáticos. As opções `build.target` e `build.minify` não foram alteradas. Para personalizar o empacotador, o Vite 8 usa `build.rolldownOptions` (a antiga `build.rollupOptions` está obsoleta).

Documentação oficial do Vite:

- https://vite.dev/guide/build
- https://vite.dev/config/build-options

---

## Backend opcional

**O sistema funciona sem o backend.** Por padrão, ele lê os arquivos JSON da pasta `public/dados`.

Para usar a API Flask do [petgrid-hub-backend](https://github.com/maradantaspereira-eng/petgrid-hub-backend), siga os passos abaixo. Requisito: Python 3.

### 1. Clone o backend

```bash
git clone https://github.com/maradantaspereira-eng/petgrid-hub-backend.git
cd petgrid-hub-backend
```

### 2. Crie e ative o ambiente virtual

Windows (Prompt de Comando):

```bat
python -m venv env
env\Scripts\activate
```

Linux e macOS:

```bash
python3 -m venv env
source env/bin/activate
```

Resultado esperado: o início da linha do terminal mostra `(env)`.

> No PowerShell, se a ativação for bloqueada, execute antes `Set-ExecutionPolicy -Scope Process Bypass`. Se o comando `python` não for encontrado no Windows, use `py -m venv env`.

### 3. Instale as dependências do backend

```bash
pip install -r requirements.txt
```

### 4. Inicie a API

```bash
flask run --host 0.0.0.0 --port 5001 --reload
```

Resultado esperado: `Running on http://127.0.0.1:5001`. Deixe esse terminal aberto.

### 5. Configure o frontend para usar a API

Em outro terminal, na pasta do frontend, copie o arquivo de exemplo:

Linux e macOS:

```bash
cp .env.example .env
```

Windows:

```bat
copy .env.example .env
```

Abra o arquivo `.env` e altere a primeira variável para `true`:

```
VITE_USAR_API=true
VITE_API_URL=http://127.0.0.1:5001
```

### 6. Reinicie o frontend

Pare o `npm run dev` com `Ctrl + C` e execute de novo:

```bash
npm run dev
```

Para confirmar, abra a aba Rede (Network) das ferramentas do navegador: as requisições passam a ir para `http://127.0.0.1:5001`.

> O Vite grava o valor das variáveis no build. Se mudar o `.env`, repita o `npm run build`.

Se a API estiver desligada, a página mostra a mensagem "Não foi possível conectar à API" e o botão **Tentar novamente**.

![Mensagem com a API desligada](docs/capturas/api-desligada-768.png)

Rotas da API usadas pelo frontend:

| Ação na interface | Requisição |
|---|---|
| Abrir a aplicação | `GET /produtos` e `GET /categorias` |
| Cadastrar | `POST /produtos` e depois `GET /produtos/{id}` |
| Salvar edição | `PUT /produtos/{id}` e depois `GET /produtos/{id}` |
| Excluir | `DELETE /produtos/{id}` |

Os indicadores do painel são calculados no frontend com as mesmas regras da rota `GET /resumo` do backend. Assim os dois modos mostram o mesmo resultado.

---

## Estrutura de pastas

```
petgrid-hub-frontend/
├── docs/capturas/            # capturas de tela usadas neste README
├── public/
│   ├── dados/
│   │   ├── categorias.json   # 6 categorias (as mesmas do backend)
│   │   └── produtos.json     # 15 produtos fictícios
│   └── favicon.png           # ícone da aba
├── src/
│   ├── assets/
│   │   ├── produtos/         # 16 desenhos SVG (15 produtos e uma caixa genérica)
│   │   └── pet.webp          # imagem do painel (reduzida de 1,99 MB para 95 KB)
│   ├── components/
│   │   ├── reutilizaveis/    # os 4 componentes reutilizáveis
│   │   │   ├── Botao.jsx
│   │   │   ├── CampoFormulario.jsx
│   │   │   ├── Cartao.jsx
│   │   │   └── Etiqueta.jsx
│   │   ├── estrutura/        # moldura comum a todas as páginas
│   │   │   ├── Layout.jsx
│   │   │   ├── Menu.jsx
│   │   │   └── Rodape.jsx
│   │   ├── feedback/         # mensagens ao usuário
│   │   │   ├── Alerta.jsx
│   │   │   ├── Carregando.jsx
│   │   │   └── ModalConfirmacao.jsx
│   │   └── produtos/         # componentes específicos de produto
│   │       ├── CartaoProduto.jsx
│   │       ├── EtiquetaPreco.jsx
│   │       ├── FormularioProduto.jsx
│   │       ├── NivelEstoque.jsx
│   │       ├── Prateleira.jsx
│   │       └── TabelaProdutos.jsx
│   ├── hooks/
│   │   ├── useProdutos.js    # estado dos dados e funções de alteração
│   │   └── useTituloPagina.js
│   ├── pages/                # uma página por rota
│   │   ├── PaginaPainel.jsx
│   │   ├── PaginaProdutos.jsx
│   │   ├── PaginaNovoProduto.jsx
│   │   ├── PaginaDetalhesProduto.jsx
│   │   ├── PaginaEditarProduto.jsx
│   │   └── PaginaNaoEncontrada.jsx
│   ├── services/
│   │   └── produtosService.js  # único ponto de acesso aos dados (JSON ou API)
│   ├── styles/               # CSS dividido por responsabilidade
│   │   ├── variaveis.css     # cores, espaços e medidas
│   │   ├── base.css          # reset, fonte, foco visível
│   │   ├── layout.css        # menu, rodapé e grades responsivas
│   │   ├── componentes.css   # estilos dos componentes
│   │   └── paginas.css       # estilos de cada página
│   ├── utils/
│   │   ├── codigoBarras.js   # validação e desenho do código EAN-13
│   │   ├── datas.js          # conversão e cálculo de datas
│   │   ├── estoque.js        # regras de estoque, validade e filtros
│   │   └── formatacao.js     # moeda, data e percentual no padrão brasileiro
│   ├── App.jsx               # rotas e chamada única do useProdutos
│   └── main.jsx              # ponto de entrada do React
├── .env.example              # modelo das variáveis de ambiente
├── .gitignore
├── index.html                # entrada do Vite (fica na raiz)
├── package.json
├── vite.config.js
└── README.md
```

| Pasta | Função |
|---|---|
| `public/` | Arquivos copiados sem alteração para o build. Os JSON ficam aqui para serem lidos com `fetch` |
| `src/assets/` | Imagens importadas pelo código. O Vite otimiza e renomeia com hash |
| `src/components/` | Componentes, separados por papel: reutilizáveis, estrutura, feedback e produto |
| `src/hooks/` | Hooks personalizados |
| `src/pages/` | Um componente para cada rota |
| `src/services/` | Acesso aos dados. As páginas não chamam `fetch` diretamente |
| `src/utils/` | Funções puras de cálculo e formatação, sem React |
| `src/styles/` | Estilos globais |

Convenções de nomes:

- Componentes e páginas em PascalCase, com extensão `.jsx` (`CartaoProduto.jsx`).
- Hooks começam com `use` (`useProdutos.js`).
- Funções e variáveis em camelCase e em português (`calcularIndicadores`).
- Props de evento começam com `ao` (`aoSalvar`, `aoExcluir`), equivalente ao `on` do inglês.
- Classes CSS no padrão BEM: `bloco__elemento--variante` (`botao--perigo`, `cartao__titulo`).

---

## Componentes reutilizáveis

Os quatro componentes ficam em `src/components/reutilizaveis/`. Cada um é usado em vários lugares, com props diferentes.

### 1. `Botao`

Botão padrão do sistema, com variantes de cor, tooltip e estado de carregamento.

| Prop | Função |
|---|---|
| `children` | Texto do botão |
| `variante` | `primario`, `secundario`, `perigo`, `editar`, `alternar` ou `fantasma` |
| `tipo` | `button` ou `submit` |
| `onClick` | Função chamada no clique |
| `dica` | Texto da tooltip |
| `rotuloAcessivel` | Nome completo lido pelo leitor de tela, como "Editar Coleira" |
| `ativo` | Estado do botão de alternância (`aria-pressed`) |
| `carregando` e `textoCarregando` | Mostram um indicador girando e um texto como "Salvando..." |
| `desabilitado`, `compacto`, `larguraTotal` | Bloqueio, versão menor e largura total |

Onde aparece:

| Arquivo | Uso |
|---|---|
| `FormularioProduto.jsx` | Salvar (`submit`, com "Salvando...") e Cancelar |
| `CartaoProduto.jsx` | Editar e Excluir |
| `TabelaProdutos.jsx` | Editar e Excluir compactos, com tooltip |
| `PaginaProdutos.jsx` | Novo produto, alternar Cartões e Tabela, Limpar filtros, Tentar novamente |
| `PaginaDetalhesProduto.jsx` | Voltar, Editar e Excluir com tooltip |
| `ModalConfirmacao.jsx` | Cancelar e Excluir (com "Excluindo...") |
| `PaginaPainel.jsx`, `PaginaNaoEncontrada.jsx`, `Alerta.jsx` | Cadastrar produto, voltar ao painel, fechar mensagem |

### 2. `Cartao`

Caixa com cabeçalho, conteúdo e rodapé. Usa composição: o conteúdo vem em `children`.

| Prop | Função |
|---|---|
| `children` | Conteúdo principal |
| `titulo` e `nivelTitulo` | Título e nível do título (`h1`, `h2`, `h3`) |
| `imagem` | Imagem opcional no topo do cartão |
| `extra` | Conteúdo extra no cabeçalho, como etiquetas |
| `acoes` | Botões do rodapé |
| `variante` | `padrao` (com contorno), `prateleira` (produtos da lista) ou `numero` (indicadores) |
| `elemento` | Tag HTML usada: `article`, `section` ou `div` |

Onde aparece:

| Arquivo | Uso |
|---|---|
| `PaginaPainel.jsx` | Os 5 indicadores do estoque |
| `CartaoProduto.jsx` | Cada produto na visualização em cartões |
| `PaginaDetalhesProduto.jsx` | Quadro com os dados do produto |
| `PaginaNovoProduto.jsx` e `PaginaEditarProduto.jsx` | Moldura do formulário |
| `PaginaNaoEncontrada.jsx` | Quadro da página 404 |

### 3. `CampoFormulario`

Rótulo, campo, texto de ajuda e mensagem de erro em um só componente.

| Prop | Função |
|---|---|
| `id` | Liga o `label` ao campo |
| `rotulo` | Texto do `label` |
| `tipo` | `text`, `number`, `date`, `search` ou `select` |
| `valor` e `aoAlterar` | Valor atual e função chamada a cada alteração (campo controlado) |
| `opcoes` | Lista de opções do `select` |
| `obrigatorio` | Mostra o asterisco |
| `erro` | Mensagem de erro, com borda vermelha |
| `ajuda` | Texto de apoio abaixo do campo |

Onde aparece:

| Arquivo | Uso |
|---|---|
| `FormularioProduto.jsx` | Os 13 campos do cadastro e da edição |
| `PaginaProdutos.jsx` | Busca, filtro de categoria e filtro de situação |

### 4. `Etiqueta`

Adesivo com a situação do produto. Só o que exige ação tem fundo colorido, e a situação está sempre escrita, para não depender só da cor.

| Prop | Função |
|---|---|
| `children` | Texto, como "Vencido" ou "Vence em 12 dias" |
| `variante` | `ok`, `alerta`, `perigo` ou `neutro` |
| `dica` | Explicação exibida ao parar o mouse |

Onde aparece:

| Arquivo | Uso |
|---|---|
| `CartaoProduto.jsx` | Avisos de estoque baixo, vencido ou a vencer em cada cartão |
| `TabelaProdutos.jsx` | Coluna "Situação" |
| `PaginaDetalhesProduto.jsx` | Cabeçalho dos detalhes |
| `PaginaPainel.jsx` | Lista de produtos em alerta |

### Componentes de estrutura e de feedback

Não contam entre os quatro, mas seguem a mesma ideia de componentização:

- `Layout`, `Menu` e `Rodape`: moldura igual em todas as páginas.
- `CartaoProduto`, `TabelaProdutos` e `FormularioProduto`: combinam os componentes reutilizáveis.
- `Prateleira`: mostra o produto apoiado na prateleira. Produto vencido perde a cor e produto esgotado fica quase transparente. O desenho vem do campo `imagem` do JSON; sem esse campo, é usado o desenho da categoria.
- `EtiquetaPreco`: etiqueta de gôndola com o preço e o código de barras EAN-13, desenhado a partir do campo `codigo_barras`.
- `NivelEstoque`: barra com a quantidade atual e um traço na posição do estoque mínimo.
- `Alerta`: mensagens de sucesso, erro, aviso e informação.
- `Carregando`: indicador animado de leitura de dados.
- `ModalConfirmacao`: janela de confirmação para excluir.

---

## Hooks utilizados

### Hooks de navegação (React Router)

#### `useNavigate`: redirecionamento de rotas

Devolve uma função que troca de página pelo código. Usado quando a mudança de página acontece depois de uma ação, como salvar.

Arquivos: `PaginaNovoProduto.jsx`, `PaginaEditarProduto.jsx`, `PaginaDetalhesProduto.jsx`, `PaginaProdutos.jsx`, `PaginaPainel.jsx` e `PaginaNaoEncontrada.jsx`.

```jsx
// src/pages/PaginaNovoProduto.jsx
const navigate = useNavigate()

async function salvar(valores) {
  const produto = await aoAdicionar(valores)
  navigate('/produtos', { state: { mensagem: `Produto "${produto.nome}" cadastrado com sucesso.` } })
}
```

Outros usos:

```jsx
navigate(`/produtos/${produto.id}/editar`) // abrir a edição
navigate('/produtos')                      // cancelar o formulário
```

#### `useParams`: captura de parâmetros da URL

Lê o trecho variável da rota. Em `/produtos/3`, devolve `{ id: "3" }`. O valor chega como texto e é convertido em número antes de comparar.

Arquivos: `PaginaDetalhesProduto.jsx` e `PaginaEditarProduto.jsx`.

```jsx
// src/pages/PaginaDetalhesProduto.jsx
const { id } = useParams()
const idProduto = Number(id)
const produto = produtos.find((p) => p.id === idProduto)
```

Se nenhum produto tiver aquele código, a página mostra "Produto não encontrado".

#### `useLocation`: leitura da URL atual

Devolve o endereço atual (`pathname`) e os dados enviados na navegação (`state`).

| Arquivo | Uso |
|---|---|
| `Menu.jsx` | Destaca no menu a página aberta |
| `PaginaNaoEncontrada.jsx` | Mostra o endereço inválido |
| `PaginaProdutos.jsx` | Lê a mensagem de sucesso e o filtro enviados por outra página |
| `Layout.jsx` | Volta ao topo quando a página muda |

```jsx
// src/components/estrutura/Menu.jsx
const { pathname } = useLocation()
// ...
const ativo = link.estaAtivo(pathname)
// ...
<Link
  to={link.para}
  className={`menu__link${ativo ? ' menu__link--ativo' : ''}`}
  aria-current={ativo ? 'page' : undefined}
>
```

```jsx
// src/pages/PaginaProdutos.jsx
const location = useLocation()
const [mensagem, setMensagem] = useState(() =>
  location.state?.mensagem ? { texto: location.state.mensagem, chave: 0 } : null,
)
const [situacao, setSituacao] = useState(location.state?.situacao ?? '')
```

### Hooks de estado e efeito (React)

#### `useState`: estado do componente

Guarda valores que mudam com a interação. Quando o valor muda, o React desenha a tela de novo.

| Arquivo | Estado |
|---|---|
| `useProdutos.js` | produtos, categorias, carregando, erro |
| `FormularioProduto.jsx` | valores digitados, erros, salvando |
| `PaginaProdutos.jsx` | busca, categoria, situação, modo de visualização, produto a excluir |
| `Menu.jsx` | menu do celular aberto ou fechado |

```jsx
// src/pages/PaginaProdutos.jsx
const [busca, setBusca] = useState('')
const [categoriaId, setCategoriaId] = useState('')
const [modo, setModo] = useState('cartoes') // 'cartoes' ou 'tabela'
```

#### `useEffect`: efeitos colaterais

Executa código depois que a tela é desenhada. Usado para ler os dados na montagem e para ações com limpeza.

| Arquivo | Efeito |
|---|---|
| `useProdutos.js` | Lê os dados quando a aplicação é montada |
| `PaginaProdutos.jsx` | Limpa o `state` da navegação depois de lido |
| `Alerta.jsx` | Fecha a mensagem de sucesso após 6 segundos |
| `ModalConfirmacao.jsx` | Foco, tecla Esc e bloqueio de rolagem enquanto o modal está aberto |
| `Layout.jsx` | Volta ao topo ao trocar de página |
| `useTituloPagina.js` | Atualiza o título da aba |

```jsx
// src/hooks/useProdutos.js
useEffect(() => {
  let ativo = true

  async function carregar() {
    setCarregando(true)
    setErro(null)
    try {
      const [listaProdutos, listaCategorias] = await Promise.all([
        produtosService.listarProdutos(),
        produtosService.listarCategorias(),
      ])
      if (!ativo) return
      setProdutos(listaProdutos)
      setCategorias(listaCategorias)
    } catch (falha) {
      if (!ativo) return
      setErro(falha.message || 'Erro ao carregar dados.')
    } finally {
      if (ativo) setCarregando(false)
    }
  }

  carregar()

  return () => {
    ativo = false
  }
}, [tentativa])
```

### Hooks personalizados

#### `useProdutos`

Reúne o estado dos dados e as funções que os alteram. Devolve `produtos`, `categorias`, `carregando`, `erro`, `recarregar`, `adicionar`, `atualizar` e `excluir`.

É chamado **uma única vez**, no `App.jsx`. Os dados descem às páginas por props:

```jsx
// src/App.jsx
const { produtos, categorias, carregando, erro, recarregar, adicionar, atualizar, excluir } = useProdutos()
const dados = { produtos, categorias, carregando, erro }
// ...
<Route path="produtos/:id" element={<PaginaDetalhesProduto {...dados} aoExcluir={excluir} />} />
```

Por que no `App`: o `App` não é desmontado ao trocar de página. Se cada página chamasse o hook, cada uma teria sua própria cópia dos dados, e um produto cadastrado sumiria ao mudar de página.

#### `useTituloPagina`

Muda o título da aba do navegador conforme a página. Exemplo: "Produtos | PetGrid Hub".

```jsx
// src/hooks/useTituloPagina.js
useEffect(() => {
  document.title = titulo ? `${titulo} | ${NOME_SISTEMA}` : NOME_SISTEMA
}, [titulo])
```

### Outros hooks do React usados

- `useCallback` (`useProdutos.js`): mantém as mesmas funções entre renderizações.
- `useRef` (`ModalConfirmacao.jsx` e `Alerta.jsx`): guarda a referência a um elemento ou a um valor sem redesenhar a tela.
- `useId` (`Botao.jsx` e `ModalConfirmacao.jsx`): cria ids únicos para ligar botão e tooltip, título e janela.

### Regras dos hooks respeitadas

- Os hooks são chamados só no nível superior dos componentes, nunca dentro de `if` ou laços.
- Nas páginas de detalhes e edição, todos os hooks vêm antes dos `return` antecipados.
- Os hooks personalizados começam com `use`.

---

## Dados simulados

A prova pede que as requisições ao servidor sejam simuladas com a leitura de um JSON. Todo o acesso aos dados está em `src/services/produtosService.js`.

### Leitura do JSON

Os arquivos ficam em `public/dados/` e são lidos com `fetch`:

```js
// src/services/produtosService.js
resposta = await fetch(`${BASE_URL}dados/${arquivo}`)
```

O caminho começa por `import.meta.env.BASE_URL`. Assim a leitura funciona mesmo se a aplicação for publicada em uma subpasta.

Um atraso de 600 ms imita o tempo de resposta de um servidor. Ele permite ver o indicador de carregamento.

### Validade sempre atual

No JSON, a data de validade foi trocada pelo campo `dias_para_vencer`:

| Valor | Significado |
|---|---|
| Positivo (ex.: `20`) | Vence daqui a 20 dias |
| Negativo (ex.: `-5`) | Venceu há 5 dias |
| `null` | Produto sem validade (brinquedos, acessórios) |

Na leitura, o serviço converte esse número em `data_validade`, a partir da data de hoje. Assim os exemplos de produto vencido e a vencer continuam corretos em qualquer dia.

### Regras calculadas no frontend

| Regra | Cálculo |
|---|---|
| Estoque baixo | `estoque_atual <= estoque_minimo` |
| Vencido | `data_validade < hoje` |
| A vencer | `data_validade` entre hoje e hoje + 30 dias |
| Valor do estoque | soma de `estoque_atual x preco_venda` |

As funções estão em `src/utils/estoque.js` e seguem as regras do backend (`model/produto.py`).

### Alterações em memória

- Cadastrar, editar e excluir simulam o servidor em memória, com atraso de 400 ms.
- As alterações valem enquanto a página estiver aberta e aparecem em todas as páginas.
- **O arquivo JSON não é alterado.** Ao recarregar a página (F5), os dados voltam ao original.
- O serviço aplica as mesmas validações do backend, como categoria existente e validade não anterior à entrada.

---

## Layout responsivo

O CSS segue a abordagem *mobile first*: o estilo base é o do celular, e as *media queries* acrescentam colunas em telas maiores.

| Tela | Largura | Comportamento |
|---|---|---|
| Celular | menos de 768 px | 1 coluna. Menu recolhido no botão "Menu". Botões do formulário ocupam toda a largura |
| Tablet | de 768 px a 1023 px | 2 colunas. Menu com os links visíveis. Busca em cima e filtros lado a lado |
| Computador | 1024 px ou mais | 3 colunas de cartões e de campos. 5 indicadores lado a lado a partir de 1200 px |

Cuidados aplicados:

- Sem rolagem horizontal da página nas larguras 360, 768 e 1280 px (conferido em todas as páginas) e também em 320, 1024 e 1440 px nas principais.
- A tabela tem rolagem horizontal própria. Só ela rola, não a página.
- Texto base de 18 px e nenhum texto de interface abaixo de 16 px. Campos com 18 px evitam o zoom automático do iPhone.
- Botões, links do menu e campos com área de toque de pelo menos 44 px de altura.
- Todos os campos têm `label`. O foco do teclado aparece com contorno azul.
- Cores com contraste adequado (veja `src/styles/variaveis.css`).
- Link "Pular para o conteúdo" para quem usa teclado.
- Animações reduzidas quando o sistema pede menos movimento.

### Tipografia e espaçamento

A família é a Archivo: normal nos textos e condensada na marca, nos preços e nos indicadores. As entrelinhas são múltiplas de 4 px e os espaços principais, múltiplos de 8 px. Os valores ficam em `src/styles/variaveis.css`.

| Uso | Tamanho e entrelinha |
|---|---|
| Apoio, tabela e etiquetas | 16 / 24 px |
| Texto, campos e botões | 18 / 28 px (botões 18 / 24 px) |
| Nome do produto | 22 / 28 px |
| Título de seção | 26 / 32 px no celular, 28 / 36 px nas demais telas |
| Título de página | 32 / 40 px no celular, 40 / 48 px nas demais telas |
| Números dos indicadores | 56 / 56 px |

| Margem lateral | Celular | Tablet | Computador |
|---|---|---|---|
| Página | 16 px | 32 px | 48 px |
| Dentro do cartão | 16 px | 16 px | 24 px |

### Celular (360 px)

| Painel | Lista em cartões | Lista em tabela | Menu aberto |
|---|---|---|---|
| ![Painel no celular](docs/capturas/painel-360.png) | ![Lista no celular](docs/capturas/produtos-360.png) | ![Tabela no celular](docs/capturas/tabela-360.png) | ![Menu no celular](docs/capturas/menu-aberto-360.png) |

### Tablet (768 px)

| Painel | Lista | Cadastro |
|---|---|---|
| ![Painel no tablet](docs/capturas/painel-768.png) | ![Lista no tablet](docs/capturas/produtos-768.png) | ![Cadastro no tablet](docs/capturas/novo-768.png) |

### Computador (1280 px)

![Lista no computador](docs/capturas/produtos-1280.png)

---

## Conceitos-chave do React

| Conceito | O que é | Exemplo no projeto |
|---|---|---|
| **Componente** | Função que devolve um pedaço da interface | `Botao`, `Cartao`, `PaginaPainel` |
| **Props** | Dados que o componente pai envia ao filho. O filho não as altera | `<Etiqueta variante="perigo">Vencido</Etiqueta>` |
| **Estado** | Dado que muda com a interação e redesenha a tela | `const [modo, setModo] = useState('cartoes')` |
| **Composição** | Montar componentes maiores com componentes menores, usando `children` | `CartaoProduto` combina `Cartao`, `Etiqueta` e `Botao` |
| **Hooks** | Funções que dão estado e efeitos aos componentes funcionais | `useState`, `useEffect`, `useProdutos` |
| **Roteamento** | Mostrar uma página diferente para cada endereço, sem recarregar | `<Route path="produtos/:id" ...>` no `App.jsx` |
| **Estado derivado** | Valor calculado a partir de outro estado, sem `useState` próprio | Lista filtrada e indicadores do painel |
| **Componente controlado** | Campo cujo valor vem do estado | `CampoFormulario` com `valor` e `aoAlterar` |

### Ciclo de vida durante a leitura do JSON

1. **Montagem.** O `App` aparece pela primeira vez. O `useProdutos` começa com `carregando = true`, e a tela mostra "Carregando indicadores...".
2. **Efeito.** Depois de desenhar a tela, o React executa o `useEffect`. Ele chama o serviço, que lê `produtos.json` e `categorias.json` em paralelo.
3. **Atualização.** Quando os dados chegam, `setProdutos`, `setCategorias` e `setCarregando(false)` mudam o estado. O React desenha a tela de novo, agora com os indicadores e a lista.
4. **Novas atualizações.** Cada cadastro, edição ou exclusão muda o estado de `produtos`. Todas as páginas que recebem esses dados por props são atualizadas.
5. **Desmontagem.** A função de limpeza do `useEffect` marca `ativo = false`. Assim uma resposta que chegue depois não altera um componente que já saiu da tela.

> No modo de desenvolvimento, o `StrictMode` monta, desmonta e monta de novo os componentes. Isso testa a limpeza dos efeitos. No build de produção, isso não acontece.

Referências consultadas:

- Documentação do React: https://react.dev/reference/react/hooks
- Documentação do React Router: https://reactrouter.com
- BANKS, Alex; PORCELLO, Eve. *Learning React*.
- *React Design Patterns and Best Practices* (regras dos hooks e composição).
- *React Application Architecture for Production* (organização de pastas).

---

## Problemas comuns

| Problema | Causa | Solução |
|---|---|---|
| O `npm install` avisa `EBADENGINE` ou o `npm run dev` falha logo no início | Node.js antigo | Execute `node -v`. Instale a versão LTS do Node.js (22.22 ou superior) |
| `Port 5173 is in use` | Outro programa usa a porta | O Vite escolhe outra porta sozinho; use o endereço mostrado no terminal. Ou feche o outro programa |
| `'vite' não é reconhecido` ou `Cannot find module` | Dependências não instaladas | Execute `npm install` na pasta do projeto |
| "Não foi possível conectar à API" | `VITE_USAR_API=true` com o backend desligado | Inicie o backend na porta 5001 ou altere o `.env` para `VITE_USAR_API=false` e reinicie o `npm run dev` |
| Mudei o `.env` e nada aconteceu | O Vite só lê o `.env` ao iniciar | Pare com `Ctrl + C` e execute `npm run dev` de novo. No build, repita `npm run build` |
| Produto cadastrado sumiu | Recarregou a página no modo simulado | Comportamento esperado: os dados voltam ao JSON original |
| Página em branco ao abrir `dist/index.html` direto | O build precisa de um servidor | Use `npm run preview` |

---

## Mudanças em relação à versão anterior

| Aspecto | Versão 1 (HTML, CSS e JS) | Versão 2 (React com Vite) |
|---|---|---|
| Tecnologia | HTML, CSS e JavaScript puro | React 19, React Router 8 e Vite 8 |
| Páginas | Uma página única | 6 rotas: painel, lista, cadastro, detalhes, edição e 404 |
| Organização | 3 arquivos (`index.html`, `scripts.js`, `styles.css`) | Componentes, páginas, hooks, serviço e utilitários separados |
| Interface | Montada com `innerHTML` e `document.getElementById` | Componentes React reutilizáveis |
| Dados | Somente a API Flask (obrigatória) | JSON simulado por padrão; API opcional pelo `.env` |
| Indicadores | Calculados no backend (`GET /resumo`) | Calculados no frontend, com as mesmas regras |
| Exclusão | `window.confirm()` do navegador | Modal próprio, com foco, tecla Esc e "Excluindo..." |
| Erros ao salvar | `alert()` do navegador | Mensagem em cada campo e aviso no topo do formulário |
| Feedback | Aviso de API desligada na lista; demais erros só no console | Carregando, sucesso, erro, lista vazia e tooltips |
| Filtros | Busca e categoria | Busca, categoria e situação; atalhos a partir do painel |
| Responsivo | Uma regra para telas até 700 px | Celular, tablet e computador; menu recolhível; tabela com rolagem própria |
| Acessibilidade | Campos sem foco visível | `label`, foco visível, contraste, áreas de toque de 44 px, leitor de tela |
| Imagem | `pet.png` com 1,99 MB | `pet.webp` com 95 KB, sem perda visível |
| Instalação | Abrir o `index.html` | `npm install` e `npm run dev` |

---

## Autoria

Desenvolvido por **maradantaspereira-eng** como MVP da disciplina Desenvolvimento Front-end Avançado.

- Repositório do frontend: https://github.com/maradantaspereira-eng/petgrid-hub-frontend
- Repositório do backend (opcional): https://github.com/maradantaspereira-eng/petgrid-hub-backend
