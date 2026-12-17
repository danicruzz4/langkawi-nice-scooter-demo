# Pasar la web a un dominio propio

Ahora la web está en Vercel: https://langkawinicescooter.com/ (repo conectado, rama main, sin build). Con dominio propio, añádelo en Vercel › Project › Settings › Domains y sigue los DNS que indique Vercel (en vez de los de GitHub de abajo).

1. Compra el dominio (por ejemplo `langkawinice.com`).
2. En el proveedor del dominio, crea estos registros DNS:
   - `A` para `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` para `www` → `danicruzz4.github.io`
3. En GitHub, Settings › Pages › Custom domain: escribe el dominio y activa "Enforce HTTPS" cuando lo permita.
4. Cambia la URL base en dos sitios y publica:
   - `tools/tours-data.mjs` → `export const SITE = "https://TU-DOMINIO/";` y ejecuta `node tools/build-tours.mjs` (regenera páginas, sitemap.xml y robots.txt).
   - `index.html` → las URLs de `og:url`, `og:image`, `canonical` y el bloque JSON-LD.
5. En Google Search Console, añade el dominio y envía `https://TU-DOMINIO/sitemap.xml`.

# Pagos de verdad con Stripe
En `index.html`, `NICE_CONFIG.payLink` es ahora un enlace de PRUEBA (`buy.stripe.com/test_...`).
Cámbialo por el Payment Link en modo live. El aviso "Test mode" desaparece solo.
