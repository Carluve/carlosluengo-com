---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-wordpress/portada.png'
title: 'WordPress con Cloudflare delante en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 4. El WordPress que ya existe, en su hosting de siempre, con el HTML en caché en el borde, WAF con reglas para WordPress y el login protegido. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'apo'
  - 'waf'
lang: 'es'
---

> **Serie Arquitecturas, parte 4 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

El WordPress que ya existe, en su hosting de siempre, con el HTML en caché en el borde, WAF con reglas para WordPress y el login protegido.

Está en el **nivel 2** de la escalera, *web con contenido y captación*.

## Qué resuelve

- Web en WordPress que va lenta o recibe ataques.
- Migración progresiva sin tocar el hosting.
- WooCommerce o membresías que no se pueden mover todavía.

## La arquitectura

![Diagrama de la arquitectura: WordPress con Cloudflare delante](media:blog/arquitectura-wordpress/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Los visitantes entran por Cloudflare (DNS en Cloudflare, configuración completa). El WAF filtra los ataques habituales contra WordPress.
2. APO sirve el HTML desde la caché del borde, no solo imágenes y CSS: el hosting apenas recibe visitas.
3. Solo lo que no está en caché (y lo que se publica) llega al hosting; el plugin oficial de Cloudflare purga la caché al publicar.
4. El login y los comentarios llevan Turnstile para frenar el robo de credenciales y el spam.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [APO](https://developers.cloudflare.com/automatic-platform-optimization/) | Caché del HTML de WordPress. | 5 $/mes en el plan gratuito; incluido en Pro y Business. Necesita el plugin oficial de Cloudflare. |
| [WAF](/blog/cloudflare-waf-guia) | Reglas contra exploits de WordPress. | La regla gratuita cubre los exploits más comunes; Pro añade la regla gestionada completa y OWASP. |
| [Turnstile](/blog/cloudflare-turnstile-guia) | Login y comentarios. | Gratis; el plugin de WordPress más usado es de la comunidad, no de Cloudflare. |
| [CDN](/blog/cloudflare-cdn-cache-guia) | Estáticos. | Incluido en todos los planes. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **5,00 $** | APO sobre el plan gratuito (5,00 $) |
| Crecimiento | **20,00 $** | Plan Pro: incluye APO y la regla gestionada completa (20,00 $) |
| Escala | **200,00 $** | Plan Business: incluye APO, SLA del 100 % (200,00 $) |

**Qué no entra:** El hosting de WordPress.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [APO](https://developers.cloudflare.com/support/third-party-software/content-management-system-cms/wordpresscom-and-cloudflare/), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| APO | CloudFront delante de WordPress | Front Door delante de WordPress |
| WAF | AWS WAF | Azure WAF en Front Door |
| Turnstile | AWS WAF CAPTCHA / Challenge | Azure WAF JavaScript challenge |
| CDN | CloudFront | Front Door |

## Alternativas

- Para salir de WordPress sin perder la forma de trabajar: EmDash importa el contenido desde WordPress.
- Para medios pesados, descarga las imágenes a R2 con un plugin compatible con S3.
- Para proteger wp-admin con el login de la empresa, Access delante de /wp-admin.

## Lo que hay que vigilar

- **Fiabilidad.** Con el HTML en caché, la web sigue sirviéndose aunque el hosting vaya lento.
- **Seguridad.** WAF con reglas para WordPress, Turnstile en el login y origen oculto detrás de Cloudflare.
- **Coste.** 5 $/mes en el plan gratuito o 20 $/mes con Pro (incluye APO y la regla gestionada completa). El hosting puede bajar de tamaño.
- **Operación.** Se activa desde el plugin oficial; no cambia cómo se publica.
- **Rendimiento.** Tiempo hasta el primer byte rápido y constante en todo el mundo.

## Documentación oficial

- [APO](https://developers.cloudflare.com/automatic-platform-optimization/)
- [WAF](https://developers.cloudflare.com/waf/)
- [Turnstile](https://developers.cloudflare.com/turnstile/)
- [CDN](https://developers.cloudflare.com/cache/)
- [Seguridad para WordPress y otros CMS](https://developers.cloudflare.com/support/third-party-software/content-management-system-cms/improving-web-security-for-content-management-systems-like-wordpress/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [WAF de Cloudflare: reglas gestionadas y reglas personalizadas](/blog/cloudflare-waf-guia)
- [Turnstile: el CAPTCHA sin CAPTCHA, del widget a la verificación en el servidor](/blog/cloudflare-turnstile-guia)
- [CDN y caché en Cloudflare: Cache Rules, Tiered Cache y purgas](/blog/cloudflare-cdn-cache-guia)
