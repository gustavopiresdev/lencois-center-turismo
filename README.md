# Lençóis Center Turismo — site institucional

Site trilíngue (português, inglês e espanhol) para a **Lençóis Center Turismo**, empresa de hospedagem, passeios e transfer privativo em Barreirinhas, nos Lençóis Maranhenses (MA).

**Ver online:** https://claude.ai/artifact/Aa1menS1kK2GGKT5xEkhke

![Abertura do site](screenshots/hero.jpg)

## O que o site faz

- **Catálogo de passeios** com horário e preço por pessoa ou por dupla, filtros (manhã, tarde, dia todo) e reserva direta pelo WhatsApp.
- **Monte sua viagem:** formulário que junta datas, pessoas, quarto, passeios e transfer, calcula uma estimativa e envia o pedido pronto para o WhatsApp.
- **Roteiros prontos** que preenchem o formulário com um clique.
- **Mapa interativo** dos destinos, **quando ir** (gráfico das lagoas mês a mês) e **perguntas frequentes**.
- **Três idiomas** com troca instantânea.

## Experiências de rolagem

- Abertura "Lençóis Maranhenses" em que o nome vira janela para a paisagem.
- Vitrine dos passeios em cilindro 3D com painel de venda.
- "Sua viagem em 3 momentos": pilha de fotos que troca com a rolagem ou ao arrastar.
- Quartos em layout editorial com galeria horizontal guiada pela rolagem.
- Experiência da rosa: a flor desabrocha, as pétalas se soltam e revelam o quarto decorado para casal.
- Galeria de fotos dos hóspedes em serpentina, com uma linha de luz.

| | |
|---|---|
| ![Passeios](screenshots/passeios.jpg) | ![Rosa](screenshots/rosa.jpg) |
| ![Três momentos](screenshots/tres-momentos.jpg) | ![Quartos](screenshots/quartos.jpg) |

## Técnica

- HTML, CSS e JavaScript puros, sem framework.
- Imagens em WebP com `srcset`, pré-carregamento da imagem principal e marcação de largura e altura (CLS 0).
- Inicialização em partes no tempo livre do navegador (`requestIdleCallback`) para reduzir o bloqueio da página.
- Animações só com `transform` e `opacity`, respeitando `prefers-reduced-motion`.
- Acessibilidade: navegação por teclado, contraste revisado, alvos de toque de 44px, regiões nomeadas.
- SEO: dados estruturados (LodgingBusiness, TravelAgency, catálogo de passeios, FAQPage), `hreflang`, sitemap e robots.
- Cabeçalhos de segurança prontos para Netlify (`_headers`/`netlify.toml`) e Apache (`.htaccess`).
- PWA com service worker.

Lighthouse (celular, servidor local): Desempenho 90+, Acessibilidade 97, Boas práticas 96, SEO 100.

## Como rodar

É um site estático. Basta servir a pasta:

```bash
python3 -m http.server 8000
```

e abrir `http://localhost:8000`.

## Autor

Desenvolvido por **Gustavo Pires** — [Nexora Studio](https://www.linkedin.com/in/gustavopirescarneirodev).
