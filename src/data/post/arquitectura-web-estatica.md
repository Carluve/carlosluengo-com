---
publishDate: 2026-11-30T17:00:00Z
draft: false
image: 'media:blog/arquitectura-web-estatica/portada.png'
title: 'Web estática o landing en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 1. Dominio, web de marketing o documentación, analítica y correo con el dominio propio. Sin servidor y, en la mayoría de los casos, sin coste. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'static assets'
  - 'astro'
lang: 'es'
---

> **Serie Arquitecturas, parte 1 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Dominio, web de marketing o documentación, analítica y correo con el dominio propio. Sin servidor y, en la mayoría de los casos, sin coste.

Está en el **nivel 1** de la escalera, *presencia web*.

## Qué resuelve

- Landing de lanzamiento o lista de espera.
- Web corporativa, blog o documentación técnica.
- Primera presencia antes de tener producto.

## La arquitectura

![Diagrama de la arquitectura: Web estática o landing](media:blog/arquitectura-web-estatica/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. El dominio se compra en Registrar a precio de coste y su DNS queda en Cloudflare. El visitante llega por la red de Cloudflare con TLS y protección DDoS.
2. La web (Astro, Next.js estático o HTML) se sirve como Static Assets: peticiones gratis e ilimitadas, cacheadas en toda la red.
3. Cada `git push` dispara Workers Builds, que compila y despliega; cada rama puede tener su versión de vista previa.
4. Web Analytics mide visitas sin cookies, así que no hace falta banner de consentimiento para esa analítica.
5. Email Routing reenvía hola@tudominio.com al buzón que ya se usa, gratis.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Static Assets](/blog/cloudflare-static-assets-guia) | Aloja la web. | Peticiones a estáticos gratis e ilimitadas; hasta 20.000 ficheros en el plan gratuito y 100.000 en Workers Paid. |
| [Astro](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) | Framework recomendado para webs de contenido. | Cloudflare compró Astro en enero de 2026; sigue siendo código abierto y funciona también fuera de Cloudflare. |
| [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) | Despliegue continuo. | 3.000 minutos de compilación al mes gratis. |
| [Registrar](/blog/cloudflare-registrar-guia) | Dominio. | Cloudflare cobra lo que cobra el registro, sin margen. |
| [Web Analytics](/blog/cloudflare-zaraz-web-analytics-guia) | Analítica. | Gratis y sin cookies. |
| [Email Routing](/blog/cloudflare-email-guia) | Correo con el dominio. | Reenvío gratuito al buzón actual. |
| [CDN](/blog/cloudflare-cdn-cache-guia) | Entrega y caché. | Incluido en todos los planes, con DDoS y TLS. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **0,00 $** | todo cabe en lo gratuito |
| Crecimiento | **0,00 $** | todo cabe en lo gratuito |
| Escala | **20,00 $** | Plan Pro: reglas gestionadas de WAF y más controles de caché (20,00 $) |

**Qué no entra:** El dominio (precio del registro según la extensión). Con renderizado en servidor (SSR), las peticiones que ejecutan código se cobran como Workers.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Static Assets | S3 + CloudFront · Amplify Hosting | Static Web Apps |
| Workers Builds | Amplify Hosting · CodeBuild | Static Web Apps (con GitHub Actions) |
| Registrar | Route 53 Domains | App Service Domains |
| Web Analytics | CloudWatch RUM | Application Insights |
| Email Routing | SES (recepción) + Lambda | Sin servicio nativo de reenvío |
| CDN | CloudFront | Front Door |

## Alternativas

- Si ya existe la web en Pages, sigue funcionando; para proyectos nuevos Cloudflare recomienda Workers.
- Si el equipo de marketing quiere editar sin tocar código, sube al nivel 2: CMS nativo (EmDash) o WordPress.
- Para una lista de espera, añade un formulario con Turnstile (ver «Web con formularios y captación»).

## Lo que hay que vigilar

- **Fiabilidad.** Sin servidor de origen que se caiga: los ficheros viven en la red de Cloudflare.
- **Seguridad.** TLS automático, DDoS siempre activo y nada ejecutable expuesto.
- **Coste.** 0 $ en el plan gratuito para una web estática. El dominio se paga a precio del registro.
- **Operación.** Despliegue con cada `git push` y vuelta atrás a una versión anterior desde el panel.
- **Rendimiento.** Contenido cacheado en toda la red de Cloudflare, cerca de cada visitante.

## Documentación oficial

- [Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Astro](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/)
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)
- [Registrar](https://developers.cloudflare.com/registrar/)
- [Web Analytics](https://developers.cloudflare.com/web-analytics/)
- [Email Routing](https://developers.cloudflare.com/email-routing/)
- [CDN](https://developers.cloudflare.com/cache/)
- [Cloudflare compra Astro (nota de prensa, 16-01-2026)](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/)
- [Límites de Workers y Static Assets](https://developers.cloudflare.com/workers/platform/limits/)
- [Static Assets: facturación](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
- [Distributed web performance architecture](https://developers.cloudflare.com/reference-architecture/diagrams/content-delivery/distributed-web-performance-architecture/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Sitios estáticos en Workers: static assets, SPA y migración desde Pages](/blog/cloudflare-static-assets-guia)
- [Cloudflare Registrar: dominios a precio de coste](/blog/cloudflare-registrar-guia)
- [Zaraz y Web Analytics en Cloudflare: analítica sin cookies y etiquetas de terceros en el borde](/blog/cloudflare-zaraz-web-analytics-guia)
