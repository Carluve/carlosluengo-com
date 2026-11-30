# Plan SEO y GEO de carlosluengo.com

Auditoría en vivo del 30 de noviembre de 2026 (`python3 scripts/seo-audit.py`).
Se rastrearon las 152 URLs del sitemap y se midió el rendimiento con Playwright,
con emulación de móvil, 4G lento y CPU ×4.

## Punto de partida

| Área | Estado el 30-nov-2026 |
|---|---|
| Rastreo | Las 152 URLs del sitemap dan 200. robots.txt con Content Signals; GPTBot, ClaudeBot y PerplexityBot reciben 200 en posts, `.md` y `/llms.txt` |
| GEO | `llms.txt` y `llms-full.txt`; gemelo `.md` de cada post; `Accept: text/markdown` devuelve Markdown; `/.well-known/api-catalog` |
| Datos estructurados | JSON-LD en todas las páginas: WebSite, Person (ORCID y sameAs), BlogPosting en 100 posts, BreadcrumbList, CollectionPage |
| Rendimiento | LCP de 1,2 a 1,5 s, CLS 0 y TTFB de 30 a 80 ms en inicio, /blog y un post |
| Errores | 60 enlaces internos en 404, 83 títulos de más de 60 caracteres, páginas noindex en el sitemap, descripciones duplicadas, 66 portadas sin texto alternativo |

## Fase 1: arreglos técnicos (PR #48)

| # | Problema | Arreglo |
|---|---|---|
| 1 | SerieNav y SerieCard enlazan `/<slug>` en vez de `/blog/<slug>`: 60 enlaces en 404 | Patrón de permalink del post + 120 redirecciones 301 en `public/_redirects` |
| 2 | 83 títulos cortados en los resultados de búsqueda | El sufijo «— Carlos Luengo» solo se añade si el total cabe en 60 caracteres; 52 posts con `metadata.title` propio de 60 o menos. El H1 no cambia |
| 3 | `/blog/2..4` (noindex) en el sitemap | Excluidos |
| 4 | Categoría Producto sin descripción; títulos de categoría que chocan con `/academia`; paginación con la misma descripción | Descripción ES/EN, «X · Blog» y «(Página N)» |
| 5 | Descripciones de inicio y Sobre mí de 185 a 207 caracteres | 160 o menos |
| 6 | BlogPosting con el autor solo por `@id` | Nombre y URL en línea, `timeRequired` y, en las series, `isPartOf` CreativeWorkSeries con `position` |
| 7 | 66 portadas con `alt` vacío | El texto alternativo es el título del post si no hay `imageAlt` |

## Fase 2: lo que necesita a Carlos (configuración externa)

1. **Crawler Hints** en la zona de Cloudflare (Caching → Configuration). Avisa por IndexNow a Bing, Yandex y otros cuando cambia una página. Es un cambio de ajuste de cuenta: requiere su OK.
2. **Search Console y Bing Webmaster Tools**: tras el despliegue, reenviar `sitemap-index.xml` y pedir la validación de «No encontrado (404)» para las URLs `/cloudflare-*-guia` y `/producto-*`.
3. **Bing Webmaster**: también alimenta a ChatGPT Search y Copilot, así que conviene tenerlo verificado.

## Fase 3: contenido (continuo)

- Cada post nuevo con `metadata.title` si el título pasa de 44 caracteres (44 + «— Carlos Luengo» = 60).
- `imageAlt` descriptivo en las portadas que no repiten el título.
- `updateDate` solo cuando cambia el contenido de verdad, como las novedades de noviembre del PR #47; nunca para aparentar frescura.
- Enlaces internos con `/blog/<slug>` completo; las series ya enlazan el siguiente capítulo.
- Fechas de publicación nunca en el futuro.

## Fase 4: medición (mensual)

- `python3 scripts/seo-audit.py`: duplicados, longitudes, noindex, JSON-LD, texto alternativo.
- Search Console: cobertura, consultas y CTR de los posts con título nuevo, comparando 4 semanas antes y después.
- Cloudflare AI Crawl Control: qué crawlers de IA leen la web y con qué frecuencia.
- Referencias desde chatgpt.com, perplexity.ai y claude.ai en Web Analytics y GA4.
