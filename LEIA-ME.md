# Lençóis Center Turismo — site pronto para publicar

## O que tem aqui
| Arquivo | O que é |
|---|---|
| `index.html` | Site em português |
| `en.html` / `es.html` | Site em inglês e espanhol (troca pelo seletor PT · EN · ES no menu) |
| `catalogo.html` | Catálogo estilo app para mandar o link no WhatsApp (3 idiomas) |
| `obrigado.html` | Página que aparece depois que o cliente envia o pedido |
| `404.html` | Página de "não encontrado" |
| `assets/dados.js` | **Preços e itens do catálogo. Edite só aqui.** |
| `fotos/` | Coloque as fotos aqui (veja `fotos/LEIA-ME.txt`) |
| `manifest.webmanifest` + `sw.js` | Deixa o site instalável no celular e funcionando offline |
| `robots.txt` + `sitemap.xml` | Para o Google |
| `netlify.toml` | Configurações da Netlify (cache e segurança) |

## Antes de publicar
1. **Domínio:** os arquivos usam `https://lencoiscenter.netlify.app`. Se o domínio for outro, use "Substituir em todos os arquivos" (VS Code: Ctrl+Shift+H) e troque `https://lencoiscenter.netlify.app` pelo endereço real (sem barra no final).
2. **Preços:** abra `assets/dados.js` e troque `null` pelo valor em reais. Ex.: `'Lagoa Azul': { preco: 120, por: 'pessoa' }`. O site, o catálogo e a calculadora se atualizam sozinhos.
3. **Fotos:** coloque na pasta `fotos/` com os nomes da lista.
4. **Endereço e Instagram:** procure por `EDITAR` no `index.html`, `en.html` e `es.html`.

## Publicar na Netlify
Arraste a pasta inteira em app.netlify.com/drop. Depois, em *Domain settings*, conecte o domínio.

## Depois de publicar (Google)
1. Google Search Console → adicionar o domínio → enviar `https://lencoiscenter.netlify.app/sitemap.xml`.
2. Perfil da Empresa no Google (Google Maps) → colocar o link do site, fotos e horário.
3. Teste a imagem de compartilhamento colando o link no WhatsApp.

## Observações
- As mensagens do WhatsApp saem no idioma do visitante (inglês ou espanhol nas versões traduzidas).
- A calculadora só soma itens com preço definido. O resto aparece como "sob consulta".
- A instalação no celular e o modo offline só funcionam com o site publicado em https.
