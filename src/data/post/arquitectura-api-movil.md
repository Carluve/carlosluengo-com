---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-api-movil/portada.png'
title: 'Backend de API para app móvil en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 6. La API de una app móvil en el borde, con PostgreSQL gestionado (PlanetScale, o la base que la startup ya tenga) detrás de Hyperdrive, subidas directas a almacenamiento y trabajo en segundo plano. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'workers'
  - 'hyperdrive'
lang: 'es'
---

> **Serie Arquitecturas, parte 6 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

La API de una app móvil en el borde, con PostgreSQL gestionado (PlanetScale, o la base que la startup ya tenga) detrás de Hyperdrive, subidas directas a almacenamiento y trabajo en segundo plano.

Está en el **nivel 3** de la escalera, *aplicación y producto*.

## Qué resuelve

- App de consumo con picos de tráfico (lanzamientos, campañas).
- Startup con PostgreSQL en otro proveedor que quiere bajar latencia sin migrar datos.
- Subida de fotos y documentos desde el móvil.

## La arquitectura

![Diagrama de la arquitectura: Backend de API para app móvil](media:blog/arquitectura-api-movil/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. La app llama a la API. La limitación de peticiones y el WAF frenan abusos y scraping antes de llegar al código.
2. El Worker valida el token del usuario y lee flags y versión mínima de la app desde KV.
3. Las consultas van a PostgreSQL por Hyperdrive, que mantiene un pool de conexiones junto a la base y cachea las lecturas repetidas. Con PlanetScale, la base se crea desde el panel de Cloudflare y se paga en la misma factura.
4. Para subir ficheros, la API firma una URL y el móvil sube directo a R2: el Worker no mueve bytes.
5. Las notificaciones push, los correos y el procesado de ficheros salen por Queues.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Workers](/blog/cloudflare-workers-guia) | API. | Escala sola en un pico sin aprovisionar ni pagar capacidad ociosa. |
| [Hyperdrive](/blog/cloudflare-hyperdrive-guia) | Acelera la base de datos. | Sin coste en Workers Paid. Evita abrir una conexión por petición y cachea lecturas. Ojo: la caché no se invalida al escribir; para sesiones y permisos, una segunda configuración sin caché. |
| [PlanetScale](https://developers.cloudflare.com/hyperdrive/planetscale/) | PostgreSQL gestionado. | Se crea desde Cloudflare y se factura allí al mismo precio que en PlanetScale. Alta disponibilidad en 3 zonas, ORMs y herramientas de Postgres de siempre. Entra en los créditos de startups con tope propio. |
| [KV](/blog/cloudflare-kv-guia) | Configuración remota. | Cambiar flags sin publicar versión de la app. |
| [R2](/blog/cloudflare-r2-guia) | Ficheros del usuario. | URL firmadas compatibles con S3 y sin coste de salida al servirlos. |
| [Queues](/blog/cloudflare-queues-guia) | Trabajo asíncrono. | Absorbe picos y reintenta envíos fallidos. |
| [WAF](/blog/cloudflare-waf-guia) | Protección de la API. | Reglas de limitación por usuario o IP y reglas gestionadas. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **10,60 $** | Cuota mínima (5,00 $); PlanetScale PS-5, un nodo (Fráncfort) (5,00 $); R2: 50 GB de fotos (0,60 $) |
| Crecimiento | **206,13 $** | PlanetScale PS-20, alta disponibilidad (Fráncfort) (60,00 $); Workers: 100 M de peticiones (27,00 $); KV: media lectura por petición (20,00 $) |
| Escala | **1.663,18 $** | Workers: 1.000 M de peticiones (297,00 $); KV: media lectura por petición (245,00 $); R2: 50 M de subidas (220,50 $) |

**Qué no entra:** Las notificaciones push (APNs, FCM). La salida de PlanetScale por encima de 100 GB/mes (0,06 $/GB) y las copias por encima del doble del disco.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [KV](https://developers.cloudflare.com/kv/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [Queues](https://developers.cloudflare.com/queues/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [PlanetScale (almacenamiento)](https://planetscale.com/docs/postgres/pricing), [PlanetScale](https://planetscale.com/pricing), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Workers | Lambda · Lambda@Edge | Azure Functions |
| Hyperdrive | RDS Proxy | PgBouncer integrado en Azure Database for PostgreSQL |
| PlanetScale | Aurora PostgreSQL · RDS for PostgreSQL | Azure Database for PostgreSQL |
| KV | DynamoDB · CloudFront KeyValueStore | Cosmos DB · App Configuration |
| R2 | S3 | Blob Storage |
| Queues | SQS | Storage Queues · Service Bus |
| WAF | AWS WAF | Azure WAF en Front Door |

## Alternativas

- Si no hay base de datos previa, D1 en lugar de Hyperdrive + PostgreSQL.
- Para validar el esquema de la API y descubrir endpoints ocultos, API Shield (según plan).
- Para chat o presencia en la app, añade Durable Objects (ver «Colaboración en tiempo real»).

## Lo que hay que vigilar

- **Fiabilidad.** La API no depende de una región; si la base de datos tiene un mal momento, las lecturas cacheadas de Hyperdrive siguen respondiendo.
- **Seguridad.** Limitación de peticiones, WAF y URL firmadas con caducidad corta para R2.
- **Coste.** Hyperdrive sin coste; solo se paga la base de datos actual. Salida de R2 gratis para fotos y vídeos.
- **Operación.** Si ya hay base de datos, no hay migración. Si no, PlanetScale se crea desde el panel de Cloudflare y Hyperdrive queda configurado solo.
- **Rendimiento.** Con varias consultas por petición, fija la ubicación del Worker en la región de la base (placement): según Cloudflare, de 20-30 ms a 1-3 ms por consulta.

## Documentación oficial

- [Workers](https://developers.cloudflare.com/workers/)
- [Hyperdrive](https://developers.cloudflare.com/hyperdrive/)
- [PlanetScale](https://developers.cloudflare.com/hyperdrive/planetscale/)
- [KV](https://developers.cloudflare.com/kv/)
- [R2](https://developers.cloudflare.com/r2/)
- [Queues](https://developers.cloudflare.com/queues/)
- [WAF](https://developers.cloudflare.com/waf/)
- [Serverless global APIs](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/serverless-global-apis/)
- [Hyperdrive: ubicación del Worker junto a la base (FAQ)](https://developers.cloudflare.com/hyperdrive/reference/faq/)
- [Storing user-generated content](https://developers.cloudflare.com/reference-architecture/diagrams/storage/storing-user-generated-content/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [Hyperdrive: tu base de datos de siempre, más rápida](/blog/cloudflare-hyperdrive-guia)
- [Workers KV: almacenamiento clave-valor en el borde](/blog/cloudflare-kv-guia)
