# VSL — Bíblia Organizada por Temas (Douglas Crochi)

Página de vendas da VSL em douglascrochi.com.br.

- Site estático em `public/` (sem build). Publicação: Cloudflare Pages ligado a este repositório; **push na `main` publica**. Não rodar `wrangler pages deploy` em paralelo.
- Player VTurb (teste A/B com 4 variantes). Tudo abaixo do vídeo tem a classe `esconder`, e quem revela no pitch é a VTurb (delay CTA no painel).
- Prévia completa sem esperar o vídeo: `/?liberar=1`.
- `functions/media/depoimentos/[arquivo].js` serve os MP4 com Range (206): o Pages estático não faz isso e o iPhone precisa.
- Checkout Hotmart nos botões `.js-checkout`; `app.js` repassa utm/src/sck/fbclid ao checkout.
- Design: `design/DESIGN.md` e `design/referencias.md`.

## DNS anterior (Hostinger), trocado em 07/12/2026
Para voltar atrás, recriar no DNS da Cloudflare (todos com proxy):
- A `@` 88.223.87.154
- A `@` 148.135.128.220
- AAAA `@` 2a02:4780:4f:e18f:4e70:1163:cffe:bdb7
- AAAA `@` 2a02:4780:1e:2371:b2c0:55f6:637e:b1f2
- CNAME `www` www.douglascrochi.com.br.cdn.hstgr.net

Atual: CNAME `@` e `www` → douglas-crochi-vsl.pages.dev (proxy ligado).
