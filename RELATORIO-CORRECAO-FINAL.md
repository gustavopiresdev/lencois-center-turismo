# Relatório de correção final — Lençóis Center Turismo

Data: 08/12/2026 · Site: https://lencoiscenter.netlify.app

## Conferência antes da mudança

| Item | Resultado |
|---|---|
| Raiz do projeto (código-fonte) | `/home/claude/pousada` (o pacote é gerado em `dist/`) |
| Repositório | `/home/claude/lencois-center-turismo` |
| Remote | `origin` → `https://github.com/gustavopiresdev/lencois-center-turismo` |
| `git status` | limpo (sem alterações pendentes) |
| Commit atual | `bd9ea29` — "SEO e performance: HTML válido, foto do topo menor no celular, animações sem layout forçado" |
| Pacote × repositório | `dist/robots.txt` e `dist/obrigado.html` idênticos aos do repositório (mesma versão) |

## Backup

Salvo em `/home/claude/backup-correcao-final/`: `robots.txt` (repo e dist), `build.py`, o zip anterior e `COMMIT-ANTERIOR.txt` (`bd9ea29`).

## Problema encontrado

O `robots.txt` tinha `Disallow: /obrigado`, e o `obrigado.html` tem `<meta name="robots" content="noindex">`.

## Causa raiz

Com o `Disallow`, o Google não pode baixar a página e nunca lê o `noindex`. Se alguém linkar `/obrigado`, o Google pode indexar o endereço sem conteúdo, como "Nenhuma informação disponível para esta página". Para o `noindex` funcionar, a página precisa poder ser rastreada.

## Arquivos alterados

| Arquivo | Mudança |
|---|---|
| `robots.txt` (repositório e `dist/`) | removida a linha `Disallow: /obrigado` |
| `build.py` (fonte) | o gerador do robots.txt não escreve mais essa linha (senão ela voltaria no próximo build) |
| `lencois-center-site.zip` | reempacotado a partir de `dist/` com o robots novo |

Nenhum outro arquivo foi tocado. O `obrigado.html`, o sitemap, o formulário, os redirecionamentos, o WhatsApp e o service worker não mudaram.

## Correção aplicada

```
User-agent: *
Allow: /

Sitemap: https://lencoiscenter.netlify.app/sitemap.xml
```

O `noindex` da página de confirmação continua igual.

## Canonical

O `obrigado.html` não tem canonical. Isso é coerente: uma página com `noindex` não deve apontar canonical para uma página indexável, porque são sinais opostos. Também não existe `X-Robots-Tag` no `_headers` que contradiga a meta tag. Nada foi mudado aqui.

## Testes

| # | Teste | Como | Resultado |
|---|---|---|---|
| 1 | robots.txt permite `/obrigado` | `urllib.robotparser` com Googlebot em `/obrigado` e `/obrigado.html` | **APROVADO** (ambos permitidos; `/` continua permitido) |
| 2 | `obrigado.html` mantém noindex | leitura da meta robots | **APROVADO** |
| 3 | Página fora do sitemap | busca por "obrigado" no `sitemap.xml` | **APROVADO** (0 ocorrências) |
| 4 | Canonical coerente | leitura de `rel="canonical"` e `_headers` | **APROVADO** (sem canonical, sem cabeçalho conflitante) |
| 5 | Formulários levam à confirmação | `t5.py` no Chromium: formulário do site em PT e EN e envio pelo catálogo | **APROVADO** ("Obrigado, Ana!", "Thank you, Ana!", "Obrigado, Lucas!") |
| 6 | Links de retorno e reenvio | `t5.py` (reenviar = WhatsApp com a mensagem salva) e leitura do código (`home` → página do idioma, `cat` → `catalogo.html?lang=`) | **APROVADO** |
| 7 | Sintaxe e referências | `build.py` compila; servidor local devolve 200 em `/`, `/obrigado.html` e `/robots.txt`; o zip contém o robots novo | **APROVADO** |
| 8 | `/obrigado` (sem .html) e robots no ar | depende da Netlify; o servidor local não serve URLs sem extensão e daqui não tenho acesso ao site publicado | **NÃO TESTADO** |

No teste 5 apareceu um erro de console da previsão do tempo (Open-Meteo). Ele vem do bloqueio de rede do ambiente de teste e já existia antes; não tem relação com esta mudança.

## Pendências

- **Publicar:** subir o `lencois-center-site.zip` na Netlify. Não foi publicado, conforme pedido.
- **Conferir no ar:** depois de subir, abrir `https://lencoiscenter.netlify.app/robots.txt` e ver que a linha `Disallow: /obrigado` sumiu.
- **GitHub:** o `robots.txt` e este relatório estão alterados no repositório local, mas sem commit e sem push, porque o push não foi autorizado.
- **Search Console (opcional):** se `/obrigado` aparecer como "Indexada, mas bloqueada pelo robots.txt", pedir nova inspeção. A página deve passar para "Excluída pela tag noindex".
