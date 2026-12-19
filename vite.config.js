// Configuração do Vite: servidor de desenvolvimento e build de produção.
// Documentação oficial:
//   https://vite.dev/guide/build
//   https://vite.dev/config/build-options
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Plugin oficial do React: transforma JSX e ativa o Fast Refresh
  // (a tela atualiza ao salvar um arquivo, sem perder o estado).
  plugins: [react()],

  // Caminho público da aplicação. Com '/', ela é servida na raiz do domínio.
  // O valor fica disponível no código como import.meta.env.BASE_URL.
  base: '/',

  build: {
    // Pasta onde o comando "npm run build" grava a versão final.
    outDir: 'dist',

    // Subpasta de dist que recebe o JavaScript, o CSS e as imagens processadas.
    assetsDir: 'assets',

    // Não gera mapas do código-fonte (.map), deixando o build menor.
    sourcemap: false,

    // Apaga o conteúdo de dist antes de cada build, evitando arquivos antigos.
    emptyOutDir: true,

    // Observação: as cinco opções acima já são o padrão do Vite.
    // Foram declaradas apenas para fins didáticos.
    // build.target e build.minify não foram alterados: o padrão do Vite é usado.
    // Para personalizar o empacotador, use build.rolldownOptions
    // (build.rollupOptions está obsoleta).
  },
})
