# Práctica: Seguridad Frontend (XSS / CSP / HttpOnly vs localStorage)

## Qué contiene
- Demo vulnerable (dangerouslySetInnerHTML) para entender XSS.
- Demo seguro (escaped rendering).
- Demo de tokens guardados en localStorage (muestra robo por XSS).
- Demo que solicita al servidor establecer cookie HttpOnly.
- Código de servidor Express que demuestra cómo setear cookie HttpOnly (ver `server/`)

## Cómo usar
1. `npm install`
2. Ejecutar servidor (opcional, para cookies HttpOnly): `npm run start:server`
3. Ejecutar frontend: `npm run dev` (Vite en http://localhost:5174)
4. Abrir la app y seguir las instrucciones de cada demo.

## Nota sobre HttpOnly
El servidor de ejemplo (`server/index.js`) muestra cómo enviar `Set-Cookie` con `HttpOnly`. Los navegadores no permitirán que JavaScript lea cookies marcadas `HttpOnly`. Para probarlo correctamente, debes ejecutar el servidor real (`npm run start:server`).

## CSP
El archivo `index.html` incluye un header CSP básico en meta tag para demostrar bloqueo de scripts externos. En producción debes configurar CSP desde el servidor mediante headers HTTP.

