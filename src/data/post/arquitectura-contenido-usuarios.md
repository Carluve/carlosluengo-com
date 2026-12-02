---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-contenido-usuarios/portada.png'
title: 'Plataforma de fotos y vídeo de usuarios en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 9. Los usuarios suben fotos y vídeos; la plataforma los guarda, los modera, genera variantes y los sirve a cualquier dispositivo sin pagar salida. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'r2'
  - 'images'
lang: 'es'
---

> **Serie Arquitecturas, parte 9 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Los usuarios suben fotos y vídeos; la plataforma los guarda, los modera, genera variantes y los sirve a cualquier dispositivo sin pagar salida.

Está en el **nivel 4** de la escalera, *producto avanzado*.

## Qué resuelve

- Marketplace con fotos de producto.
- Red social o comunidad con vídeo.
- Formación online con cursos en vídeo.

## La arquitectura

![Diagrama de la arquitectura: Plataforma de fotos y vídeo de usuarios](media:blog/arquitectura-contenido-usuarios/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. La app pide permiso de subida; el Worker devuelve una URL firmada.
2. La foto sube directa a R2 sin pasar por el código.
3. R2 emite un evento a Queues por cada objeto nuevo.
4. Un consumidor modera y etiqueta con Workers AI y guarda el resultado en D1.
5. Los vídeos se suben a Stream, que codifica y sirve en calidad adaptativa.
6. Las imágenes se sirven con Images: tamaño y formato (AVIF, WebP) según el dispositivo, cacheadas en el borde.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [R2](/blog/cloudflare-r2-guia) | Originales. | Sin coste de salida: servir fotos no se factura por GB. |
| [Images](/blog/cloudflare-images-guia) | Variantes. | Transforma bajo demanda y cachea; solo se guarda el original. |
| [Stream](/blog/cloudflare-stream-realtime-guia) | Vídeo. | Codificación incluida: se paga por minuto guardado y minuto visto. |
| [Queues](/blog/cloudflare-queues-guia) | Eventos de subida. | Procesado asíncrono con reintentos. |
| [Workers AI](/blog/cloudflare-workers-ai-guia) | Moderación. | Clasificación y etiquetado sin GPU propia. |
| [D1](/blog/cloudflare-d1-guia) | Catálogo. | Metadatos, estado de moderación y propietario. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **40,60 $** | Stream: 20.000 minutos vistos (20,00 $); Images: 1 M de imágenes servidas (10,00 $); Cuota mínima (5,00 $) |
| Crecimiento | **784,55 $** | Stream: 500.000 minutos vistos (500,00 $); Images: 10 M de imágenes servidas (100,00 $); Stream: 20.000 minutos (100,00 $) |
| Escala | **7.881,85 $** | Stream: 5 M de minutos vistos (5.000,00 $); Images: 100 M de imágenes servidas (1.000,00 $); Stream: 200.000 minutos (1.000,00 $) |

**Qué no entra:** El consumo de neuronas de moderación es un supuesto: depende del modelo elegido.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [Images](https://developers.cloudflare.com/images/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [Queues](https://developers.cloudflare.com/queues/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Stream](https://developers.cloudflare.com/stream/pricing/), [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| R2 | S3 | Blob Storage |
| Images | Dynamic Image Transformation for CloudFront | Sin servicio nativo |
| Stream | Amazon IVS + MediaConvert | Media Services retirado (30-06-2024): solo socios |
| Queues | SQS | Storage Queues · Service Bus |
| Workers AI | Amazon Bedrock | Microsoft Foundry Models |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |

## Alternativas

- Si se quiere guardar también en Images (no solo transformar), se paga por imagen guardada.
- Para vídeo en directo, Stream Live con entrada RTMP o WebRTC.
- Para moderación con un modelo propio, AI Gateway hacia el proveedor elegido.

## Lo que hay que vigilar

- **Fiabilidad.** La subida directa evita que un pico de subidas tumbe la API.
- **Seguridad.** URL firmadas con caducidad; moderación antes de publicar; Images con URL firmadas para contenido privado.
- **Coste.** Sin salida por GB en R2, Images ni Stream: el coste no se dispara cuando un contenido se hace viral.
- **Operación.** Sin canal de transcodificación ni CDN aparte que mantener.
- **Rendimiento.** Formatos modernos y tamaño exacto por dispositivo; vídeo adaptativo.

## Documentación oficial

- [R2](https://developers.cloudflare.com/r2/)
- [Images](https://developers.cloudflare.com/images/)
- [Stream](https://developers.cloudflare.com/stream/)
- [Queues](https://developers.cloudflare.com/queues/)
- [Workers AI](https://developers.cloudflare.com/workers-ai/)
- [D1](https://developers.cloudflare.com/d1/)
- [Storing user-generated content](https://developers.cloudflare.com/reference-architecture/diagrams/storage/storing-user-generated-content/)
- [Optimizing image delivery with R2](https://developers.cloudflare.com/reference-architecture/diagrams/content-delivery/optimizing-image-delivery-with-cloudflare-image-resizing-and-r2/)
- [Serverless image content management](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/serverless-image-content-management/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [R2: almacenamiento de objetos sin costes de salida](/blog/cloudflare-r2-guia)
- [Cloudflare Images: transformar y optimizar imágenes en el borde](/blog/cloudflare-images-guia)
- [Stream y Realtime: vídeo y comunicación en tiempo real](/blog/cloudflare-stream-realtime-guia)
