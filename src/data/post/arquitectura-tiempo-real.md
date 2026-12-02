---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-tiempo-real/portada.png'
title: 'Colaboración en tiempo real en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 8. Documentos, pizarras o chats que varias personas editan a la vez, con una fuente de verdad por documento y audio o vídeo integrados. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'durable objects'
  - 'workers'
lang: 'es'
---

> **Serie Arquitecturas, parte 8 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Documentos, pizarras o chats que varias personas editan a la vez, con una fuente de verdad por documento y audio o vídeo integrados.

Está en el **nivel 4** de la escalera, *producto avanzado*.

## Qué resuelve

- Editor colaborativo, pizarra o hoja de cálculo multiusuario.
- Chat y presencia dentro de un producto.
- Llamadas de audio y vídeo dentro de la aplicación.

## La arquitectura

![Diagrama de la arquitectura: Colaboración en tiempo real](media:blog/arquitectura-tiempo-real/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Cada participante abre el documento y conecta por WebSocket.
2. El Worker autentica y envía a todos al mismo Durable Object, identificado por el ID del documento.
3. El objeto ordena los cambios, los guarda en su SQLite y los reenvía al resto. Mientras nadie escribe, hiberna y no consume duración.
4. Las instantáneas periódicas y los adjuntos van a R2.
5. Si hay llamada, el audio y el vídeo van por Realtime (SFU), que reparte las pistas entre participantes.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Durable Objects](/blog/cloudflare-durable-objects-guia) | Coordinación por documento. | Un único hilo por documento resuelve el orden de los cambios sin bloqueos distribuidos. |
| [Workers](/blog/cloudflare-workers-guia) | Entrada. | Autentica y dirige al objeto correcto. |
| [R2](/blog/cloudflare-r2-guia) | Instantáneas y ficheros. | Barato para versiones históricas y sin coste de salida. |
| [Realtime](/blog/cloudflare-stream-realtime-guia) | Audio y vídeo. | SFU gestionada: 1.000 GB de salida incluidos al mes y 0,05 $/GB después. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **25,38 $** | Durable Objects: 2 M de GB-s activos (20,00 $); Cuota mínima (5,00 $); Durable Objects: 50 M de mensajes WebSocket (20 a 1) (0,22 $) |
| Crecimiento | **463,95 $** | Durable Objects: 20 M de GB-s activos (245,00 $); Realtime: 5 TB de audio y vídeo (200,00 $); Cuota mínima (5,00 $) |
| Escala | **5.578,20 $** | Durable Objects: 200 M de GB-s activos (2.495,00 $); Realtime: 50 TB de audio y vídeo (2.450,00 $); Durable Objects: 500 M de filas (450,00 $) |

**Qué no entra:** La duración se factura sobre 128 MB por objeto activo, use la memoria que use.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Realtime](https://developers.cloudflare.com/realtime/sfu/platform/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Durable Objects | Sin equivalente directo: DynamoDB + Lambda + API Gateway WebSockets | Durable Entities · Web PubSub |
| Workers | Lambda · Lambda@Edge | Azure Functions |
| R2 | S3 | Blob Storage |
| Realtime | Chime SDK · IVS Real-Time | Azure Communication Services |

## Alternativas

- Para salas de vídeo con interfaz ya hecha, RealtimeKit (por minuto de participante).
- Para documentos muy grandes, partir el estado en varios objetos con el patrón plano de control/plano de datos.
- Para CRDT (Yjs, Automerge), el Durable Object hace de servidor de sincronización.

## Lo que hay que vigilar

- **Fiabilidad.** Estado durable en cada escritura; si el objeto se reinicia, se recupera desde su SQLite.
- **Seguridad.** Autorización en el Worker antes de abrir el WebSocket; cifrado en tránsito.
- **Coste.** Hibernación de WebSockets: un documento abierto pero inactivo no suma duración. Los mensajes entrantes cuentan 20 a 1.
- **Operación.** Sin servidores de WebSocket ni Redis que escalar.
- **Rendimiento.** El objeto vive cerca de quien lo abre primero; latencia baja para el grupo.

## Documentación oficial

- [Durable Objects](https://developers.cloudflare.com/durable-objects/)
- [Workers](https://developers.cloudflare.com/workers/)
- [R2](https://developers.cloudflare.com/r2/)
- [Realtime](https://developers.cloudflare.com/realtime/)
- [Durable Objects control/data plane](https://developers.cloudflare.com/reference-architecture/diagrams/storage/durable-object-control-data-plane-pattern/)
- [Fullstack applications](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/fullstack-application/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Durable Objects: estado y coordinación en el borde](/blog/cloudflare-durable-objects-guia)
- [Workers: de hola mundo a producción](/blog/cloudflare-workers-guia)
- [R2: almacenamiento de objetos sin costes de salida](/blog/cloudflare-r2-guia)
