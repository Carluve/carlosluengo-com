---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-cms-emdash/portada.png'
title: 'CMS nativo en Cloudflare (EmDash) en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 3. Un gestor de contenidos al estilo WordPress que corre entero en Cloudflare: contenido en D1, medios en R2 y plugins aislados para que uno vulnerable no comprometa el sitio. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'emdash'
  - 'workers'
lang: 'es'
---

> **Serie Arquitecturas, parte 3 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Un gestor de contenidos al estilo WordPress que corre entero en Cloudflare: contenido en D1, medios en R2 y plugins aislados para que uno vulnerable no comprometa el sitio.

Está en el **nivel 2** de la escalera, *web con contenido y captación*.

## Qué resuelve

- Web corporativa o blog que edita marketing.
- Migración desde WordPress sin servidor que parchear.
- Sitio de contenidos con plugins de terceros.

## La arquitectura

![Diagrama de la arquitectura: CMS nativo en Cloudflare (EmDash)](media:blog/arquitectura-cms-emdash/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Los editores entran al panel. Access puede ponerse delante para exigir el login de la empresa.
2. Los visitantes reciben las páginas desde la caché y con WAF.
3. EmDash guarda contenido, usuarios y ajustes en D1; las sesiones, en KV; la publicación programada, con Cron Triggers.
4. Los medios van a R2 y Images genera los tamaños para cada dispositivo.
5. Cada plugin se ejecuta en su propio aislamiento (Dynamic Workers) con permisos declarados: un plugin no puede leer lo que no le toca.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [EmDash](https://developers.cloudflare.com/workers/framework-guides/web-apps/emdash/) | CMS. | Código abierto (MIT), estable desde la 1.0 (28-09-2026), construido sobre Astro, con importador desde WordPress. |
| [Workers](/blog/cloudflare-workers-guia) | Ejecuta EmDash. | Sin servidor ni PHP que actualizar. |
| [D1](/blog/cloudflare-d1-guia) | Contenido. | Base SQL gestionada incluida en Workers Paid. |
| [R2](/blog/cloudflare-r2-guia) | Medios. | Sin coste de salida. |
| [Images](/blog/cloudflare-images-guia) | Imágenes. | 5.000 transformaciones únicas al mes incluidas. |
| [Access](/blog/cloudflare-access-guia) | Panel de administración. | Gratis hasta 50 usuarios. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **5,00 $** | Workers Paid (plugins aislados) (5,00 $) |
| Crecimiento | **33,50 $** | Plan Pro (20,00 $); Images: 20.000 transformaciones (7,50 $); Workers Paid (5,00 $) |
| Escala | **296,25 $** | Plan Business (200,00 $); Images: 100.000 transformaciones (47,50 $); Workers: 100 M de peticiones (27,00 $) |

**Qué no entra:** Con caché de página, buena parte de las visitas no ejecuta el Worker; el cálculo no lo descuenta.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [D1](https://developers.cloudflare.com/d1/platform/pricing/), [Images](https://developers.cloudflare.com/images/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| EmDash | WordPress en Lightsail o EC2 | WordPress en App Service |
| Workers | Lambda · Lambda@Edge | Azure Functions |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |
| R2 | S3 | Blob Storage |
| Images | Dynamic Image Transformation for CloudFront | Sin servicio nativo |
| Access | AWS Verified Access | Entra Private Access |

## Alternativas

- Payload CMS también tiene plantilla oficial sobre Workers con D1 y R2.
- Si el WordPress actual tiene que seguir, nivel «WordPress con Cloudflare delante».
- Los plugins aislados necesitan Workers Paid (Dynamic Workers); sin plugins, el resto funciona también en el plan gratuito con sus límites.

## Lo que hay que vigilar

- **Fiabilidad.** Sin servidor único; copias programadas con Cron Triggers.
- **Seguridad.** Plugins aislados con permisos explícitos: la principal vía de ataque de WordPress queda contenida. Access delante del panel.
- **Coste.** Cabe en los 5 $/mes de Workers Paid hasta bastante tráfico; no hay hosting aparte.
- **Operación.** Sin parches de PHP ni de servidor; se actualiza como cualquier proyecto de npm.
- **Rendimiento.** Páginas en caché y servidas desde la red de Cloudflare.

## Documentación oficial

- [EmDash](https://developers.cloudflare.com/workers/framework-guides/web-apps/emdash/)
- [Workers](https://developers.cloudflare.com/workers/)
- [D1](https://developers.cloudflare.com/d1/)
- [R2](https://developers.cloudflare.com/r2/)
- [Images](https://developers.cloudflare.com/images/)
- [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/)
- [Anuncio de EmDash 1.0 (28-09-2026)](https://blog.cloudflare.com/emdash-cms-plugin-registry/)
- [Payload CMS en Workers](https://blog.cloudflare.com/payload-cms-workers/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [D1: la base de datos SQL sin servidor de Cloudflare](/blog/cloudflare-d1-guia)
- [R2: almacenamiento de objetos sin costes de salida](/blog/cloudflare-r2-guia)
