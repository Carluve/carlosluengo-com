---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-rag/portada.png'
title: 'Asistente sobre tus documentos (RAG) en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 10. Un asistente que responde con la documentación de la empresa o del cliente, citando la fuente, con el modelo, los vectores y la búsqueda en la misma red. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'ai search'
  - 'workers ai'
lang: 'es'
---

> **Serie Arquitecturas, parte 10 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Un asistente que responde con la documentación de la empresa o del cliente, citando la fuente, con el modelo, los vectores y la búsqueda en la misma red.

Está en el **nivel 5** de la escalera, *inteligencia artificial*.

## Qué resuelve

- Soporte al cliente que responde con la base de conocimiento.
- Buscador interno sobre contratos, manuales o tickets.
- Copiloto dentro del producto SaaS.

## La arquitectura

![Diagrama de la arquitectura: Asistente sobre tus documentos (RAG)](media:blog/arquitectura-rag/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Los documentos se suben a R2. AI Search los trocea, genera los embeddings y mantiene el índice vectorial al día cuando cambian.
2. El usuario pregunta. El Worker comprueba su sesión y sus permisos en D1.
3. AI Search devuelve los fragmentos más relevantes (búsqueda semántica o híbrida), filtrados por lo que ese usuario puede ver.
4. La pregunta y los fragmentos pasan por AI Gateway: caché de respuestas repetidas, límite de gasto por usuario y registro de cada llamada.
5. Workers AI genera la respuesta con las citas. Si hace falta, AI Gateway puede enviar la llamada a otro proveedor como respaldo.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [AI Search](/blog/cloudflare-vectorize-ai-search-guia) | RAG gestionado: troceo, embeddings, índice y búsqueda. | Evita montar la tubería de ingesta. Se cobra por tokens indexados y por consulta desde el 1-12-2026. |
| [Workers AI](/blog/cloudflare-workers-ai-guia) | Modelo de lenguaje. | Modelos abiertos sin GPU propia, pagando por token. En el coste se usa Llama 3.3 70B. |
| [AI Gateway](/blog/cloudflare-ai-gateway-guia) | Control de las llamadas al modelo. | Gratis en sus funciones básicas: caché, límites, registro y respaldo entre proveedores. |
| [R2](/blog/cloudflare-r2-guia) | Documentos fuente. | Sin coste de salida al reindexar o servir el documento citado. |
| [D1](/blog/cloudflare-d1-guia) | Historial y permisos. | Guarda conversaciones y la matriz de permisos por documento. |
| [Workers](/blog/cloudflare-workers-guia) | API del asistente. | Orquesta la búsqueda y la llamada al modelo con streaming. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **24,37 $** | Workers AI: 300 tokens de respuesta (6,76 $); AI Search: 10.000 búsquedas (6,75 $); Workers AI: 2.000 tokens de entrada por pregunta (5,86 $) |
| Crecimiento | **418,48 $** | AI Search: 200.000 búsquedas (149,25 $); Workers AI: 300 tokens por respuesta (135,18 $); Workers AI: 2.000 tokens por pregunta (117,20 $) |
| Escala | **4.261,65 $** | AI Search: 2 M de búsquedas (1.499,25 $); Workers AI: 300 tokens por respuesta (1.351,80 $); Workers AI: 2.000 tokens por pregunta (1.172,00 $) |

**Qué no entra:** La caché de AI Gateway reduciría el coste de tokens; el cálculo no la descuenta.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [AI Search](https://developers.cloudflare.com/ai-search/platform/limits-pricing/), [D1](https://developers.cloudflare.com/d1/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| AI Search | Bedrock Knowledge Bases | Azure AI Search |
| Workers AI | Amazon Bedrock | Microsoft Foundry Models |
| AI Gateway | Sin servicio propio | API Management (AI gateway) |
| R2 | S3 | Blob Storage |
| D1 | Aurora Serverless v2 · Aurora DSQL | Azure SQL Database serverless |
| Workers | Lambda · Lambda@Edge | Azure Functions |

## Alternativas

- Para controlar el troceo y los embeddings a mano: Queues + Workers AI (bge-m3) + Vectorize, como en la arquitectura RAG de Cloudflare.
- Para usar un modelo de otro proveedor (OpenAI, Anthropic, Google), mantén AI Gateway y cambia solo el destino.
- Para preguntas frecuentes, la caché de AI Gateway evita pagar dos veces la misma respuesta.

## Lo que hay que vigilar

- **Fiabilidad.** Respaldo entre proveedores de modelo en AI Gateway; reintentos y límites de tiempo por llamada.
- **Seguridad.** Filtrado por permisos antes de mandar contexto al modelo; registro de cada llamada; AI Security for Apps (WAF) contra inyección de prompts.
- **Coste.** Caché de respuestas y límites de gasto por usuario. El coste dominante son los tokens de generación: elige el modelo más pequeño que acierte.
- **Operación.** Reindexado automático al cambiar los documentos. Métricas de coste y latencia por modelo en AI Gateway.
- **Rendimiento.** Búsqueda y modelo en la misma red; respuesta en streaming.

## Documentación oficial

- [AI Search](https://developers.cloudflare.com/ai-search/)
- [Workers AI](https://developers.cloudflare.com/workers-ai/)
- [AI Gateway](https://developers.cloudflare.com/ai-gateway/)
- [R2](https://developers.cloudflare.com/r2/)
- [D1](https://developers.cloudflare.com/d1/)
- [Workers](https://developers.cloudflare.com/workers/)
- [RAG](https://developers.cloudflare.com/reference-architecture/diagrams/ai/ai-rag/)
- [Multi-vendor AI observability and control](https://developers.cloudflare.com/reference-architecture/diagrams/ai/ai-multivendor-observability-control/)
- [AI Security for Apps](https://developers.cloudflare.com/reference-architecture/architectures/ai-security-for-apps/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Vectorize y AI Search: búsqueda semántica y RAG en Cloudflare](/blog/cloudflare-vectorize-ai-search-guia)
- [Workers AI: modelos en las GPU de Cloudflare](/blog/cloudflare-workers-ai-guia)
- [AI Gateway: control y caché de las llamadas a modelos](/blog/cloudflare-ai-gateway-guia)
