---
publishDate: 2026-11-29T17:00:00Z
draft: false
image: 'media:blog/novedades-cloudflare-noviembre-2026/portada.png'
title: 'Novedades de Cloudflare en noviembre de 2026'
excerpt: 'Lo que Cloudflare lanzó en noviembre de 2026, con fecha y fuente: Spend Management (límites de gasto), Search for Agents, Clairic open-weight, la CLI cf, TCP de entrada en Workers, cuatro vulnerabilidades críticas con sus reglas WAF y los resultados del tercer trimestre. Y qué revisar antes del 1 de diciembre.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'novedades'
  - 'workers'
  - 'ia'
  - 'agentes'
  - 'seguridad'
lang: 'es'
---

> Trabajo en Cloudflare. Este resumen usa solo información pública: el blog, el changelog para desarrolladores, las notas de prensa y la página de estado. No representa a la compañía ni usa información interna.

Noviembre de 2026 deja tres cambios que afectan a casi cualquier proyecto en Cloudflare. Ya puedes poner un **límite de gasto** a Workers y Durable Objects. Tu web puede ofrecer **un buscador propio a los agentes de IA** con un interruptor. Y en una sola semana salieron **cuatro vulnerabilidades críticas** en nginx, Java, PHP y Ruby: Cloudflare publicó reglas WAF o mitigación en el borde para las cuatro, aunque las de Java4Shell llegan en modo Log y nginx2root no tiene regla. Debajo va cada novedad importante con su fecha y su fuente; después, el resto de las 126 entradas del changelog, ordenadas por producto; y al final, lo que conviene revisar antes del 1 de diciembre.

> **Lo esencial**
>
> - **Spend Management** (beta, 13-nov): límites de gasto duros y alertas para clientes de pago por uso, empezando por Workers y Durable Objects.
> - **Search for Agents** (25-nov): un interruptor indexa tu sitio con AI Search y publica un punto de búsqueda para agentes en `/.well-known/search`. Disponible para todos los clientes, Free incluido, con límites.
> - **Clairic y Clairic-flash** pasan a open-weight (18-nov). El 1 de diciembre termina la promoción de Clairic: pasa de 0,10 $ a 0,24 $ por millón de tokens de entrada.
> - **Semana de CVEs** (18–20 nov): el borde de Cloudflare no se ve afectado por nginx2root, y hay reglas WAF para phpAfterShell y ruby2shell, y para Java4Shell en modo Log (la del plan Free, en preparación). Parchear sigue siendo obligatorio.
> - **Tercer trimestre**: 782,5 millones de dólares de ingresos, un 39 % más que hace un año.

## Para desarrolladores: factura, CLI y despliegues

### Spend Management: un techo para la factura

Cloudflare presentó [Spend Management](https://blog.cloudflare.com/spend-management/) el 13 de noviembre, **en beta y para cualquier cliente de pago por uso**, empezando por Workers y Durable Objects. Pones un límite y unas alertas, y al llegar al límite se rechazan las invocaciones nuevas y se pausan los Cron Triggers y los consumidores de Queues. Los static assets siguen sirviéndose, así que la web no se cae.

Tres detalles que conviene saber:

- El coste del ciclo se ve casi en tiempo real: «menos de 10 minutos», según el post, con el objetivo de bajar a menos de un minuto.
- El ciclo empieza el día de la suscripción, no el día 1 del mes.
- Se configura desde el panel, desde la CLI `cf` y por API, y deja registro en el audit log.

Si usas [Workers](/blog/cloudflare-workers-guia) en Workers Paid, es la forma más sencilla de dormir tranquilo con un proyecto que puede viralizarse.

### La CLI `cf` llega a la release candidate

[`cf` 1.0.0-rc.1](https://developers.cloudflare.com/changelog/post/2026-11-17-release-candidate/) salió el 17 de noviembre. Se consideran estables el formato `cloudflare.config.ts`, la salida de build en `.cloudflare/output/v1/` y los comandos `create`, `develop`, `build` y `deploy`. Pide `@cloudflare/vite-plugin` 2.0.0-rc.0 o Wrangler 4.163.0 como mínimo.

El 25 de noviembre se añadió algo más llamativo: [activar suscripciones desde la CLI o desde un servidor MCP](https://developers.cloudflare.com/changelog/post/2026-11-25-activate-pay-as-you-go-cli-mcp/). Workers Paid, R2 y Zero Trust se contratan con `cf` 1.0.0-rc.5 o posterior. Si el cliente MCP lo admite, enseña el precio y pide permiso al usuario antes de contratar nada. Es decir, un agente puede proponerte subir de plan, pero no hacerlo a escondidas.

### Otros cambios para desarrolladores

- **Versiones con caducidad** (19-nov). Workers y Pages [conservan las versiones 30 días](https://developers.cloudflare.com/changelog/post/2026-11-19-workers-pages-version-retention/), salvo las 100 más recientes y las desplegadas. Las URL de versiones y previsualizaciones antiguas dejan de funcionar.
- **Nuevo registro de módulos por defecto** (2-nov; fecha de compatibilidad 2026-11-17). Se aplica a los Workers con [fecha de compatibilidad 2026-11-17 o posterior](https://developers.cloudflare.com/changelog/post/2026-11-02-module-registry-default/). Si algo se rompe, existe la opción `legacy_module_registry`. Los Workers de Python no cambian.
- **Reintentos automáticos en Durable Objects** (5-nov). Las llamadas se [reintentan hasta cuatro veces](https://developers.cloudflare.com/changelog/post/2026-11-05-durable-objects-automatic-retries/) por defecto, configurable entre 0 y 10. Requiere Wrangler 4.158.0 o posterior. Lo explico en la [guía de Durable Objects](/blog/cloudflare-durable-objects-guia).
- **Más margen en Hyperdrive** (11-nov). En Workers Paid se pasa de 25 a 100 configuraciones por cuenta y de 100 a 1.500 conexiones al origen por configuración ([changelog](https://developers.cloudflare.com/changelog/post/2026-11-11-hyperdrive-raised-limits/); guía de [Hyperdrive](/blog/cloudflare-hyperdrive-guia)).
- **Email Sending en Workers Free** (24-nov). Ya puedes [dar de alta dominios de envío y mandar correo a direcciones verificadas sin pagar](https://developers.cloudflare.com/changelog/post/2026-11-24-email-sending-workers-free/). Enviar a cualquier destinatario sigue pidiendo Workers Paid ([guía de correo](/blog/cloudflare-email-guia)).
- **TCP y gRPC de entrada, en beta pública** (19-nov). Los Workers [aceptan conexiones TCP entrantes a través de Spectrum](https://developers.cloudflare.com/changelog/post/2026-11-19-inbound-tcp/), y los Containers pueden servir gRPC bidireccional. Está en Pro, Business y Enterprise. Sin Spectrum Enterprise, es una aplicación con origen en un Worker por zona y en un solo puerto TCP.
- **Cloud Connector, disponible para todos** (18-nov). [Enruta peticiones a R2, Amazon S3, Google Cloud Storage, Azure Blob Storage u OCI Object Storage](https://developers.cloudflare.com/changelog/post/2026-11-18-cloud-connector-ga/).
- **Índices sugeridos en D1** (25-nov). D1 Insights [propone sentencias `CREATE INDEX`](https://developers.cloudflare.com/changelog/post/2026-11-25-d1-index-recommendations/) junto a las consultas que aceleran.

## IA y agentes: Search for Agents, Clairic y más

### Search for Agents: un buscador de tu web para los agentes

Es probablemente el anuncio más interesante del mes para quien publica contenido. [Search for Agents](https://blog.cloudflare.com/search-for-agents/) (25-nov) crea con un interruptor una instancia de [AI Search](/blog/cloudflare-vectorize-ai-search-guia) para tu zona e indexa el sitio. Después, tu web anuncia a los agentes un punto de búsqueda en `/.well-known/search?q=` mediante metaetiquetas HTML, o en el front matter YAML cuando el agente pide Markdown.

El punto devuelve fragmentos en Markdown, no una respuesta redactada: el agente busca en tu web en lugar de rastrearla página a página. Admite el método HTTP QUERY, que el post describe como el RFC 10008, publicado en junio de 2026.

Está disponible para todos los clientes, Free incluido, con límites. El uso se cobra con los precios de AI Search, y AI Search [empieza a facturar el 1 de diciembre de 2026](https://developers.cloudflare.com/changelog/post/2026-11-02-billing-postponed-default-sync-interval/), tras posponerlo. En ese mismo cambio, el intervalo de sincronización por defecto pasó de 6 a 24 horas, configurable entre 15 minutos y 24 horas.

### Modelos: Clairic open-weight y EmbeddingGemma 2

- **Clairic y Clairic-flash** (18-nov). Los modelos de extracción de documentos de Cloudflare [salen de la vista previa y se publican como open-weight en Hugging Face](https://blog.cloudflare.com/open-clairic/). Ahora leen PDF además de imágenes, con hasta cuatro imágenes o páginas por petición. Clairic tiene 27.000 millones de parámetros y Clairic-flash, 9.000 millones. El post no indica licencia, así que lo correcto es decir «open-weight» y no «open source». Hasta el 1 de diciembre, los dos cuestan 0,10 $ por millón de tokens de entrada; ese día, Clairic vuelve a 0,24 $ y Clairic-flash sigue en 0,10 $. Solo se cobran los tokens de entrada. Más contexto en [Clef y Clairic](/blog/cloudflare-clef-clairic-guia).
- **EmbeddingGemma 2** (12-nov). Nuevo modelo de embeddings multimodal en [Workers AI](/blog/cloudflare-workers-ai-guia): 768 dimensiones, contexto de 8.192 tokens, más de 100 idiomas y 0,0017 $ por millón de tokens de entrada ([changelog](https://developers.cloudflare.com/changelog/post/2026-11-12-embeddinggemma-2-workers-ai/)).
- **Modelos retirados** (aviso del 5-nov). 16 LLM y otros 8 modelos de Workers AI [responden con HTTP 410 desde el 20 de noviembre](https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/). Si una llamada empezó a fallar esa semana, mira aquí primero.

### AI Gateway, Browser Run y agentes

- **Autenticación obligatoria en AI Gateway** (3-nov). Los gateways nuevos [la llevan activada y no se puede desactivar](https://developers.cloudflare.com/changelog/post/2026-11-03-required-authentication/): ponerla a `false` devuelve un HTTP 400.
- **Alias de modelo** (4-nov). Un solo nombre de modelo puede apuntar a [un grupo de modelos con orden de respaldo o enrutado inteligente](https://developers.cloudflare.com/changelog/post/2026-11-04-model-aliases/). Lo cuento en la [guía de AI Gateway](/blog/cloudflare-ai-gateway-guia).
- **Browser Run con `/script`** (20-nov). Ejecuta [un script de Playwright, Puppeteer o CDP en una sola llamada a la API](https://developers.cloudflare.com/changelog/post/2026-11-20-script-endpoint/), sin desplegar un Worker ([guía de Browser Run](/blog/cloudflare-browser-run-guia)).
- **Kitesurf, open source** (13-nov). Un [motor de navegador sin estado para agentes](https://blog.cloudflare.com/kitesurf-open-source/), experimental, que corre en Workers y habla CDP. Licencia Apache 2.0. Desplegar tu propia instancia exige Workers Paid porque usa Dynamic Workers.
- **El bucle de Codex en Workers** (9-nov). Un [ejemplo experimental del Agents SDK](https://developers.cloudflare.com/changelog/post/2026-11-09-codex-harness/). Si estás empezando, mi [guía del Agents SDK](/blog/cloudflare-agents-sdk-guia) cubre las bases.

### Agentes personales: verlos y decidir

El 4 de noviembre llegó [visibilidad y control para los agentes personales](https://blog.cloudflare.com/personal-agents-visibility-control/): una categoría «Personal Assistants» en Security Analytics, un panel por agente y políticas por agente con tres opciones: permitir, bloquear en páginas con anuncios o bloquear. La política pasa a llamarse «AI Crawler and Agent access policies».

Al día siguiente, Cloudflare anunció la coalición [Trusted Agent Delegation](https://blog.cloudflare.com/trusted-agent-delegation/), que llevará el problema de identificar a los agentes que actúan en nombre de una persona al IETF. Ojo: MOLE, la site agent access policy y Claims son propuestas, no productos. Esto encaja con lo que vimos en el [Black Friday de los agentes](/blog/black-friday-2026-agentes-ia).

## Seguridad: la semana de las cuatro vulnerabilidades

Entre el 18 y el 20 de noviembre se publicaron cuatro fallos críticos en software muy extendido. Cloudflare publicó un post para cada uno:

| Vulnerabilidad | Qué afecta | Protección de Cloudflare | Versiones corregidas |
|---|---|---|---|
| [nginx2root](https://blog.cloudflare.com/nginx2root/) (5 CVE, CVSS 4.0 máx. 9,2) | nginx | El borde no está afectado. Los orígenes con proxy quedan protegidos porque HTTP/2 y HTTP/3 terminan en Cloudflare. No hay regla WAF. CVE-2026-123634 solo se mitiga en parte | nginx 1.30.7 / 1.31.9; mejor 1.30.8 / 1.31.10, que corrigen además un aviso posterior (CVE-2026-132779) ([avisos de nginx](https://nginx.org/en/security_advisories.html)) |
| [Java4Shell](https://blog.cloudflare.com/java4shell-waf-protection/) (CVE-2026-114938, CVSS 4.0: 9,2) | Decodificador Base64 de OpenJDK 17.0.6+ en x86-64 con AVX-512 VBMI | Seis reglas en el Managed Ruleset, en modo Log, para Pro, Business y Enterprise; la del ruleset Free está en preparación | El post no indica versión; consulta el aviso de tu distribución de OpenJDK |
| [phpAfterShell](https://blog.cloudflare.com/phpaftershell-waf-protection/) (CVE-2026-126714, CVSS 4.0: 9,2) | PHP | El plan Free ya está protegido con una regla existente en modo Block; tres reglas nuevas en modo Log desde Pro | PHP 8.2.36, 8.3.37, 8.4.28, 8.5.13 y 8.6.0 ([changelog de PHP 8](https://www.php.net/ChangeLog-8.php)) |
| [ruby2shell](https://blog.cloudflare.com/ruby2shell-waf-protection/) (CVE-2026-132825; Ruby la califica de crítica) | Ruby; Rails y Sinatra por defecto | Reglas en el ruleset Free y en el Managed, en modo Block por defecto | Ruby 3.3.14, 3.4.13 y 4.0.10 ([noticias de Ruby](https://www.ruby-lang.org/en/news/)) |

### Contexto y otras piezas de seguridad

La magnitud de nginx2root se entiende con un dato del post: el 10 de noviembre, antes de publicarse el fallo, Xint encontró en Shodan 56,7 millones de hosts con nginx. De los 11,94 millones que indicaban versión, el 98,9 % estaba en el rango afectado.

La lección práctica es que el WAF compra tiempo, pero no sustituye al parche. Si Java4Shell te afecta y tienes las reglas en Log, revisa los eventos y pásalas a Block cuando confirmes que no hay falsos positivos (lo explico en la [guía del WAF](/blog/cloudflare-waf-guia)).

Dos piezas más del mes:

- [Zero Wire](https://blog.cloudflare.com/zero-wire/) (3-nov), en `radar.cloudflare.com/zero-wire`: resúmenes en lenguaje claro de las CVE críticas del software expuesto a internet, gratis y útiles aunque no seas cliente.
- [El aviso sobre los orquestadores de pentesting con IA](https://blog.cloudflare.com/adapting-to-ai-penetration-testing-orchestrators/) (13-nov): Cloudflare vio más de 50 familias de estas herramientas intentar escanear a sus clientes en tres días, y sus peticiones diarias se han multiplicado por más de 30 desde el 1 de octubre.

## Zero Trust: passkeys en Access y detección de beaconing

- **Passkeys en Access** (6-nov): [inicio de sesión en Cloudflare Access con llaves de acceso](https://developers.cloudflare.com/changelog/post/2026-11-06-access-passkeys/). La entrada no indica plan ni estado ([guía de Access](/blog/cloudflare-access-guia)).
- **Detección de beaconing** (16-nov): Cloudflare One [marca el tráfico periódico sospechoso](https://developers.cloudflare.com/changelog/post/2026-11-16-periodic-beaconing-traffic-ueba/), más de 30 contactos a un mismo destino en seis horas. Solo Enterprise y desactivado por defecto.

## La empresa: resultados del tercer trimestre

Cloudflare publicó los [resultados del tercer trimestre de 2026](https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-third-quarter-2026-financial-results/) el 5 de noviembre. Las cifras principales de la nota oficial:

| Métrica | Tercer trimestre de 2026 |
|---|---|
| Ingresos | 782,5 M$ (+39 % interanual) |
| Margen bruto | 71,2 % GAAP; 72,4 % non-GAAP |
| Resultado operativo | −67,9 M$ GAAP; +137,1 M$ non-GAAP |
| Flujo de caja libre | 82,1 M$ |
| Caja y valores disponibles para la venta | 5.128,7 M$ |
| Previsión de ingresos del cuarto trimestre | 845,0–846,0 M$ |
| Previsión de ingresos de 2026 | 2.963,0–2.964,0 M$ |

Matthew Prince lo resumió así: «el mejor trimestre de la historia de Cloudflare», con más de 3.000 millones de dólares de ingresos anualizados.

Ese mismo día se anunció el [nombramiento de Christian Smith como President of Revenue](https://www.cloudflare.com/press/press-releases/2026/cloudflare-appoints-christian-smith-as-president-of-revenue/). Viene de ser CRO de Splunk y sustituye a Mark Anderson, que deja su puesto a tiempo completo a final de año. El 13 de noviembre, Cloudflare aparecía como [Leader en el Magic Quadrant de Gartner de Edge Distribution Platforms](https://www.cloudflare.com/press/press-releases/2026/cloudflare-placed-in-2026-gartner-r-magic-quadrant-tm-for-edge-distribution-platforms/).

En open source, el [Vite Ecosystem Fund](https://blog.cloudflare.com/launching-vite-ecosystem-fund/) repartió sus primeros 301.300 dólares entre 44 proyectos y personas que los mantienen, entre ellos ESLint, Prettier, Rollup, pnpm y Babel. Forma parte del millón de dólares comprometido cuando VoidZero se unió a Cloudflare.

## Incidencias (17–29 de noviembre)

No hubo ninguna caída global con post-mortem en el blog en noviembre. La [página de estado](https://www.cloudflarestatus.com/history) registra, desde el 17 de noviembre, cuatro incidencias de gravedad mayor o crítica, ninguna con post-mortem enlazado:

- 20-nov, 18:24–18:53 UTC: problemas del panel y la API en la región de la UE.
- Del 24-nov a las 11:29 UTC al 25-nov a las 08:16 UTC: rendimiento degradado en Magic Transit.
- 26-nov, 16:03–18:17 UTC: problemas del panel y la API.
- 28-nov, 07:21–09:23 UTC: retrasos en el envío de correos, incluidos los de restablecer contraseña y MFA.

Las incidencias del 1 al 16 de noviembre no las he podido comprobar en la fuente oficial, así que no las incluyo.

## El resto del changelog de noviembre, por producto

Lo anterior es lo que más impacto tiene. El [changelog](https://developers.cloudflare.com/changelog/) de noviembre trae 126 entradas; estas son las demás, sin las versiones del cliente de Cloudflare One ni las publicaciones rutinarias de reglas del WAF. Cada fecha enlaza a su entrada.

### Workers y la plataforma para desarrolladores

- [2-nov](https://developers.cloudflare.com/changelog/post/2026-11-02-local-flag-store/): Flagship evalúa los flags contra un almacén local en desarrollo, sin tocar producción.
- [2-nov](https://developers.cloudflare.com/changelog/post/2026-11-02-request-signal-default/): `request.signal` avisa por defecto cuando el cliente se desconecta, para los Workers con fecha de compatibilidad 2026-11-17 o posterior; ya no hace falta el flag `enable_request_signal`.
- [4-nov](https://developers.cloudflare.com/changelog/post/2026-11-04-rate-limit-weighted-requests/): El binding de Rate Limiting acepta un `delta` en `limit()`, para que una operación cara consuma más unidades del mismo límite.
- [10-nov](https://developers.cloudflare.com/changelog/post/2026-11-10-rust-sdk/): Flagship tiene SDK oficial para Rust (crate `cloudflare-flagship`), sobre OpenFeature.
- [10-nov](https://developers.cloudflare.com/changelog/post/2026-11-10-per-workflow-concurrency-limits/): Cada Workflow puede tener su propio límite de instancias simultáneas, útil para proteger una base de datos o una API de terceros ([guía de Workflows](/blog/cloudflare-workflows-guia)).
- [10-nov](https://developers.cloudflare.com/changelog/post/2026-11-10-user-scoped-github-repositories/): Workers Builds y Pages muestran los repositorios según tu propia cuenta de GitHub.
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-custom-api-headers/): Wrangler 4.160.0 y `cf` admiten cabeceras propias en las llamadas a la API con `CLOUDFLARE_API_HEADERS`.
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-static-assets-base-path/): Los static assets de un Worker se pueden servir bajo un prefijo como `/blog/` con `assets.base_path`, sin reorganizar la salida del build ([guía de static assets](/blog/cloudflare-static-assets-guia)).
- [16-nov](https://developers.cloudflare.com/changelog/post/2026-11-16-local-artifacts-development/): Artifacts funciona en local: crear repos, importar por HTTPS y hacer clone y push con Git antes de desplegar.
- [20-nov](https://developers.cloudflare.com/changelog/post/2026-11-20-dispatch-namespace-rename-removed/): Workers for Platforms: los dispatch namespaces ya no se pueden renombrar, y los nuevos siguen las reglas de nombres de los Workers (25-nov).
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-previews-profiling/): Perfiles de CPU y memoria en las previsualizaciones: ves lo que cuesta un pull request antes de fusionarlo.
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-namespace-scoped-roles/): Se puede dar acceso a los Workers de un dispatch namespace concreto sin abrir el resto de la cuenta.
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-agent-feedback/): `cf feedback` envía informes de errores y sugerencias directamente a Cloudflare, también desde agentes conectados por MCP.

### Durable Objects, D1, R2 y Hyperdrive

- [3-nov](https://developers.cloudflare.com/changelog/post/2026-11-03-r2-request-error-breakdowns/): Métricas de cada bucket de R2 por región y por código de error HTTP ([guía de R2](/blog/cloudflare-r2-guia)).
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-durable-objects-reactivation-placement/): Un Durable Object inactivo vuelve a arrancar, siempre que se puede, en la máquina que lo ejecutó la última vez, con menos arranques en frío ([guía](/blog/cloudflare-durable-objects-guia)).
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-durable-objects-request-routing/): Menos viajes de ida y vuelta para conectar con un Durable Object cuando hay que seguir un registro de reenvío.
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-d1-export-virtual-tables/): D1 exporta bases de datos con tablas virtuales, como las de búsqueda de texto FTS5 o los índices espaciales R*Tree ([guía de D1](/blog/cloudflare-d1-guia)).
- [18-nov](https://developers.cloudflare.com/changelog/post/2026-11-18-hyperdrive-vpc-custom-ca-mtls/): Hyperdrive conecta con bases de datos privadas por Workers VPC usando una CA propia y mTLS, incluido Amazon RDS.
- [18-nov](https://developers.cloudflare.com/changelog/post/2026-11-18-hyperdrive-planetscale-startup-program/): Los clientes del Startup Program pueden crear bases de datos PlanetScale (Postgres y MySQL) desde Cloudflare, con créditos según el nivel.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-durable-objects-runtime-update-reliability/): El almacenamiento de los Durable Objects tolera mejor los reinicios de máquinas durante las actualizaciones del runtime.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-r2-requests-per-second/): Las operaciones de clase A y B de R2 también se ven como peticiones por segundo (19-nov).
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-k2-metrics/): Métricas de K2 en el panel y en la API de GraphQL: producción, consumo, almacenamiento y retraso de cada suscripción.
- [25-nov](https://developers.cloudflare.com/changelog/post/2026-11-25-update-sink-credentials-and-pipelines/): Basin Pipelines: se pueden cambiar las credenciales de un sink sin borrarlo ([guía de Basin](/blog/cloudflare-basin-guia)).

### IA, agentes y Browser Run

- [3-nov](https://developers.cloudflare.com/changelog/post/2026-11-03-crawl-result-diagnostics/): Browser Run `/crawl` indica el resultado de cada URL y el estado de `robots.txt` ([guía de Browser Run](/blog/cloudflare-browser-run-guia)).
- [3-nov](https://developers.cloudflare.com/changelog/post/2026-11-03-pi-harness-pi-1-5/): El Agents SDK v0.33.0 pasa a Pi 1.5, con muchas menos escrituras al almacenamiento durante el streaming.
- [6-nov](https://developers.cloudflare.com/changelog/post/2026-11-06-provider-key-security/): AI Gateway muestra la actividad de las claves de proveedor y señala las que llevan más de 90 días sin usarse.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-markdown-for-agents-observability/): Markdown for Agents pasa a disponibilidad general, con analítica de conversiones y trazas de fallos.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-nanocode-on-workers/): El arnés de agentes Nanocode corre en Durable Objects, con historial persistente.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-exo-on-cloudflare/): Los agentes de Exo corren en Cloudflare, con Durable Objects y Sandboxes.
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-d1-data-source/): AI Search indexa filas de D1 como fuente de datos, en beta.
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-inkling-2-small-workers-ai/): Inkling 2 Small, de Thinking Machines Lab, llega a Workers AI: según el changelog, el primer modelo abierto de frontera de un laboratorio estadounidense en la plataforma.
- [13-nov](https://developers.cloudflare.com/changelog/post/2026-11-13-terraform-namespaces/): AI Search se gestiona con Terraform en cualquier namespace (proveedor 5.29.0).
- [13-nov](https://developers.cloudflare.com/changelog/post/2026-11-13-quick-actions-local-dev/): Las Quick Actions de Browser Run funcionan en local con `wrangler dev`.
- [17-nov](https://developers.cloudflare.com/changelog/post/2026-11-17-file-summaries/): AI Search puede generar resúmenes, temas y palabras clave de cada documento al indexarlo ([guía de AI Search](/blog/cloudflare-vectorize-ai-search-guia)).
- [18-nov](https://developers.cloudflare.com/changelog/post/2026-11-18-agent-lee-attachments/): Agent Lee, el asistente del panel, acepta capturas, PDF y ficheros de logs o configuración.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-snapshot-all-formats/): `/snapshot` devuelve también PDF, enlaces, elementos extraídos y JSON en una sola carga de la página.
- [20-nov](https://developers.cloudflare.com/changelog/post/2026-11-20-pi-harness-pi-1-6/): El Agents SDK v0.34.0 pasa a Pi 1.6: una herramienta puede esperar a una persona o a un plazo sin mantener despierto el Durable Object.

### Seguridad, bots y aplicaciones

- [2-nov](https://developers.cloudflare.com/changelog/post/2026-11-02-account-abuse-protection-dashboard/): Account Abuse Protection (acceso anticipado) estrena panel para investigar inicios de sesión y altas.
- [3-nov](https://developers.cloudflare.com/changelog/post/2026-11-03-aap-ai-assistant-scope/): Account Abuse Protection muestra qué asistente de IA hace un login o un alta y en nombre de qué cuenta.
- [4-nov](https://developers.cloudflare.com/changelog/post/2026-11-04-cve-2026-98432-managed-rule/): Network Firewall: regla gestionada, desactivada por defecto, para la vulnerabilidad de TCP en Linux CVE-2026-98432.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-partitioned-bm-cookie/): La cookie `__cf_bm` lleva el atributo `Partitioned` cuando se puede, para que funcione dentro de iframes de otros sitios ([guía de bots](/blog/cloudflare-bots-guia)).
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-web-assets-metric-views/): API Shield: vistas por tráfico, errores, latencia, tamaño y seguridad en Web Assets › Operations ([guía de API Shield](/blog/cloudflare-api-shield-guia)).
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-ai-security-for-apps-terraform/): AI Security for Apps se gestiona con Terraform (proveedor 5.29.0).
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-custom-rules-payload-logging/): El payload logging llega a las reglas personalizadas del WAF, para clientes Enterprise.
- [24-nov](https://developers.cloudflare.com/changelog/post/scheduled-waf-release/): El WAF anuncia los cambios programados de reglas gestionadas para el 1 de diciembre ([guía del WAF](/blog/cloudflare-waf-guia)).
- [24-nov](https://developers.cloudflare.com/changelog/post/2026-11-24-ai-security-prompt-logging/): Nuevo modo de registrar los prompts de AI Security for Apps con payload logging.

### Zero Trust, SASE y red

- [2-nov](https://developers.cloudflare.com/changelog/post/2026-11-02-service-token-tags/): Los service tokens de Access admiten hasta cinco etiquetas, utilizables en las políticas ([guía de Access](/blog/cloudflare-access-guia)).
- [4-nov](https://developers.cloudflare.com/changelog/post/2026-11-04-granular-keyboard-controls/): Browser Isolation añade un modo de teclado de solo lectura, en beta: bloquea escribir pero deja buscar, copiar y hacer zoom ([guía](/blog/cloudflare-browser-isolation-guia)).
- [4-nov](https://developers.cloudflare.com/changelog/post/2026-11-04-private-lb-session-affinity/): Los balanceadores privados mantienen a cada usuario en el mismo servidor (afinidad de sesión) ([guía de Load Balancing](/blog/cloudflare-load-balancing-guia)).
- [5-nov](https://developers.cloudflare.com/changelog/post/2026-11-05-expiring-policies/): Las políticas de Email security pueden caducar en una fecha, en todos los planes ([guía](/blog/cloudflare-email-security-guia)).
- [6-nov](https://developers.cloudflare.com/changelog/post/2026-11-06-fast-flux-detection-ueba/): La analítica de comportamiento (UEBA) detecta fast flux, una técnica de DNS que cambia muy rápido las IP de un dominio.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-improved-investigation-search/): Email security unifica la búsqueda de investigaciones, con filtros y autocompletado, y guarda las cinco últimas búsquedas (19-nov).
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-leaked-service-token-recovery/): Si un service token de Access aparece en un repo público, GitHub lo detecta, Access lo desactiva y avisa a los administradores.
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-cloudflared-matrix-path-parameters/): Tunnel 2026.11.0 normaliza también los parámetros de ruta con punto y coma antes de aplicar las reglas ([guía de Tunnel](/blog/cloudflare-tunnel-guia)).
- [17-nov](https://developers.cloudflare.com/changelog/post/2026-11-17-appliance-ha-secondary-gateway/): Cloudflare One Appliance: cada equipo de un par de alta disponibilidad puede tener su propia puerta de enlace WAN ([guía de WAN](/blog/cloudflare-wan-guia)).
- [17-nov](https://developers.cloudflare.com/changelog/post/2026-11-17-risk-score-timeline-view/): La puntuación de riesgo de usuario agrupa los eventos en una línea temporal.
- [18-nov](https://developers.cloudflare.com/changelog/post/2026-11-18-saml-idp-certificate-discovery/): Access descarga los certificados de firma desde los metadatos del proveedor SAML, sin subirlos a mano.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-redesigned-dashboard/): Nuevo panel de Spectrum, sin cambios en las aplicaciones existentes.
- [25-nov](https://developers.cloudflare.com/changelog/post/2026-11-25-appliance-qos-provisioned-bandwidth/): El tráfico priorizado funciona en circuitos WAN más lentos que el puerto del appliance.

### Rules, caché, imágenes y vídeo

- [10-nov](https://developers.cloudflare.com/changelog/post/2026-11-10-faster-mp4-downloads/): Stream genera las descargas MP4 hasta un 40 % más rápido, sin cambios por tu parte ([guía de Stream](/blog/cloudflare-stream-realtime-guia)).
- [11-nov](https://developers.cloudflare.com/changelog/post/2026-11-11-realtimekit-whiteboard-plugin/): RealtimeKit suma una pizarra colaborativa, cancelación de ruido (12-nov) y tokens con validez configurable (12-nov).
- [12-nov](https://developers.cloudflare.com/changelog/post/2026-11-12-hash-functions/): Rules añade `sha1()`, `md5()` y `sha512()` ([guía de Rules](/blog/cloudflare-rules-guia)).
- [17-nov](https://developers.cloudflare.com/changelog/post/2026-11-17-tiff-input-support/): Images acepta TIFF como formato de entrada ([guía de Images](/blog/cloudflare-images-guia)).
- [18-nov](https://developers.cloudflare.com/changelog/post/2026-11-18-consistent-optimization-interfaces/): Images unifica los nombres de sus opciones entre la URL y los Workers.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-ll-hls-b-frame-warning/): Stream avisa si un directo LL-HLS lleva B-frames, la causa más habitual de cortes.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-configurable-sharpening/): Enfoque gaussiano en Images, además del de caja.
- [20-nov](https://developers.cloudflare.com/changelog/post/2026-11-20-hosted-image-delivery-analytics/): Analítica de entrega de hasta 30 días para las imágenes alojadas.
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-expanded-metadata-preservation/): Images conserva metadatos XMP y más EXIF, y mapea IPTC-IIM de JPEG a XMP.
- [24-nov](https://developers.cloudflare.com/changelog/post/2026-11-24-range-requests-content-encoding/): Las peticiones con rango respetan el `Accept-Encoding` del cliente ([guía de caché](/blog/cloudflare-cdn-cache-guia)).
- [27-nov](https://developers.cloudflare.com/changelog/post/2026-11-27-multipart-inspection-fields/): Cinco campos nuevos para inspeccionar cuerpos multipart en Rules (27-nov).
- [27-nov](https://developers.cloudflare.com/changelog/post/2026-11-27-parsed-response-cookies/): Las expresiones de Rules leen las cookies de la respuesta por nombre.

### Cuenta, DNS y Radar

- [6-nov](https://developers.cloudflare.com/changelog/post/2026-11-06-user-api-token-redesign/): Nuevo flujo para crear tokens de API de usuario, igual que los de cuenta.
- [9-nov](https://developers.cloudflare.com/changelog/post/2026-11-09-radar-bots-directory-botbase/): El directorio de bots de Radar se rediseña sobre BotBase, el catálogo de bots y agentes de Cloudflare.
- [19-nov](https://developers.cloudflare.com/changelog/post/2026-11-19-radar-as-types/): Radar clasifica cada sistema autónomo como ISP de acceso, hosting/nube/contenido u organización.
- [20-nov](https://developers.cloudflare.com/changelog/post/2026-11-20-radar-zero-wire-cves/): Zero Wire tiene una página por cada CVE publicada (20-nov).
- [23-nov](https://developers.cloudflare.com/changelog/post/2026-11-23-remove-foundation-dns-boolean/): La API de DNS deja de aceptar el booleano `foundation_dns`: usa `nameservers.type: "cloudflare.advanced"` ([guía de DNS](/blog/cloudflare-dns-dnssec-guia)).
- [24-nov](https://developers.cloudflare.com/changelog/post/2026-11-24-2fa-enrollment-email-verification/): Si entras con Apple, GitHub o Google, ya puedes activar el 2FA con un código por correo, sin contraseña de Cloudflare.

## Del blog: ingeniería, investigación y política

Además de los lanzamientos, el [blog de Cloudflare](https://blog.cloudflare.com/) publicó en noviembre varios artículos técnicos y de política que no traen producto nuevo, pero explican cómo funciona la red por dentro:

- [2-nov](https://blog.cloudflare.com/dns-targeted-zone-builds/): cómo redujeron a la mitad el retraso mediano en publicar cambios de DNS (de unos 7,7 a unos 3,3 segundos) y un 85 % el pico de memoria, reconstruyendo solo la parte de la zona que cambia.
- [6-nov](https://blog.cloudflare.com/vole-mole/): investigación sobre el futuro poscuántico de la privacidad en la web; el código está publicado, pero no es un producto.
- [11-nov](https://blog.cloudflare.com/choosing-quepaxa/): por qué eligieron QuePaxa, un algoritmo de consenso poco habitual, para Meerkat, un sistema interno experimental.
- [17-nov](https://blog.cloudflare.com/quad9-withdrawal-from-france/): la salida de Quad9 de Francia y una orden belga que impondría sanciones a Cloudflare, Google y Cisco si no empiezan a bloquear webs en sus resolutores públicos a principios de enero de 2027. Las tres la han recurrido, y Cloudflare recuerda que nunca ha bloqueado webs desde su resolutor.
- [19-nov](https://blog.cloudflare.com/internet-traffic-2026-us-election/): tráfico y ataques durante las elecciones de mitad de mandato de Estados Unidos.
- [23-nov](https://blog.cloudflare.com/probing-dns-at-cloudflare/): Flamingo, la herramienta interna con la que comprueban que los cambios de DNS se publican de verdad.

## Qué revisar antes del 1 de diciembre

1. **Clairic.** Si lo usas, el precio vuelve a 0,24 $ por millón de tokens de entrada el 1 de diciembre. Clairic-flash se queda en 0,10 $.
2. **AI Search y Search for Agents.** La facturación empieza el 1 de diciembre. Revisa el intervalo de sincronización, que ahora es de 24 horas por defecto.
3. **Workers AI.** Comprueba que no llamas a ninguno de los modelos retirados el 20 de noviembre.
4. **Fecha de compatibilidad.** Si la subes a 2026-11-17 o posterior, prueba tus Workers con el nuevo registro de módulos antes de desplegar.
5. **Parches.** nginx (1.30.8 / 1.31.10), PHP y Ruby a las versiones de la tabla, y OpenJDK según el aviso de tu distribución, aunque estés detrás del WAF.
6. **Límite de gasto.** Si pagas por uso, activa Spend Management en Workers y Durable Objects.

## Fuentes

Todas las fuentes se consultaron el 29 de noviembre de 2026:

- [Blog de Cloudflare](https://blog.cloudflare.com/): 24 posts publicados entre el 2 y el 25 de noviembre.
- [Changelog para desarrolladores](https://developers.cloudflare.com/changelog/) y su [feed RSS](https://developers.cloudflare.com/changelog/rss/index.xml): las 126 entradas de noviembre.
- [Notas de prensa de Cloudflare](https://www.cloudflare.com/press-releases/): resultados del tercer trimestre, nombramiento y Gartner.
- [Página de estado de Cloudflare](https://www.cloudflarestatus.com/history): incidencias desde el 17 de noviembre.
- Avisos de los proyectos: [nginx](https://nginx.org/en/security_advisories.html), [PHP](https://www.php.net/ChangeLog-8.php) y [Ruby](https://www.ruby-lang.org/en/news/).

Última revisión con la documentación oficial: 29 de noviembre de 2026.

## También te puede interesar

- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [Vectorize y AI Search](/blog/cloudflare-vectorize-ai-search-guia)
- [El plan Free de Cloudflare: qué incluye de verdad y dónde están los límites](/blog/cloudflare-plan-free-que-incluye)
