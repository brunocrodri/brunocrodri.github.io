/* =========================================================
   PROJETOS DO SITE — BRUNO CRODRI
   Este é o único arquivo que você precisa editar para:
   - mudar a ordem dos trabalhos (mude a ordem das linhas)
   - mudar títulos, créditos e links
   - adicionar ou remover um trabalho
   Cada trabalho tem uma pasta de imagens em img/<s>/ com:
   capa.webp (a imagem da grade) e 01.webp, 02.webp... (a galeria).
   "n" = quantas imagens a galeria tem.
   Campos: s = nome da pasta | t = título | cli = cliente | ag = agência
   tipo = formato | ano | dir = direção | prod = produtora
   extra = local | film = link do filme | eps = lista de episódios
   cred = outros créditos, ex.: [['Montagem','Fulano']]
   Atenção: cada linha termina com vírgula, e textos ficam entre aspas simples.
   ========================================================= */
window.PROJ=[
 {s:'avai-a-lenda-do-leao',t:'A LENDA DO LEÃO',cli:'Avaí',ag:'9mm',tipo:'Filme publicitário',ano:2026,dir:'Gennaro Fattori',prod:'Studio 20',film:'https://vimeo.com/1228615169',n:5},
 {s:'eu-sonhei-que-o-sol-ia-engolir-a-terra',t:'EU SONHEI QUE O SOL IA ENGOLIR A TERRA',tipo:'Curta-metragem',ano:2026,dir:'Marcel Junior',n:7},
 {s:'o-abutre',t:'O ABUTRE',film:'https://www.youtube.com/watch?v=vKF0VcgRcJg&t=235s',tipo:'Curta-metragem',ano:2024,dir:'Cristopher Fernandes',n:7},
 {s:'gugie',t:'GUGIE',tipo:'Documentário',ano:2024,dir:'Cíntia Domit Bittar',prod:'Novelo Filmes',n:11},
 {s:'serie-gennaro',t:'UDESC',eps:['https://www.youtube.com/watch?v=UHBThN9nKuQ','https://www.youtube.com/watch?v=WCDdoh-7ND0','https://www.youtube.com/watch?v=jPDCyNOHFys','https://www.youtube.com/watch?v=6SjLzfdFtAk'],tipo:'Série publicitária',ano:2026,dir:'Gennaro Fattori',n:7},
 {s:'weg-som-da-evolucao',t:'SOM DA EVOLUÇÃO',cli:'WEG · 63 anos',tipo:'Filme publicitário institucional',ano:2026,dir:'Gennaro Fattori',prod:'Studio 20',film:'https://vimeo.com/1228615603',n:3},
 {s:'los-nadies',t:'LOS NADIES',tipo:'Filme',dir:'Teno Broll',prod:'ECOA Filmes',extra:'Oaxaca, México',n:5},
 {s:'nascentes-do-sai',t:'NASCENTES DO SAÍ',dir:'Teno Broll',film:'https://www.youtube.com/watch?v=ba_I36oPgWs',tipo:'Documentário socioambiental',ano:2021,extra:'São Francisco do Sul, SC',n:3},
 {s:'entre-a-diaspora-e-a-polvora',t:'ENTRE A DIÁSPORA E A PÓLVORA',tipo:'Curta documental / poesia',ano:2021,dir:'Teno Broll',cred:[['Poesia e roteiro','Preto Lauffer']],n:3}
];

/* ---- PHOTOGRAPHY (aba escondida por enquanto) ----
   Para mostrar a aba: troque false por true na linha abaixo
   e coloque de volta o link "Photography" no menu do index.html. */
window.SHOW_FOTO=false; /* mudar para true para mostrar a aba PHOTOGRAPHY */
window.FOTO=[
 {s:'sururu',t:'SURURU',lugar:'Maceió, AL',txt:'Na comunidade do Brejal, em Maceió, as cascas do sururu viram problema de saúde nas ruas. Itamácio, morador do bairro, transformou essas sobras em matéria-prima para um cobogó cerâmico.',n:15,r:'3/2'},
 {s:'lab-kodak-colorplus-200',t:'LABORATÓRIO — KODAK COLORPLUS 200',lugar:'35mm analógico',n:8,r:'3/2'},
 {s:'lab-fujifilm-xtra-400',t:'LABORATÓRIO — FUJIFILM XTRA 400',lugar:'35mm analógico',n:13,r:'3/2'},
 {s:'lab-one-hundred-100',t:'LABORATÓRIO — ONE HUNDRED 100',lugar:'35mm analógico',n:13,r:'3/2'}
];
