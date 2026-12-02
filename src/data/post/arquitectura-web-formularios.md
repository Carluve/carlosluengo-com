---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-web-formularios/portada.png'
title: 'Web con formularios y captación en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 2. La web del nivel 1 con formularios protegidos contra bots que guardan los contactos, avisan por correo y los envían al CRM. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'turnstile'
  - 'workers'
lang: 'es'
---

> **Serie Arquitecturas, parte 2 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

La web del nivel 1 con formularios protegidos contra bots que guardan los contactos, avisan por correo y los envían al CRM.

Está en el **nivel 2** de la escalera, *web con contenido y captación*.

## Qué resuelve

- Formulario de contacto, demo o lista de espera.
- Descarga de contenidos a cambio del correo.
- Inscripción a eventos.

## La arquitectura

![Diagrama de la arquitectura: Web con formularios y captación](media:blog/arquitectura-web-formularios/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. El visitante envía el formulario; Turnstile comprueba en segundo plano que es una persona.
2. El Worker valida el token de Turnstile en el servidor (paso obligatorio) y los campos.
3. Guarda el contacto en D1.
4. Envía la confirmación al visitante y el aviso al equipo con Email Service.
5. Encola el envío al CRM: si el CRM falla, Queues reintenta sin perder el contacto.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Turnstile](/blog/cloudflare-turnstile-guia) | Anti-bots. | Gratis e ilimitado, sin acertijos para el usuario. |
| [Workers](/blog/cloudflare-workers-guia) | Recibe el formulario. | La validación del token en el servidor es obligatoria según la documentación. |
| [D1](/blog/cloudflare-d1-guia) | Contactos. | Copia propia de los contactos aunque el CRM falle. |
| [Email Service](/blog/cloudflare-email-guia) | Correo. | 3.000 envíos al mes incluidos en Workers Paid. |
| [Queues](/blog/cloudflare-queues-guia) | Integración con el CRM. | Reintentos y cola de fallidos. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **5,00 $** | Workers Paid: enviar correo a cualquier destinatario lo requiere (5,00 $) |
| Crecimiento | **27,45 $** | Plan Pro (20,00 $); Workers Paid (5,00 $); Email Service: 10.000 correos (2,45 $) |
| Escala | **62,75 $** | Email Service: 100.000 correos (33,95 $); Plan Pro (20,00 $); Workers Paid (5,00 $) |

**Qué no entra:** El CRM.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [Email Service](https://developers.cloudflare.com/email-service/platform/pricing/), [Queues](https://developers.cloudflare.com/queues/platform/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Turnstile | AWS WAF CAPTCHA / Challenge | Azure WAF JavaScript challenge |
| Workers | Lambda · Lambda@Edge | Azure Functions |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |
| Email Service | Amazon SES | Azure Communication Services Email |
| Queues | SQS | Storage Queues · Service Bus |

## Alternativas

- Sin base de datos propia: el Worker envía directo al CRM (se pierde la copia si el CRM falla).
- Con contenidos que edita marketing, combínalo con EmDash o WordPress.

## Lo que hay que vigilar

- **Fiabilidad.** El contacto se guarda antes de llamar al CRM; Queues reintenta.
- **Seguridad.** Turnstile, validación en el servidor y limitación de peticiones del WAF.
- **Coste.** Prácticamente todo cabe en lo incluido en los 5 $/mes de Workers Paid.
- **Operación.** Un Worker y una tabla; nada que mantener.
- **Rendimiento.** Respuesta inmediata al usuario; lo lento va a la cola.

## Documentación oficial

- [Turnstile](https://developers.cloudflare.com/turnstile/)
- [Workers](https://developers.cloudflare.com/workers/)
- [D1](https://developers.cloudflare.com/d1/)
- [Email Service](https://developers.cloudflare.com/email-service/)
- [Queues](https://developers.cloudflare.com/queues/)
- [Protect sensitive forms from fraud and abuse](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/)
- [Formularios en Workers (tutorial)](https://developers.cloudflare.com/workers/tutorials/handle-form-submissions-with-airtable/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Turnstile: el CAPTCHA sin CAPTCHA, del widget a la verificación en el servidor](/blog/cloudflare-turnstile-guia)
- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [D1: la base de datos SQL sin servidor de Cloudflare](/blog/cloudflare-d1-guia)
