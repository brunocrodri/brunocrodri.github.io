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
 {s:'eu-sonhei-que-o-sol-ia-engolir-a-terra',t:'EU SONHEI QUE O SOL IA ENGOLIR A TERRA',tipo:'Curta-metragem',ano:2026,dir:'Marcel Junior',st:'Em pós-produção',n:7},
 {s:'o-abutre',t:'O ABUTRE',film:'https://www.youtube.com/watch?v=vKF0VcgRcJg&t=235s',tipo:'Curta-metragem',ano:2024,dir:'Cristopher Fernandes',n:7},
 {s:'gugie',t:'GUGIE',tipo:'Documentário',ano:2024,dir:'Cíntia Domit Bittar',prod:'Novelo Filmes',st:'Em pós-produção',n:11},
 {s:'serie-gennaro',t:'UDESC',eps:['https://www.youtube.com/watch?v=UHBThN9nKuQ','https://www.youtube.com/watch?v=WCDdoh-7ND0','https://www.youtube.com/watch?v=jPDCyNOHFys','https://www.youtube.com/watch?v=6SjLzfdFtAk'],tipo:'Série publicitária',ano:2026,dir:'Gennaro Fattori',n:9,v:2},
 {s:'weg-som-da-evolucao',t:'SOM DA EVOLUÇÃO',cli:'WEG · 63 anos',tipo:'Filme publicitário institucional',ano:2026,dir:'Gennaro Fattori',prod:'Studio 20',film:'https://vimeo.com/1228615603',n:3},
 {s:'los-nadies',t:'LOS NADIES',tipo:'Filme',dir:'Teno Broll',prod:'ECOA Filmes',extra:'Oaxaca, México',n:5},
 {s:'nascentes-do-sai',t:'NASCENTES DO SAÍ',dir:'Teno Broll',film:'https://www.youtube.com/watch?v=ba_I36oPgWs',tipo:'Documentário socioambiental',ano:2021,extra:'São Francisco do Sul, SC',n:3},
 {s:'entre-a-diaspora-e-a-polvora',t:'ENTRE A DIÁSPORA E A PÓLVORA',tipo:'Curta documental / poesia',ano:2021,dir:'Teno Broll',cred:[['Poesia e roteiro','Preto Lauffer']],n:3},
 {s:'cidades-invisiveis',t:'CIDADES INVISÍVEIS',tipo:'Documentário',dir:'Teno Broll',film:'https://www.youtube.com/watch?v=w7OJI0X9GQY',n:10,v:5,capa:'capa-boxe'}
];

/* ---- PHOTOGRAPHY ----
   Uma página só, com todas as fotos em sequência.
   Fotos em img/photography/01.webp, 02.webp... na ordem em que aparecem.
   FOTOS = proporção (largura/altura) de cada foto, na mesma ordem.
   Para esconder a aba: troque true por false. */
window.SHOW_FOTO=true;
// Photography: cada foto tem um nome fixo (fNN = número na seleção). A ordem desta lista é a ordem no site.
window.FOTOS=[['f03',1.501],['f01',1.501],['f59',0.669],['f45',1.498],['f60',1.498],['f33',1.498],['f53',1.496],[['f78','f79'],[1.498,0.668]],[['f80','f81'],[1.498,0.668]],['f82',1.498],[['f83','f84','f85'],[0.668,0.668,0.668]],['f86',1.498],['f34',0.668],['f55',1.667],['f13',1.508],['f54',0.667],['f56',1.5],['f58',0.668],['f64',1.509],['f70',1.509],['f43',1.498],['f51',1.498],['f52',1.498],['f73',1.498],['f46',1.498],['f50',1.498],['f66',1.509],['f67',0.663],['f26',1.508],['f24',1.509],['f22',1.509],['f32',0.663],['f27',1.508],['f31',1.508],['f09',1.508],['f11',1.508],['f15',1.508],[['f18','f21'],[0.663,0.663]],['f16',1.509],['f35',1.498]];
