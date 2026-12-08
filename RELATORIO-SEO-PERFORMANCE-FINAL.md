# Relatório final — SEO e performance — Lençóis Center Turismo

Data: 8 de dezembro de 2026
Site: https://lencoiscenter.netlify.app
Nada foi publicado na Netlify. As alterações estão no pacote `lencois-center-site.zip` e no GitHub (gustavopiresdev/lencois-center-turismo).

Legenda: **APROVADO** · **REPROVADO** · **NÃO TESTADO** · **BLOQUEADO**

---

## 1. Estado inicial

O site já estava em bom nível técnico antes desta etapa:
- canonical, hreflang, sitemap e robots estavam corretos e publicados (conferido no site no ar em 8/12);
- 6 páginas indexáveis, com title, description e H1 únicos;
- dados estruturados válidos;
- CLS 0 em todas as medições.

Medições de laboratório (Lighthouse 12, Chromium local, celular com 4G simulado e CPU 4×):

| Condição | Desempenho | FCP | LCP | Speed Index | TBT | CLS |
|---|---|---|---|---|---|---|
| Servidor local **sem** compressão (medição usada nos relatórios anteriores) | 86–92 | 2,6–2,7 s | 2,6–2,7 s | 2,6–2,7 s | 150–260 ms | 0 |
| Servidor local **com** gzip, como a Netlify serve (2 rodadas) | 98 | 1,1–1,2 s | 1,1–1,2 s | 1,6 s | 150–160 ms | 0 |
| Computador, com gzip | 100 | 0,4 s | 0,4 s | 0,6 s | 0 ms | 0 |

**Achado importante:** as notas de celular dos relatórios anteriores (74 a 89) estavam pessimistas. O servidor de teste local não comprimia os arquivos, e o HTML ia com 406 KB em vez de 104 KB. Com compressão, como a Netlify entrega, a página inicial já ficava em 98 no celular. A partir daqui, todas as medições usam um servidor local com gzip.

## 2. Problemas encontrados e 3. Evidências

| # | Prioridade | Problema | Evidência |
|---|---|---|---|
| 1 | P1 | `</div>` sobrando na seção de quartos, nas 3 línguas | html-validate: "Stray end tag `</div>`" na linha 2207 de index, en e es; contagem de abertura e fechamento no src.html terminava em −1 |
| 2 | P1 | `<img>` sem `src` (vitrine e fotos 2 e 3 do topo, que carregam depois) | html-validate: 29 erros "img is missing required src" |
| 3 | P1 | Service worker guardava a página de confirmação (/obrigado) em cache | `obrigado.html` estava na lista CORE do sw.js |
| 4 | P2 | Galeria (serpentina): 12 leituras de layout forçado por quadro durante a rolagem | `infos[i].offsetWidth` lido dentro do laço de pintura, logo depois de escrever transform |
| 5 | P2 | Vitrine 3D: reescrevia visibilidade e variável CSS dos 16 cards a cada quadro, mesmo sem mudança | Código do `paint()`; cada `setProperty('--dim')` invalida o estilo do card |
| 6 | P2 | Foto do topo no celular baixava a versão de 1600 px (156 KB) para uma tela de ~1080 px | `currentSrc` = hero-1m-1600.webp num celular de 412 px a 1,75× |
| 7 | P2 | Faltava o schema WebSite | Só havia LodgingBusiness/TravelAgency e FAQPage |
| 8 | P3 | Catálogo e página de obrigado: botões sem `type` e um botão sem nome acessível no HTML inicial | html-validate em catalogo*.html e obrigado.html |
| 9 | P3 | Página de obrigado: link "reenviar" sem `href` no HTML inicial | html-validate: "target/rel requires href" |

Sem problema (verificado):
- não há fontes de terceiros: as 5 fontes são do próprio site, com `font-display:swap` e preload só das 2 críticas;
- nenhum CSS ou JS bloqueia a renderização (Lighthouse: lista vazia);
- nenhum script é carregado duas vezes;
- a foto principal (LCP) não tem lazy loading e tem `fetchpriority="high"`.

## 4. Alterações realizadas e 5. Arquivos modificados

Backup antes de alterar: `/home/claude/backup-v59/`. O git estava limpo no commit `6e73cb0`.

| # | Alteração | Arquivo |
|---|---|---|
| 1 | Removido o `</div>` sobrando (a renderização não muda; o navegador já ignorava a tag) | src.html |
| 2 | Imagens que carregam depois ganharam `src` com um GIF transparente de 1 px; o carregamento continua igual (o `srcset`/`data-src` substitui) | build.py, standalone.py |
| 3 | sw.js: /obrigado sai do cache e é sempre buscada na rede | build.py → dist/sw.js |
| 4 | Serpentina: largura dos rótulos medida uma vez (e de novo ao redimensionar); fotos invisíveis não são reescritas; `--dk` só é gravado quando muda | app.js |
| 5 | Vitrine: card escondido não recebe transform; visibilidade e `--dim` só mudam quando o valor muda | app.js |
| 6 | Foto do topo no celular ganhou a versão de 1200 px (110 KB), usada no srcset e no preload | build.py, src.html |
| 7 | Schema WebSite com `inLanguage` pt-BR, en e es, ligado à empresa (`publisher`) | src.html |
| 8 | `type="button"` nos botões do catálogo e da página de obrigado; nome acessível estático nos botões de compartilhar e fechar | catalogo.html, obrigado.html |
| 9 | Link "reenviar" com `href` do WhatsApp oficial no HTML inicial | obrigado.html |

O que veio da etapa anterior (8/12) e também está no pacote:
- os preços oficiais (diárias, transfers por pessoa, crianças, quadriciclo e personalizado);
- o adiamento da rosa, dos 3 momentos e das galerias até a seção chegar perto.

## 6. Otimizações de SEO

| Item | Situação | Status |
|---|---|---|
| Title e description únicos (6 páginas indexáveis) | 6 titles diferentes; 6 descriptions diferentes | APROVADO |
| Um H1 por página | 1 em cada página | APROVADO |
| Canonical apontando para a própria página | Verificado por script nas 6 páginas | APROVADO |
| Hreflang pt-BR/en/es/x-default recíproco | Verificado por script, sem divergência | APROVADO |
| Sitemap | 6 URLs e 10 imagens, todas existem; XML válido | APROVADO |
| Robots | Libera tudo, bloqueia /obrigado, aponta o sitemap certo | APROVADO |
| noindex | Só /obrigado e 404 | APROVADO |
| Open Graph e Twitter | og:title/description/image/url/locale, twitter:card e image | APROVADO |
| Dados estruturados | LodgingBusiness + TravelAgency (com passeios, diárias, transfers e personalizado, só com preços oficiais), FAQPage, WebSite; ItemList e BreadcrumbList nos catálogos; JSON válido em todas as páginas | APROVADO (sintaxe) / NÃO TESTADO (Rich Results Test) |
| Conteúdo sem JavaScript | Roteiros, "O que levar" e os 16 itens do catálogo já vêm no HTML | APROVADO |
| Alt das imagens | Nenhuma imagem sem atributo alt; alt vazio só em cópias decorativas | APROVADO |

## 7. Otimizações de performance

| Item | Antes | Depois |
|---|---|---|
| Foto do topo baixada no celular (LCP) | 156 KB (1600 px) | 110 KB (1200 px), −30% |
| Leituras de layout forçado por quadro na galeria | 12 | 0 |
| Erros de HTML (html-validate, 8 páginas) | 35 | 0 |
| Página de confirmação em cache offline | Sim | Não |

## 8. Otimizações de animações

Nenhuma animação foi removida ou simplificada. Continuam funcionando:
- rolagem com inércia;
- vitrine 3D que gira com a rolagem;
- títulos revelados por máscara;
- luz viva no topo;
- rosa;
- 3 momentos;
- quartos com rolagem presa;
- mapa com rolagem presa (8 lugares em sequência);
- serpentina da galeria;
- foto da galeria abrindo e fechando com view transition;
- transição entre idiomas.

A otimização foi só na implementação:
- **Serpentina:** sem leitura de layout dentro do laço de pintura, e fotos invisíveis não são pintadas.
- **Vitrine:** grava só o que mudou.
- **Rosa, 3 momentos e galerias:** só iniciam perto da seção.
- **Animações:** todas usam transform e opacity, rodam em requestAnimationFrame, ligam por IntersectionObserver e respeitam "reduzir movimento".

Medição de fluidez (rolagem automática, celular emulado, CPU 4×, renderização por software do Chromium headless): a mediana por quadro ficou entre 27 e 48 ms nas seções, antes e depois. **Essa medição oscila demais neste ambiente**: algumas seções que não foram alteradas pioraram entre as rodadas. Por isso ela não serve para comprovar ganho. A melhora comprovada é a do código (item 4 da tabela acima).

## 9. Resultados desktop e 10. Resultados mobile e 11. Comparação antes/depois

Lighthouse, servidor local com gzip (como a Netlify), dados de **laboratório**:

| Página | Condição | Antes (perf · FCP · LCP · TBT · CLS) | Depois (perf · FCP · LCP · SI · TBT · CLS) |
|---|---|---|---|
| / | Celular (2 rodadas) | 98 · 1,1–1,2 s · 1,1–1,2 s · 150–160 ms · 0 | 93–98 · 1,1 s · 1,1 s · 1,6–1,7 s · 180–310 ms · 0 |
| / | Computador | 100 · 0,4 s · 0,4 s · 0 ms · 0 | 100 · 0,4 s · 0,4 s · 0,7 s · 0 ms · 0 |
| /en | Celular | — | 99 · 1,1 s · 1,1 s · 1,5 s · 130 ms · 0 |
| /catalogo | Celular | — | 100 · 0,7 s · 1,2 s · 0,8 s · 40 ms · 0 |
| /catalogo | Computador | — | 100 · 0,2 s · 0,4 s · 0,3 s · 0 ms · 0 |

Acessibilidade 97 e boas práticas 96 nas páginas principais (100 e 100 no catálogo). SEO 100 em todas.

A nota de desempenho já estava no teto, então a diferença entre antes e depois fica dentro da variação entre rodadas (o TBT oscila entre 130 e 310 ms). O ganho real desta etapa está no peso da foto do topo no celular, nos erros de HTML e no trabalho por quadro das animações, e não na nota.

**INP e dados reais de usuários (CrUX): NÃO TESTADO.** Não existem dados de campo ainda; eles aparecem no Search Console e no PageSpeed Insights depois de algumas semanas de visitas.

## 12. Testes aprovados

| Teste | Status |
|---|---|
| Sintaxe JavaScript (app, sw.js, dados.js) | APROVADO |
| HTML das 8 páginas (html-validate, preset standard): 0 erros | APROVADO |
| Links internos e âncoras, 3 línguas | APROVADO |
| Imagens: nenhum 404, nenhuma imagem quebrada (6 páginas × 2 telas) | APROVADO |
| Sitemap, robots, canonical, hreflang | APROVADO |
| JSON-LD válido (parse) | APROVADO |
| Calculadora: 2 adultos + 1 criança, Família 3 noites, Lagoa Azul e quadriciclo = R$ 3.190 (conferido à mão) | APROVADO |
| Preços → mensagem do WhatsApp, 8 passeios | APROVADO (valores somados à diária padrão, conferidos) |
| Catálogo PT/EN/ES: sem JavaScript, adicionar item, pedido, troca de idioma | APROVADO |
| Formulário até a página de obrigado, PT/EN/ES | APROVADO |
| Service worker: 29 arquivos em cache, /obrigado fora do cache | APROVADO |
| Navegação offline: /, /en e /catalogo abrem; endereço inexistente cai na inicial | APROVADO |
| Sem rolagem horizontal (computador 1440 px e celular 390 px) | APROVADO |
| Mapa com rolagem presa, galeria com view transition, troca de idioma | APROVADO |
| Vitrine, cards de passeio e fotos da casa com rolagem | APROVADO |

## 13. Testes reprovados

| Teste | Status | Observação |
|---|---|---|
| Lighthouse: contraste do título dos cards de passeio no celular | REPROVADO (falso positivo) | O título branco fica sobre a foto escurecida. O axe compara com o fundo branco do card, porque a foto não é ancestral do título. Não "corrigi" para enganar a ferramenta |
| Lighthouse: erro no console | REPROVADO (ambiente) | A previsão do tempo (api.open-meteo.com) é bloqueada pela rede deste ambiente de teste. No site no ar ela funciona |

## 14. Testes não realizados

| Teste | Status |
|---|---|
| iPhone e Android reais (hardware intermediário) | NÃO TESTADO |
| Leitor de tela real (VoiceOver, TalkBack) | NÃO TESTADO |
| Rich Results Test e Schema Markup Validator | BLOQUEADO (sem acesso daqui) |
| PageSpeed Insights e CrUX no site publicado | BLOQUEADO (sem acesso daqui) |
| Search Console (cobertura, indexação) | BLOQUEADO (depende da conta do dono) |
| Compressão real da Netlify (brotli/gzip) no site publicado | NÃO TESTADO (a rede daqui não chega ao site pelo terminal; foi emulada com gzip local) |

## 15. Riscos restantes

- **Transfer São Luís ⇄ Barreirinhas e alta temporada** continuam sem preço: o orçamento desses itens fica "parcial".
- **Fluidez em celular fraco:** a vitrine 3D, a serpentina da galeria e a faixa da galeria são as seções mais pesadas por quadro. Foram otimizadas sem mudar o visual, mas só um aparelho real confirma.
- **HTML grande (104 KB comprimido):** o CSS (158 KB) e o JS (92 KB) estão embutidos no HTML. A primeira visita fica rápida, mas o JS não é reaproveitado entre as páginas PT, EN e ES.
- **Contraste dos títulos sobre fotos** depende da foto; se a foto for trocada por uma muito clara, o título perde leitura.

## 16. Recomendações futuras

1. Publicar este pacote na Netlify **(precisa da sua autorização)**. Depois, rodar o PageSpeed Insights no endereço real e conferir se o HTML chega comprimido (cabeçalho `content-encoding: br` ou `gzip`).
2. Cadastrar o site no Search Console e validar os dados estruturados no Rich Results Test.
3. Testar num celular intermediário real: rolagem da vitrine, da galeria e do mapa.
4. Separar o JavaScript comum num arquivo com cache longo (`assets/app-<hash>.js`), para PT, EN e ES reaproveitarem. O ganho estimado é pequeno na primeira visita e bom nas seguintes.
5. Remover CSS antigo sobreposto (o Lighthouse estima 68 KB sem uso) com cuidado, seção por seção, comparando capturas de tela antes e depois. Não fiz agora porque o risco de mudar o visual é maior que o ganho, já que o CSS embutido vai comprimido.
6. Quando o dono informar, preencher o transfer São Luís ⇄ Barreirinhas e os preços de alta temporada em `dados.js` (fonte única de preços).
