---
publishDate: 2026-12-06T08:00:00Z
image: 'media:blog/cloudflare-drop-guia/portada.png'
title: 'Cloudflare Drop: publica tu web arrastrando una carpeta, sin cuenta'
excerpt: 'Cloudflare para todos, episodio 1. Cómo publicar una landing en Cloudflare con Drop: preparas una carpeta con un index.html, la arrastras, tienes un enlace en vivo durante una hora y la reclamas gratis para quedártela. Con 3 plantillas que se editan con el Bloc de notas, límites, precio y preguntas frecuentes.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'drop'
  - 'workers'
  - 'static assets'
  - 'cloudflare para todos'
lang: 'es'
---

> **Cloudflare para todos, episodio 1.** Una cosa útil por episodio, para gente que no programa: un vídeo de 30 segundos, un hilo en X y esta guía con los pasos. Si programas, la versión larga está en [sitios estáticos en Workers](/blog/cloudflare-static-assets-guia).

Publicar una web ya es como adjuntar un archivo a un correo. Arrastras una carpeta a una página de Cloudflare y, en unos segundos, tienes un enlace que abre en cualquier móvil. Sin cuenta, sin servidor y sin terminal.

<video controls muted playsinline preload="metadata" poster="media:blog/cloudflare-drop-guia/ep1-drop-poster.jpg" aria-label="Grabación real: de soltar la carpeta en cloudflare.com/drop a la web en vivo en 25,4 segundos" style="max-width:360px;width:100%;margin:0 auto;display:block;border-radius:12px">
  <source src="media:blog/cloudflare-drop-guia/ep1-drop.mp4" type="video/mp4" />
</video>

*Grabación real de cloudflare.com/drop el 6 de diciembre de 2026: 25,4 segundos desde soltar la carpeta hasta la web en vivo.*

## Qué es

**Cloudflare Drop** es una página, [cloudflare.com/drop](https://www.cloudflare.com/drop/), donde sueltas tu web y Cloudflare la publica en su red. Salió el 8 de julio de 2026.

Las piezas:

- **Lo que sueltas**: una carpeta, un ZIP o un único archivo `.html`. Dentro, ficheros estáticos: HTML, CSS, JavaScript, imágenes y fuentes.
- **La vista previa**: un enlace `workers.dev` en vivo durante **1 hora**. Lo puedes probar y compartir.
- **El reclamo**: con el botón **Claim** («Reclamar») entras en tu cuenta de Cloudflare o creas una, y la web se queda.

Por debajo, Drop crea una *cuenta temporal* y despliega tu web como un Worker con [static assets](/blog/cloudflare-static-assets-guia). Al reclamar, esa cuenta y la web pasan a ser tuyas.

## Para quién

- **Un negocio de barrio** que quiere su horario, su teléfono y cómo llegar en el móvil de sus clientes.
- **Una profe o un formador** que anuncia un curso con temario, fechas y precio.
- **Una asociación** que monta un evento y necesita una página con el programa y un botón para añadirlo al calendario.
- **Cualquiera que tenga un HTML hecho** (por una IA, por un amigo, por una plantilla) y no sepa dónde ponerlo.

![Las tres plantillas del episodio en el escritorio: panadería, curso de Excel y mercadillo solidario, todos inventados](media:blog/cloudflare-drop-guia/01-plantillas.png)

## Cómo funciona

1. Sueltas la carpeta en la página de Drop.
2. Cloudflare sube los ficheros y los reparte por su red.
3. Te da un enlace `workers.dev` en vivo y un **enlace para reclamar**.
4. Tienes **60 minutos** para reclamarla. Si no lo haces, Cloudflare borra la cuenta temporal y la web.
5. Ya reclamada, sigue en `workers.dev` y desde el panel puedes ponerle tu dominio, ver las visitas, hacerla privada o activar Markdown para agentes.

## Paso a paso

### 1. Prepara la carpeta

La única regla: **un archivo `index.html` en la raíz** de lo que sueltas. Es la portada. Lo demás (estilos, fotos) va al lado o en subcarpetas.

```
mi-web/
  index.html   ← la portada, obligatoria
  estilo.css
  img/
```

Si no tienes web, usa una de las 3 plantillas del episodio: **negocio local**, **profe o curso** y **evento**. Se editan con TextEdit o el Bloc de notas: cada texto que tienes que cambiar está marcado con ✏️ y los colores son las tres primeras líneas de `estilo.css`. No llevan analítica, cookies ni nada de terceros.

**Descarga las plantillas** (ZIP, sin nada de terceros):

- [Negocio local](media:blog/cloudflare-drop-guia/negocio-local.zip): una panadería de ejemplo con horario, productos y mapa.
- [Profe o curso](media:blog/cloudflare-drop-guia/profe-o-curso.zip): un curso de Excel con temario, precio y preguntas frecuentes.
- [Evento](media:blog/cloudflare-drop-guia/evento.zip): un mercadillo solidario con programa y cómo llegar.

Descomprime el ZIP, cambia los textos y suelta la carpeta en Drop. También puedes soltar el ZIP tal cual.

![La plantilla de negocio local en el móvil](media:blog/cloudflare-drop-guia/02-movil.png)

### 2. Arrástrala a Drop

Abre [cloudflare.com/drop](https://www.cloudflare.com/drop/) y suelta la carpeta (o el ZIP) en la zona de subir. No te pide registrarte.

![La página de Cloudflare Drop: una zona naranja donde se suelta la carpeta, un ZIP o un HTML](media:blog/cloudflare-drop-guia/03-soltar.jpg)

### 3. Prueba el enlace

En unos segundos aparece el enlace en vivo. Ábrelo en el móvil y compártelo si quieres que alguien lo vea. Si da error 404 justo al principio, espera unos segundos y recarga: la propia página de Drop avisa de que la web puede tardar un momento en estar disponible.

![«Your site is ready»: la web en vivo con su enlace workers.dev y el botón Claim con la cuenta atrás de una hora](media:blog/cloudflare-drop-guia/04-en-vivo.jpg)

### 4. Reclámala antes de una hora

Pulsa **Claim**. Puedes entrar con una cuenta de Cloudflare que ya tengas o crear una nueva; si es nueva, te piden verificar el correo. La pantalla muestra una cuenta atrás hasta que caduca el enlace.

Trata el **enlace de reclamar como una llave**: quien lo tenga puede quedarse la cuenta temporal y la web. No lo pegues en un grupo ni en una captura.

### 5. Ponle tu dominio (opcional)

Ya reclamada, desde el panel puedes conectar un dominio que ya tengas o comprar uno nuevo. Si lo compras, mira la guía de [Registrar](/blog/cloudflare-registrar-guia): Cloudflare lo vende a precio de coste.

### 6. Cambia algo y vuelve a publicar

Esto es lo que menos explica la documentación de Drop, así que voy a lo que sí está documentado. La web reclamada es un Worker de tu cuenta; para subir una versión nueva desde el ordenador:

```bash
npx wrangler login
npx wrangler deploy --assets ./mi-web --name <nombre-del-worker> --compatibility-date 2027-01-11
```

El nombre del Worker es el primer trozo del enlace `workers.dev` y aparece en el panel, en **Workers y Pages**.


## Cómo comprobarlo

- Abre el enlace en el móvil con los datos (sin wifi): si carga, está en internet.
- Pasa el enlace por WhatsApp a alguien de confianza.
- Desde un ordenador, `curl -I https://<tu-enlace>.workers.dev` debe devolver `200`.

## Límites y precios

Servir ficheros estáticos en Workers es **gratis e ilimitado** en los dos planes, y guardarlos no cuesta nada. Una landing de Drop no necesita el plan de pago.

| Límite | Antes de reclamar | Reclamada, Workers Free | Reclamada, Workers Paid |
|---|---|---|---|
| Ficheros por versión | 1.000 | 20.000 | 100.000 |
| Tamaño por fichero | 5 MiB | 25 MiB | 25 MiB |
| Vida de la vista previa | 60 minutos | Sin caducidad | Sin caducidad |

- El límite de 1.000 ficheros y 5 MiB es de las cuentas temporales. Si tu web pesa más (un vídeo, por ejemplo), sube el vídeo aparte o reduce las fotos.
- Cloudflare limita cuántas cuentas temporales se crean y puede rechazar subidas que no pasan sus controles contra abusos.

## Preguntas frecuentes

### ¿Qué es Cloudflare Drop?

Una página de Cloudflare donde arrastras una carpeta, un ZIP o un archivo HTML y lo publica en su red con un enlace `workers.dev`, sin pedirte cuenta para empezar.

### ¿Cuánto cuesta?

Nada para una web estática. Las peticiones a ficheros estáticos son gratis e ilimitadas, también en el plan Free. Solo pagarías si compras un dominio o si más adelante añades código que se ejecuta en un Worker por encima de los límites gratuitos.

### ¿Cuánto dura la web?

La vista previa, 1 hora. Si la reclamas con tu cuenta, se queda.

### ¿Necesito cuenta?

Para probar, no. Para quedártela, sí: una cuenta gratuita de Cloudflare, nueva o la que ya tengas.

### ¿Cómo la actualizo?

Ya reclamada, con `wrangler deploy` desde el ordenador (paso 6). La documentación de Drop no explica de momento una forma de actualizar sin terminal.

### ¿Puedo usar mi dominio?

Sí, después de reclamarla: conectas uno que ya tengas o compras uno nuevo desde el panel.

### ¿Drop, Pages o Workers con static assets?

- **Drop**: para empezar sin cuenta, desde el navegador. Por debajo crea un Worker con static assets.
- **Workers con static assets**: lo que Cloudflare recomienda para proyectos nuevos, con Wrangler o desde Git. Es lo que usas para seguir.
- **Pages**: sigue funcionando y también tiene subida arrastrando en el panel, pero necesita cuenta y las novedades llegan a Workers.

### ¿Vale para una tienda o un formulario?

Drop publica ficheros estáticos. Una web con formulario o pagos necesita algo más: un servicio externo o un Worker con código. Lo veremos en otro episodio.

## Documentación oficial

- [Changelog: Cloudflare Drop](https://developers.cloudflare.com/changelog/post/2026-07-08-cloudflare-drag-and-drop/) (8 de julio de 2026)
- [Cloudflare Drop](https://www.cloudflare.com/drop/) y su [llms.txt](https://www.cloudflare.com/drop/llms.txt) (leídos el 5 de diciembre de 2026)
- [Claim deployments: cuentas temporales](https://developers.cloudflare.com/workers/platform/claim-deployments/) (límites de 1.000 ficheros y 5 MiB, caducidad de 60 minutos)
- [Static assets: facturación y limitaciones](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) y [límites de Workers](https://developers.cloudflare.com/workers/platform/limits/#static-assets)
- [Dominios propios en Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [wrangler deploy](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy)
- Blog de Cloudflare: [Temporary Cloudflare Accounts for AI agents](https://blog.cloudflare.com/temporary-accounts/) (19 de junio de 2026)

Última revisión con la documentación oficial: 5 de diciembre de 2026.

## También te puede interesar

- [Sitios estáticos en Workers: static assets, SPA y migración desde Pages](/blog/cloudflare-static-assets-guia)
- [Cloudflare Registrar: dominios a precio de coste](/blog/cloudflare-registrar-guia)
- [El plan Free de Cloudflare: qué incluye de verdad y dónde están los límites](/blog/cloudflare-plan-free-que-incluye)
- [SSL/TLS en Cloudflare: certificados de borde, Origin CA y modos de cifrado](/blog/cloudflare-ssl-tls-guia)
