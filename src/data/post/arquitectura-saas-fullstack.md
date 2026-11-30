---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-saas-fullstack/portada.png'
title: 'SaaS full-stack sin servidores en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 5. La aplicación completa de una startup B2B (web, API, base de datos, ficheros, tareas en segundo plano y correo) en una sola plataforma, sin servidores que gestionar. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'workers'
  - 'static assets'
lang: 'es'
---

> **Serie Arquitecturas, parte 5 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

La aplicación completa de una startup B2B (web, API, base de datos, ficheros, tareas en segundo plano y correo) en una sola plataforma, sin servidores que gestionar.

Está en el **nivel 3** de la escalera, *aplicación y producto*.

## Qué resuelve

- Producto SaaS B2B en fase de MVP que necesita salir rápido.
- Panel de cliente con autenticación, facturación y subida de ficheros.
- Equipo pequeño sin persona dedicada a infraestructura.

## La arquitectura

![Diagrama de la arquitectura: SaaS full-stack sin servidores](media:blog/arquitectura-saas-fullstack/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. El usuario abre la aplicación. El tráfico entra por la red de Cloudflare, que lo cifra y lo filtra antes de que llegue al código.
2. WAF, mitigación DDoS y Turnstile en los formularios de registro y acceso frenan bots y ataques. Lo estático (HTML, JS, CSS) se sirve como Static Assets sin coste por petición.
3. Un Worker atiende la API. Lee y escribe en D1 (SQL) y guarda sesiones y configuración en KV, que es de lectura muy rápida.
4. Los ficheros de los clientes van a R2. Sin coste de salida: descargar un fichero no se factura por GB.
5. Lo que no tiene que hacerse mientras el usuario espera (informes, importaciones, webhooks) se encola en Queues.
6. Los procesos largos o con reintentos (alta de cliente, cobro, exportación) se modelan como Workflows, que guardan el estado entre pasos.
7. Los correos transaccionales (verificación, facturas, avisos) salen con Email Service.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Workers](/blog/cloudflare-workers-guia) | Ejecuta la API y renderiza la web. | Se ejecuta en toda la red de Cloudflare, cerca del usuario, y solo se paga CPU real, no el tiempo esperando a la base de datos. |
| [Static Assets](/blog/cloudflare-static-assets-guia) | Sirve el front. | Peticiones a estáticos gratis e ilimitadas: el MVP no paga por su tráfico web. |
| [D1](/blog/cloudflare-d1-guia) | Base de datos SQL. | SQLite gestionado con copias a un punto en el tiempo. Para un SaaS joven, SQL sin administrar un clúster. |
| [KV](/blog/cloudflare-kv-guia) | Sesiones, flags y configuración. | Lecturas globales y baratas para datos que cambian poco. |
| [R2](/blog/cloudflare-r2-guia) | Ficheros de clientes. | Compatible con la API de S3 y sin coste de salida. |
| [Queues](/blog/cloudflare-queues-guia) | Desacopla el trabajo lento. | Lotes, reintentos y cola de mensajes fallidos sin montar un broker. |
| [Workflows](/blog/cloudflare-workflows-guia) | Procesos de negocio de varios pasos. | Cada paso se reintenta solo y el estado sobrevive a fallos. |
| [Email Service](/blog/cloudflare-email-guia) | Correo transaccional. | Envío y recepción desde la misma plataforma. |
| [WAF](/blog/cloudflare-waf-guia) | Protección de la aplicación. | Reglas gestionadas, limitación de peticiones y DDoS incluidos desde el primer día. |
| [Turnstile](/blog/cloudflare-turnstile-guia) | Anti-bots en formularios. | Gratis e ilimitado y sin que el usuario resuelva acertijos. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **5,15 $** | Cuota mínima de Workers Paid (5,00 $); R2: 20 GB de ficheros (0,15 $) |
| Crecimiento | **61,25 $** | Plan Pro: reglas gestionadas de WAF (20,00 $); KV: una por petición (10,00 $); R2: 500 GB (7,35 $) |
| Escala | **904,45 $** | Plan Business: SLA del 100 % y más reglas (200,00 $); KV: una por petición (145,00 $); D1: 0,5 filas por petición (100,00 $) |

**Qué no entra:** El dominio y el proveedor de identidad (si no se construye el login propio).

**Variante con PlanetScale en lugar de D1.** Cuando la base pasa de 10 GB en una sola base, hay mucha escritura concurrente o el equipo quiere Postgres con su ORM de siempre: D1 se sustituye por PlanetScale Postgres detrás de Hyperdrive (sin coste). El resto de la arquitectura no cambia. Coste: MVP 10,15 $, Crecimiento 117,50 $, Escala 933,55 $.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [D1](https://developers.cloudflare.com/d1/platform/pricing/), [Email Service](https://developers.cloudflare.com/email-service/platform/pricing/), [KV](https://developers.cloudflare.com/kv/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [Queues](https://developers.cloudflare.com/queues/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [Workflows](https://developers.cloudflare.com/workflows/reference/pricing/), [PlanetScale (almacenamiento)](https://planetscale.com/docs/postgres/pricing), [PlanetScale](https://planetscale.com/pricing), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Workers | Lambda · Lambda@Edge | Azure Functions |
| Static Assets | S3 + CloudFront · Amplify Hosting | Static Web Apps |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |
| KV | DynamoDB · CloudFront KeyValueStore | Cosmos DB · App Configuration |
| R2 | S3 | Blob Storage |
| Queues | SQS | Storage Queues · Service Bus |
| Workflows | Step Functions | Durable Functions · Logic Apps |
| Email Service | Amazon SES | Azure Communication Services Email |
| WAF | AWS WAF | Azure WAF en Front Door |
| Turnstile | AWS WAF CAPTCHA / Challenge | Azure WAF JavaScript challenge |

## Alternativas

- Si ya tienes PostgreSQL o MySQL, o la base va a pasar de 10 GB, cambia D1 por PlanetScale + Hyperdrive (ver la variante de coste más abajo y la guía «D1 o PlanetScale»).
- Si parte del backend necesita un contenedor (un binario, Python con dependencias nativas), añade Containers detrás del Worker.
- Si usas un framework (Next.js, Astro, Remix, SvelteKit), se despliega en Workers con su adaptador oficial.

## Lo que hay que vigilar

- **Fiabilidad.** Sin región única: el código corre en toda la red. D1 tiene Time Travel (restauración a un punto en el tiempo) y Queues reintenta solo.
- **Seguridad.** WAF, DDoS y TLS por defecto. Secretos en Workers Secrets, nunca en el código. Turnstile en altas y accesos.
- **Coste.** Pago por uso real: CPU, no tiempo de pared. Estáticos y salida de R2 gratis. Un MVP cabe en la cuota base de 5 $/mes.
- **Operación.** Un repositorio, un `wrangler deploy`. Despliegues graduales y vuelta atrás desde el panel. Logs y trazas en Workers Observability.
- **Rendimiento.** Sin arranques en frío apreciables; el código se ejecuta cerca del usuario. Para lecturas desde lejos, D1 admite réplicas de lectura.

## Documentación oficial

- [Workers](https://developers.cloudflare.com/workers/)
- [Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [D1](https://developers.cloudflare.com/d1/)
- [KV](https://developers.cloudflare.com/kv/)
- [R2](https://developers.cloudflare.com/r2/)
- [Queues](https://developers.cloudflare.com/queues/)
- [Workflows](https://developers.cloudflare.com/workflows/)
- [Email Service](https://developers.cloudflare.com/email-service/)
- [WAF](https://developers.cloudflare.com/waf/)
- [Turnstile](https://developers.cloudflare.com/turnstile/)
- [Fullstack applications](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/fullstack-application/)
- [Serverless global APIs](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/serverless-global-apis/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [Sitios estáticos en Workers: static assets, SPA y migración desde Pages](/blog/cloudflare-static-assets-guia)
- [D1: la base de datos SQL sin servidor de Cloudflare](/blog/cloudflare-d1-guia)
