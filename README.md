# Coding Bootcamps ESPOL — MVP Avance 3

Prototipo en el navegador con dos pantallas:

- `/` — landing con los 3 programas. Cada tarjeta muestra el nombre oficial y el botón «Solicitar información», que abre `/solicitud?programa=<slug>` con el programa preseleccionado.
- `/solicitud` — formulario de solicitud de información (nombre completo, correo electrónico, teléfono, programa de interés, mensaje opcional y consentimiento), con validación en español según `docs/specs/spec-formulario-solicitud-informacion.md`.

## Alcance y límites

Es una prueba de interfaz, no un producto completo:

- No hay API, base de datos ni envío de correos: al enviar datos válidos solo se muestra, en la misma página, la confirmación de prueba (visible 2 segundos) y se limpia el formulario. Nada se envía ni se guarda.
- No se usan `localStorage`, `sessionStorage`, cookies ni IndexedDB. Los datos personales nunca van en la URL.
- No hay pantalla de ventas.
- El texto «Política de Privacidad» del consentimiento es texto plano: aún no existe un destino al que enlazar (pendiente).
- La landing no muestra descripciones, duración, precios, fechas ni promesas de empleabilidad, porque esos datos no están publicados.

## Comandos

```bash
pnpm install
pnpm dev      # servidor de desarrollo
pnpm build    # tsc -b + vite build
pnpm lint     # oxlint
```

## Demo

1. Abrir `/` y pulsar «Solicitar información» en una tarjeta: el formulario abre con ese programa elegido (también al recargar).
2. Abrir `/solicitud` directo (o con un `?programa=` desconocido): el selector queda vacío.
3. Enviar vacío: aparecen todos los errores y el foco va al primer campo inválido.
4. Probar `a@b` como correo, 8 u 11 dígitos como teléfono, mensajes de 9 o 501 caracteres y la casilla sin marcar: se rechazan.
5. Completar datos válidos y marcar el consentimiento: aparece la confirmación y el formulario se limpia.

## Dependencias agregadas

`react-router`, `@mantine/core`, `@mantine/hooks`, `@mantine/form`, `zod`; en desarrollo `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`.
