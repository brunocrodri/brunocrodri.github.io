# Site Bruno Crodri — instruções para o Claude

Portfólio de Bruno Crodri, diretor de fotografia (Grande Florianópolis, SC). Publicado no GitHub Pages em brunocrodri.com.br.

- Bruno não programa: explique tudo em português, em passos pequenos.
- Nunca altere arquivos originais nos discos dele; trabalhe só com cópias.
- `projetos.js` é a fonte de dados (ordem, créditos, links). `index.html` tem o visual e a lógica.
- Imagens em `img/<slug>/`: `capa.webp` (grade) e `01.webp`, `02.webp`... (galeria). WebP, ~1600px de largura.
- A aba PHOTOGRAPHY mostra uma foto por vez (carrossel). Fotos em `img/photography/fNN.webp` (NN = número da foto no seletor; nome fixo, não renumerar). Ordem e proporções em `window.FOTOS` (projetos.js), formato `[nome, proporção]`; duas ou mais fotos juntas no mesmo slide: `[[nome1,nome2,...],[prop1,prop2,...]]`. projetos.js é carregado com `?t=` para nunca ficar preso em cache.
- Não mexer no arquivo `CNAME` (domínio brunocrodri.com.br).
