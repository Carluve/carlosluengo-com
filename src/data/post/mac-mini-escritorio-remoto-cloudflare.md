---
publishDate: 2026-12-05T15:00:00Z
draft: false
image: 'media:blog/mac-mini-remoto-cloudflare/portada.png'
title: 'Mi Mac mini como escritorio remoto, 100 % Cloudflare'
excerpt: 'Cómo abro el escritorio de mi Mac mini desde el móvil con Compartir pantalla de macOS, Cloudflare Tunnel y Access con VNC en el navegador: sin abrir puertos en el router, sin VPN y sin instalar nada en el móvil. Los pasos que funcionaron, los dos errores que me costaron una tarde y el plan B cuando dos pantallas grandes hacen que VNC vaya lento.'
category: 'Cloudflare'
tags:
  - 'cloudflare'
  - 'zero trust'
  - 'tunnel'
  - 'access'
  - 'mac'
  - 'escritorio remoto'
lang: 'es'
metadata:
  title: 'Mac mini como escritorio remoto con Cloudflare Tunnel y Access'
---

Tengo un Mac mini M4 en casa que hace de servidor para todo. Quería abrir su escritorio desde el móvil, esté donde esté, con tres condiciones: **sin abrir un solo puerto en el router, sin VPN y sin instalar nada en el móvil**. Basta con el navegador.

La idea me la dio un post de [@fayazara](https://x.com/fayazara/status/2125497091518587270) (25 de noviembre de 2026), que lo montó con Voxl, Cloudflare Tunnel y Access. Yo quería probar primero lo mismo sin software de terceros: solo lo que ya trae macOS y lo que ya da Cloudflare. Lo monté el 30 de noviembre de 2026 y funciona.

![Mac mini desde el móvil: 0 puertos abiertos, 0 apps en el móvil](media:blog/mac-mini-remoto-cloudflare/portada.png)

## Cómo va la conexión

Hay cuatro piezas:

1. **Compartir pantalla de macOS**, que sirve el escritorio por VNC en el puerto 5900 de tu red local. Desde internet no se ve.
2. **Cloudflare Tunnel** (`cloudflared`), que abre una conexión **de salida** desde el Mac hacia Cloudflare. Como la conexión sale de casa, el router no se toca.
3. **Cloudflare Access**, que se pone delante y pide tu identidad (correo y código) antes de que llegue un solo paquete al Mac.
4. **El navegador**: Access pinta el VNC en una pestaña, así que en el móvil no hace falta ninguna app.

![Móvil → Access → túnel ← Mac mini](media:blog/mac-mini-remoto-cloudflare/arquitectura.png)

## Paso a paso

### 1. Activar Compartir pantalla con contraseña VNC

En **Ajustes del Sistema › General › Compartir**, activa **Compartir pantalla**. Después, en el botón (i) › **Ajustes de equipo**, marca **«Los usuarios de VNC pueden controlar la pantalla con contraseña»** y pon una contraseña.

Este paso es el que más importa, y lo explico abajo en los errores: sin esa casilla, el VNC del navegador no puede entrar.

Para que el Mac aguante solo:

```bash
sudo pmset -a autorestart 1   # arranca solo tras un corte de luz
sudo pmset -a sleep 0          # no se suspende
```

### 2. Crear el túnel

```bash
brew install cloudflared
cloudflared tunnel login            # autoriza tu dominio en el navegador
cloudflared tunnel create mac-mini
```

### 3. Crear la aplicación de Access, antes que la ruta

En Zero Trust › **Access › Applications**, crea una aplicación **self-hosted** para `mini.tudominio.com`:

- Política **Allow** con solo tu correo.
- En el tipo de navegador, **browser-based RDP, SSH, or VNC** y elige **VNC**.

Hazlo antes de publicar la ruta DNS: así el nombre nunca está abierto, ni un minuto.

### 4. Configurar el túnel y la ruta DNS

En `~/.cloudflared/mac-mini.yml`:

```yaml
tunnel: <ID-del-túnel>
credentials-file: /Users/<tu-usuario>/.cloudflared/<ID-del-túnel>.json
ingress:
  - hostname: mini.tudominio.com
    service: tcp://localhost:5900
  - service: http_status:404
```

Y la ruta:

```bash
cloudflared tunnel route dns mac-mini mini.tudominio.com
```

### 5. Que arranque solo: un LaunchAgent propio

En macOS, `cloudflared service install` me dio **Error 1033**, igual que le pasó a @fayazara. Lo que funciona es un LaunchAgent propio en `~/Library/LaunchAgents/`, con `RunAtLoad` y `KeepAlive` a `true`, y como programa:

```
/opt/homebrew/bin/cloudflared tunnel --config /Users/<tu-usuario>/.cloudflared/mac-mini.yml run mac-mini
```

Cárgalo con `launchctl load ~/Library/LaunchAgents/<tu-plist>.plist` y el túnel vuelve solo después de cada reinicio.

### 6. Probarlo desde fuera

Desde el móvil, **con datos y sin wifi**, abre `https://mini.tudominio.com`. Access te pide el correo, te manda un código y después te pide la contraseña VNC. Y ahí está el escritorio del Mac.

## Los dos errores que me costaron la tarde

### «The origin has unexpectedly closed the connection»

El túnel y Access funcionaban, pero la conexión se cortaba nada más entrar. Para saber por qué, hice el saludo de VNC (el protocolo RFB) a mano con un script de Python contra `localhost:5900` y listé los tipos de seguridad que ofrecía el Mac.

macOS solo ofrecía sus métodos propios de Apple (tipos 30, 33, 35 y 36), y el VNC del navegador no habla ninguno. **Al activar la casilla de contraseña VNC del paso 1, aparece el tipo 2, el VNC estándar**, y conecta.

Un truco para separar problemas: pon `loglevel: debug` en la configuración de `cloudflared`. Si ves `proxy stream acknowledged destAddr=tcp://localhost:5900`, Access y el túnel están bien y el problema está en el VNC del Mac.

### «Incorrect password»

Dos causas posibles:

- La contraseña VNC tiene **más de 8 caracteres**. El VNC estándar solo usa los 8 primeros. Pon una de 8 o menos, con letras y números.
- Estás usando la contraseña de tu usuario del Mac. Es otra: la que pusiste en la casilla de VNC.

## Plan B: si va lento, Voxl

Con una pantalla normal, VNC va bien. Yo tengo dos grandes conectadas (una de 5120×2160 y otra QHD), y por VNC se notaba lento.

Para ese caso monté [Voxl](https://github.com/tembo/voxl), de código abierto con licencia MIT, que manda el escritorio en vídeo H.264 por WebSocket. El esquema es el mismo: Voxl escucha solo en `127.0.0.1`, el túnel lo publica en otro nombre (`http://127.0.0.1:6901`) y la misma política de Access lo protege. El VNC se queda como plan B.

## Qué gano

- **Cero puertos abiertos**: desde internet no hay nada de mi casa que escanear.
- **Identidad antes de llegar a casa**, y cada acceso queda registrado en Access.
- **HTTPS y nombre propio** sin certificados ni DDNS.
- **Nada que instalar en el móvil**: un navegador basta.

Cloudflare Zero Trust no tiene coste hasta 50 usuarios, según la [página de planes](https://www.cloudflare.com/plans/) (consultada el 30 de noviembre de 2026).

## Documentación oficial

- [Conectarse a VNC en el navegador con Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/vnc-browser-rendering/). Usa TightVNC en Linux y no menciona macOS: lo de la casilla de contraseña VNC no está ahí.
- [Browser rendering para aplicaciones no HTTP en Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/browser-rendering/)

## También te puede interesar

- [Cloudflare Tunnel: publicar servicios sin abrir puertos](/blog/cloudflare-tunnel-guia)
- [Cloudflare Access: identidad delante de cada aplicación](/blog/cloudflare-access-guia)
- [Copias del Synology en Cloudflare R2](/blog/copias-synology-en-cloudflare-r2)
