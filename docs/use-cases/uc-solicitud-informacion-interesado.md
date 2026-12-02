---
slug: "uc-solicitud-informacion-interesado"
title: "Interesado envía una solicitud de información y recibe confirmación"
description: "El interesado completa y envía el formulario de cinco campos de un programa y recibe la confirmación inmediata en pantalla mediante un toast, con envío simulado en el frontend."
spec_kind: use-case
status: approved
created_at: "2026-11-05T20:45:58.751Z"
last_updated: "2026-11-12T21:21:05.988Z"
---
## Actor, goal, and trigger

- **Actor principal:** interesado (persona que quiere información sobre uno de los programas de Coding Bootcamps ESPOL).
- **Objetivo:** enviar su solicitud de información y recibir una confirmación inmediata en pantalla.
- **Disparador:** el interesado decide pedir información sobre uno de los tres programas.

## Preconditions and main flow

**Condiciones previas**

- El interesado llega a la página del formulario desde el CTA de la landing o desde el botón "Solicitar información" de una tarjeta de programa.
- Los programas son una lista fija de tres: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence". No existe pantalla de administración de programas.
- El interesado dispone de un correo electrónico y de un número de teléfono.
- El producto es un frontend sin backend ni base de datos: el envío es simulado en el navegador.

**Recorrido principal**

1. El interesado abre la página del formulario. Si llegó desde el botón de una tarjeta de programa, el programa de esa tarjeta llega preseleccionado en el selector.
2. El producto muestra los cinco campos del formulario (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) y la casilla de consentimiento LOPDP no premarcada.
3. El interesado completa los campos y envía el formulario.
4. El producto valida los campos obligatorios, el formato del correo, el formato del teléfono y que el consentimiento esté marcado.
5. Si la validación pasa, el producto muestra un estado de carga y bloquea el botón de envío durante una simulación fija de aproximadamente 1.5 s.
6. Al terminar la simulación, el producto muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo".
7. El producto limpia los cinco campos y la casilla de consentimiento.
8. Si Resend está configurado, además se envía al interesado un correo de confirmación (PLUS opcional). Si no hay clave configurada o el envío falla, el flujo del usuario continúa igual.

## Alternatives, failures, and rules

- **Campo obligatorio vacío:** el producto muestra un mensaje claro junto al campo y el formulario no se envía. Son obligatorios el nombre completo, el correo electrónico, el número de teléfono y el programa de interés; el mensaje es opcional.
- **Correo con formato inválido:** el producto muestra un mensaje claro junto al campo y el formulario no se envía.
- **Teléfono con caracteres no permitidos o con una longitud distinta de 9 o 10 dígitos (solo dígitos, exactamente 9 o 10 dígitos):** el producto muestra un mensaje claro junto al campo y el formulario no se envía.
- **Consentimiento LOPDP no marcado:** el producto muestra un error junto a la casilla y el formulario no se envía.
- **Doble clic en el botón de envío:** el botón permanece bloqueado mientras dura la simulación y se produce un solo envío.
- **Resend sin clave configurada:** el correo de confirmación se omite y el flujo del usuario continúa con el toast y la limpieza de campos.
- **Resend falla:** se registra el fallo del correo y el flujo del usuario continúa sin bloquearse.
- **Regla:** cada solicitud corresponde a un solo programa.
- **Regla:** los cuatro primeros campos son obligatorios y el mensaje es opcional.
- **Regla:** el consentimiento LOPDP es obligatorio y la casilla no está premarcada.
- **Regla:** el envío es simulado en el frontend; no hay persistencia, backend ni base de datos.
- **Regla:** la confirmación es un toast en la misma página, no una pantalla aparte.
- **Regla:** no existe estado de error de envío porque no hay backend. Los estados del envío son: con datos, en validación, enviando (botón bloqueado) y, al final, error de validación o envío exitoso.
- **Límite:** la bandeja de asesora, las métricas en vivo y cualquier aviso interno quedan fuera del alcance de la v1 y pasan a mejoras futuras.

## Observable outcome and acceptance criteria

**Resultado observable**

- El interesado ve el toast de confirmación en la misma página.
- Los cinco campos y la casilla de consentimiento quedan limpios y desmarcados, listos para una nueva solicitud.
- No queda ningún registro persistido: el producto no conserva datos entre envíos.

**Criterios de aceptación**

1. La página del formulario muestra exactamente cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) más la casilla de consentimiento LOPDP no premarcada.
2. Con los cuatro campos obligatorios completos, formatos válidos y consentimiento marcado, al enviar se muestra el estado de carga y el botón queda bloqueado.
3. Tras la simulación de aproximadamente 1.5 s se muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo".
4. Tras el éxito, los cinco campos quedan vacíos y la casilla de consentimiento queda desmarcada.
5. Si falta un campo obligatorio, o el correo o el teléfono tienen formato inválido, se muestra el mensaje de error junto al campo y no se llega al estado de envío.
6. Si el consentimiento no está marcado, se muestra el error y no se llega al estado de envío.
7. Un doble clic en el botón de envío no produce más de un envío.
8. Si el interesado llega desde la tarjeta de un programa, el selector de programa aparece preseleccionado con ese programa.
9. Criterio del PLUS opcional: con Resend sin clave configurada o con un fallo de envío del correo, el toast y la limpieza de campos ocurren igual.

## Decisions and open questions

**Confirmado por la estudiante (2026-11-12)**

1. El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto.
2. El producto son dos páginas (landing y página de formulario). El formulario tiene cinco campos más el consentimiento LOPDP. El envío es simulado en el frontend, sin backend ni base de datos.
3. Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera del alcance de la v1 y pasan a mejoras futuras.
4. Resend es la vía del correo de confirmación, como PLUS opcional: si no hay clave configurada o el envío falla, el flujo del usuario continúa igual.
5. Los campos son nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje. Son obligatorios los cuatro primeros; el mensaje es opcional. El consentimiento LOPDP es obligatorio en una casilla no premarcada.
6. El envío pasa por estos estados: con datos, en validación, enviando (botón bloqueado) y luego error de validación o envío exitoso. La simulación dura aproximadamente 1.5 s. Tras el éxito se muestra un toast y se limpian los cinco campos y el consentimiento. No existe estado de error de envío porque no hay backend.
7. La lista de programas es fija, con tres programas y sin pantalla de administración. Las etiquetas visibles son las del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence".
8. El sitio oficial de contenido es https://bootcamps.espol.edu.ec/, cuyos nombres oficiales reales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools".
9. El teléfono acepta solo dígitos y exactamente 9 o 10 dígitos; cualquier otro carácter o longitud produce error junto al campo.

**Texto de consentimiento LOPDP (pendiente de revisión legal)**

Texto alineado a los cinco campos del formulario:

"Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella."

El texto está pendiente de revisión legal y no fija el correo de contacto para ejercer los derechos, que está por definir.

**Supuesto por validar**

- Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio oficial dentro del contenido de cada tarjeta; falta confirmación de la estudiante.

**Preguntas abiertas**

- ¿Cuál es el correo de contacto para ejercer los derechos LOPDP?
