---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-saas-multiinquilino/portada.png'
title: 'SaaS multiinquilino con dominios de cliente en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 7. Cada cliente entra por su propio dominio (app.cliente.com) con certificado automático, y sus datos viven aislados en su propia base de datos. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'cloudflare for saas'
  - 'workers'
lang: 'es'
---

> **Serie Arquitecturas, parte 7 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Cada cliente entra por su propio dominio (app.cliente.com) con certificado automático, y sus datos viven aislados en su propia base de datos.

Está en el **nivel 4** de la escalera, *producto avanzado*.

## Qué resuelve

- SaaS que ofrece marca blanca o portales por cliente.
- Plataformas de tiendas, webs o reservas con dominio propio del cliente.
- Requisitos de aislamiento de datos por cliente (sanidad, legal, finanzas).

## La arquitectura

![Diagrama de la arquitectura: SaaS multiinquilino con dominios de cliente](media:blog/arquitectura-saas-multiinquilino/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. El cliente final abre app.cliente.com. El cliente de la startup solo ha creado un CNAME hacia su dominio.
2. Cloudflare for SaaS emite y renueva el certificado de ese dominio y aplica WAF y DDoS como si fuera propio.
3. El Worker enrutador mira en KV a qué inquilino pertenece el dominio.
4. Cada inquilino tiene su base de datos D1: el aislamiento es físico, no un `WHERE tenant_id`. Sus ficheros van a R2 con un prefijo propio.
5. Si los clientes pueden personalizar con su propio código, Workers for Platforms lo ejecuta aislado, con límites de CPU y de salida por cliente.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Cloudflare for SaaS](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/) | Dominios y certificados de los clientes. | 100 dominios incluidos y 0,10 $ por cada uno más. Sin gestionar Let's Encrypt ni balanceadores. |
| [Workers](/blog/cloudflare-workers-guia) | Enrutado por inquilino. | Una sola aplicación sirve a todos los clientes. |
| [KV](/blog/cloudflare-kv-guia) | Directorio de inquilinos. | Resolución del dominio en cada petición, con lecturas baratas. |
| [D1](/blog/cloudflare-d1-guia) | Base por inquilino. | Hasta 100.000 bases incluidas en Workers Paid: una por cliente sin coste fijo por base. |
| [R2](/blog/cloudflare-r2-guia) | Ficheros por inquilino. | Prefijos o buckets por cliente, sin coste de salida. |
| [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/) | Código de clientes. | Ejecuta código no confiable con aislamiento y límites a medida. |
| [WAF](/blog/cloudflare-waf-guia) | Protección. | Reglas propias que se aplican también a los dominios de los clientes. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **25,60 $** | Plan Pro (20,00 $); Cuota mínima (5,00 $); R2: 50 GB (0,60 $) |
| Crecimiento | **116,10 $** | D1: 200 inquilinos (26,25 $); KV: una por petición (20,00 $); Plan Pro (20,00 $) |
| Escala | **1.641,40 $** | D1: 2.000 inquilinos (296,25 $); KV: una por petición (245,00 $); D1: 0,5 filas por petición (200,00 $) |

**Qué no entra:** Más de 50.000 dominios de cliente requiere contrato Enterprise.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [Cloudflare for SaaS/Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/plans/), [Cloudflare for SaaS/Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/pricing/), [D1](https://developers.cloudflare.com/d1/platform/pricing/), [KV](https://developers.cloudflare.com/kv/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Cloudflare for SaaS | CloudFront con dominios de cliente | Front Door con dominios personalizados |
| Workers | Lambda · Lambda@Edge | Azure Functions |
| KV | DynamoDB · CloudFront KeyValueStore | Cosmos DB · App Configuration |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |
| R2 | S3 | Blob Storage |
| Workers for Platforms | Sin equivalente directo | Sin equivalente directo |
| WAF | AWS WAF | Azure WAF en Front Door |

## Alternativas

- Para los datos centrales (clientes, facturación, ajustes de cuenta), PlanetScale + Hyperdrive como base regional, y D1 por inquilino para los datos de cada cliente: es el reparto que propone la documentación de Cloudflare.
- Para un aislamiento más débil y más barato de operar, una sola D1 con columna de inquilino.
- Si los clientes no necesitan dominio propio, subdominios comodín (*.tusaas.com) sin Cloudflare for SaaS.
- Para estado en tiempo real por inquilino (presencia, colaboración), un Durable Object por inquilino.

## Lo que hay que vigilar

- **Fiabilidad.** Un fallo de datos queda dentro de un inquilino. Las migraciones de esquema se pueden aplicar inquilino a inquilino.
- **Seguridad.** Aislamiento físico de datos; certificados gestionados; código de cliente en sandbox con salida controlada.
- **Coste.** Sin coste fijo por inquilino: una base vacía no cuesta. Solo los dominios por encima de 100 suman 0,10 $ al mes.
- **Operación.** Alta de cliente automatizable por API: crear D1, registrar dominio y escribir en KV.
- **Rendimiento.** TLS y caché en el borde también para los dominios de los clientes.

## Documentación oficial

- [Cloudflare for SaaS](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/)
- [Workers](https://developers.cloudflare.com/workers/)
- [KV](https://developers.cloudflare.com/kv/)
- [D1](https://developers.cloudflare.com/d1/)
- [R2](https://developers.cloudflare.com/r2/)
- [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/)
- [WAF](https://developers.cloudflare.com/waf/)
- [Programmable Platforms](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/programmable-platforms/)
- [Leveraging Cloudflare for your SaaS applications](https://developers.cloudflare.com/reference-architecture/design-guides/leveraging-cloudflare-for-your-saas-applications/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [Workers KV: almacenamiento clave-valor en el borde](/blog/cloudflare-kv-guia)
- [D1: la base de datos SQL sin servidor de Cloudflare](/blog/cloudflare-d1-guia)
