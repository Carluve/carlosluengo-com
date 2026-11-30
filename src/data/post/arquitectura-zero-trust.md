---
publishDate: 2026-11-30T17:00:00Z
draft: true
image: 'media:blog/arquitectura-zero-trust/portada.png'
title: 'La startup segura por dentro (Zero Trust) en Cloudflare'
excerpt: 'Serie Arquitecturas, parte 12. Acceso a las herramientas internas sin VPN, navegación filtrada y portátiles protegidos, gratis hasta 50 personas. Con diagrama, flujo paso a paso, coste a precio de lista en tres escalas y su equivalente en AWS y Azure.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'arquitectura'
  - 'startups'
  - 'serie arquitecturas'
  - 'access'
  - 'gateway'
lang: 'es'
---

> **Serie Arquitecturas, parte 12 de 12.** Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA. Todas con la misma estructura: qué resuelve, el diagrama, el flujo, las piezas y por qué, cuánto cuesta a precio de lista y su equivalente en AWS y Azure.

Acceso a las herramientas internas sin VPN, navegación filtrada y portátiles protegidos, gratis hasta 50 personas.

Está en el **transversal** de la escalera, *seguridad del equipo*.

## Qué resuelve

- Equipo remoto que accede a paneles internos, staging y bases de datos.
- Dar acceso temporal a contratistas sin VPN.
- Cumplir lo que pide un cliente enterprise en su cuestionario de seguridad.

## La arquitectura

![Diagrama de la arquitectura: La startup segura por dentro (Zero Trust)](media:blog/arquitectura-zero-trust/arquitectura.svg)

En naranja, lo que corre en Cloudflare; en gris, el cliente; con borde discontinuo, lo que queda fuera de Cloudflare. Los números son los pasos del flujo.

## Cómo funciona, paso a paso

1. Los portátiles del equipo llevan WARP: su DNS y su navegación pasan por Gateway, que bloquea malware, phishing y dominios recién creados.
2. Empleados y contratistas piden entrar a una herramienta interna; Access se pone delante, con o sin WARP.
3. Access valida la identidad con el proveedor que ya usa la startup y, si se quiere, el estado del dispositivo.
4. La herramienta no tiene puertos abiertos a internet: Tunnel crea la conexión saliente hacia Cloudflare.

## Las piezas y por qué

| Pieza | Para qué | Por qué esta |
|---|---|---|
| [Access](/blog/cloudflare-access-guia) | Acceso a aplicaciones internas. | Política por aplicación y persona; sustituye a la VPN. |
| [Gateway](/blog/cloudflare-gateway-guia) | Filtrado de DNS y web. | Protección de navegación del equipo, con registro. |
| [Tunnel](/blog/cloudflare-tunnel-guia) | Publicar sin exponer. | Conexión saliente: sin IP pública ni puertos abiertos. |
| [WARP](/blog/cloudflare-warp-guia) | Cliente del dispositivo. | Envía el tráfico a Gateway y aporta el estado del dispositivo. |

## Cuánto cuesta

Precio de lista en dólares, sin impuestos, leído el 30-11-2026. Incluye la cuota de 5 $/mes de Workers Paid cuando hace falta y descuenta lo que esa cuota incluye. Cada línea parte de un supuesto de uso explícito.

| Escala | Coste al mes | De dónde sale lo principal |
|---|---:|---|
| MVP | **0,00 $** | todo cabe en lo gratuito |
| Crecimiento | **0,00 $** | todo cabe en lo gratuito |
| Escala | **1.050,00 $** | Zero Trust: 150 personas a 7 $/usuario (se cobra a todas) (1.050,00 $) |

**Qué no entra:** Con más de 50 usuarios, la retención de registros pasa de 24 h a 30 días. El supuesto de que se cobran todos los usuarios, no solo los que superan 50, hay que confirmarlo en la cotización.

Los créditos de [Cloudflare for Startups](https://www.cloudflare.com/startups/) (10.000 $, 100.000 $ o 350.000 $ según el tramo, durante un año) cubren la mayoría de estas partidas. Desde el 1 de diciembre de 2026 no cubren Workers AI.

Precios usados: [planes de Cloudflare](https://www.cloudflare.com/plans/).

## Lo mismo en AWS y Azure

Para quien viene de otra nube, estas son las piezas equivalentes más habituales. No es una comparativa oficial de Cloudflare.

| Cloudflare | AWS | Azure |
|---|---|---|
| Access | AWS Verified Access | Entra Private Access |
| Gateway | Route 53 Resolver DNS Firewall (solo DNS) | Entra Internet Access |
| Tunnel | Verified Access + VPC | Entra Private Access (conector) |

## Alternativas

- Sin cliente en el dispositivo: solo Access en modo navegador, también para SSH y RDP.
- Para proteger el correo, Email Security (precio de contrato).
- Para SaaS en uso no autorizado, CASB.

## Lo que hay que vigilar

- **Fiabilidad.** Varios conectores de Tunnel por servicio para alta disponibilidad.
- **Seguridad.** Mínimo privilegio por aplicación; nadie entra en la red entera. Registro de cada acceso.
- **Coste.** Gratis hasta 50 usuarios. Por encima, 7 $ por usuario al mes en pago por uso.
- **Operación.** Alta y baja de personas desde el proveedor de identidad: al dar de baja la cuenta, se corta el acceso.
- **Rendimiento.** Sin concentrador de VPN; el tráfico entra por la ciudad de Cloudflare más cercana.

## Documentación oficial

- [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/)
- [Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/)
- [Tunnel](https://developers.cloudflare.com/cloudflare-one/)
- [Building zero trust architecture into your startup](https://developers.cloudflare.com/reference-architecture/design-guides/zero-trust-for-startups/)
- [Securely deliver applications](https://developers.cloudflare.com/reference-architecture/design-guides/secure-application-delivery/)

Última revisión con la documentación oficial: 30 de noviembre de 2026.

## También te puede interesar

- [Cloudflare Access: proteger una aplicación sin VPN](/blog/cloudflare-access-guia)
- [Gateway: filtrado DNS y HTTP para tu equipo](/blog/cloudflare-gateway-guia)
- [Cloudflare Tunnel: publicar un servicio sin abrir puertos](/blog/cloudflare-tunnel-guia)
