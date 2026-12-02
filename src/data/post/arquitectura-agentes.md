---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-agentes/portada.png'
title: 'Agentes de IA con estado en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 11. Agentes que recuerdan, trabajan durante horas, navegan por la web y usan herramientas, cada uno con su propio estado y compartibles en directo por varias personas. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'agents sdk'
  - 'durable objects'
lang: 'es'
---

> **Serie Arquitecturas, parte 11 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Agentes que recuerdan, trabajan durante horas, navegan por la web y usan herramientas, cada uno con su propio estado y compartibles en directo por varias personas.

Está en el **nivel 5** de la escalera, *inteligencia artificial*.

## Qué resuelve

- Agente que investiga, rellena formularios o compra en webs.
- Asistente que ejecuta procesos largos con aprobación humana.
- Sesión de agente compartida por un equipo («multiplayer AI»).

## La arquitectura

![Diagrama de la arquitectura: Agentes de IA con estado](media:blog/arquitectura-agentes/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Una o varias personas se conectan a la misma sesión por WebSocket.
2. El Worker autentica y enruta al Durable Object de ese agente: estado, memoria SQL y conexiones viven juntos.
3. El agente razona con el modelo a través de AI Gateway, que registra, limita y puede cambiar de proveedor.
4. Usa herramientas por MCP o APIs. Las credenciales se quedan en el servidor y no llegan al modelo.
5. Las tareas largas pasan a Workflows, que reintenta, espera aprobaciones humanas y sobrevive a reinicios.
6. Cuando hay que actuar en una web, Browser Run abre un navegador sin ventana y devuelve el resultado al agente.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Agents SDK](/blog/cloudflare-agents-sdk-guia) | Base del agente. | Cada agente es un Durable Object con SQLite propio, WebSockets y tareas programadas, que hiberna cuando no hay actividad. |
| [Durable Objects](/blog/cloudflare-durable-objects-guia) | Estado y coordinación. | Una instancia por agente con un único punto de verdad: varias personas ven y corrigen lo mismo a la vez. |
| [Workflows](/blog/cloudflare-workflows-guia) | Ejecución duradera. | Pasos con reintento y espera de eventos (por ejemplo, aprobación humana) sin perder el hilo. |
| [Browser Run](/blog/cloudflare-browser-run-guia) | Navegación. | Chrome sin ventana gestionado: 0,09 $ por hora de navegador. |
| [AI Gateway](/blog/cloudflare-ai-gateway-guia) | Gobierno del modelo. | Límites de gasto, registro y respaldo entre proveedores. |
| [Workers AI](/blog/cloudflare-workers-ai-guia) | Modelo. | En el coste se usa gpt-oss-120b, con llamada a herramientas. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **55,60 $** | Workers AI: 20.000 tokens de entrada por sesión (35,00 $); Browser Run: 72 s de navegador por sesión (8,10 $); Workers AI: 2.000 tokens de salida (7,50 $) |
| Crecimiento | **537,85 $** | Workers AI: 20.000 tokens por sesión (350,00 $); Browser Run: 72 s por sesión (89,10 $); Workers AI: 2.000 tokens por sesión (75,00 $) |
| Escala | **5.425,45 $** | Workers AI: 20.000 tokens por sesión (3.500,00 $); Browser Run: 72 s por sesión (899,10 $); Workers AI: 2.000 tokens por sesión (750,00 $) |

**Qué no entra:** La concurrencia de navegadores por encima de 10 cuesta 2 $ por navegador al mes; no se incluye.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [Browser Run](https://developers.cloudflare.com/browser-run/pricing/), [Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Observability](https://developers.cloudflare.com/observability/pricing/), [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [Workflows](https://developers.cloudflare.com/workflows/reference/pricing/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Agents SDK | Bedrock AgentCore | Foundry Agent Service |
| Durable Objects | Sin equivalente directo: DynamoDB + Lambda + API Gateway WebSockets | Durable Entities · Web PubSub |
| Workflows | Step Functions | Durable Functions · Logic Apps |
| Browser Run | AgentCore Browser | Sin equivalente directo |
| AI Gateway | Sin servicio propio | API Management (AI gateway) |
| Workers AI | Amazon Bedrock | Microsoft Foundry Models |

## Alternativas

- Para ejecutar código generado por el agente, añade Sandbox (contenedores aislados) en lugar de ejecutarlo en el Worker.
- Para modelos de frontera de otro proveedor, solo cambia el destino en AI Gateway.
- Para agentes sin estado compartido, basta un Worker con Workflows.

## Lo que hay que vigilar

- **Fiabilidad.** El estado del agente persiste en su propio SQLite; Workflows retoma tras un fallo sin repetir pasos ya hechos.
- **Seguridad.** Credenciales de herramientas fuera del alcance del modelo; Access delante de la sesión; límites de gasto por agente.
- **Coste.** La hibernación hace que un agente parado no consuma duración. El gasto principal son los tokens del modelo.
- **Operación.** Cada agente es inspeccionable por su ID; trazas y logs por invocación.
- **Rendimiento.** El Durable Object se crea cerca de quien lo usa primero; WebSocket sin intermediarios.

## Documentación oficial

- [Agents SDK](https://developers.cloudflare.com/agents/)
- [Durable Objects](https://developers.cloudflare.com/durable-objects/)
- [Workflows](https://developers.cloudflare.com/workflows/)
- [Browser Run](https://developers.cloudflare.com/browser-run/)
- [AI Gateway](https://developers.cloudflare.com/ai-gateway/)
- [Workers AI](https://developers.cloudflare.com/workers-ai/)
- [Enterprise AI agent workspace](https://developers.cloudflare.com/reference-architecture/diagrams/ai/enterprise-ai-agent-workspace/)
- [Durable Objects control/data plane](https://developers.cloudflare.com/reference-architecture/diagrams/storage/durable-object-control-data-plane-pattern/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Agents SDK: agentes con estado](/blog/cloudflare-agents-sdk-guia)
- [Durable Objects: estado y coordinación en el borde](/blog/cloudflare-durable-objects-guia)
- [Workflows: procesos duraderos paso a paso](/blog/cloudflare-workflows-guia)
