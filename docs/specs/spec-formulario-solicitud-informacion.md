---
slug: "spec-formulario-solicitud-informacion"
title: "Proceso de solicitud de información y confirmación en pantalla"
description: "Especificación funcional del formulario de cinco campos con consentimiento LOPDP, validación en el navegador, envío simulado con toast y limpieza, y correo de confirmación por Resend como PLUS opcional."
spec_kind: spec
status: approved
created_at: "2026-11-12T16:00:58.249Z"
last_updated: "2026-11-13T18:57:09.576Z"
source_use_cases:
  - uc-solicitud-informacion-interesado
related_specs:
  - slug: spec-landing-oferta-academica
    relationship: depends-on
---
## Upstream use cases and scope

### Fuente

- Caso de uso origen: `uc-solicitud-informacion-interesado` — "Interesado envía una solicitud de información y recibe confirmación", estado `approved` desde el 2026-11-12, revisión leída 2026-11-12T15:42:53.971Z.
- Para las reglas compartidas se toma como referencia `uc-landing-oferta-academica` — "Visitante consulta la oferta académica y solicita información", estado `approved` desde el 2026-11-12, revisión 2026-11-12T15:43:14.178Z.
- La lista fija de programas y su contenido académico se rigen por la especificación `spec-landing-oferta-academica`, regla RN-C01.
- Fuente de contenido académico: https://bootcamps.espol.edu.ec/ (consulta 2026-11-12).

### Alcance

Esta especificación cubre:

- La página del formulario con cinco campos: nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje.
- La casilla de consentimiento LOPDP, obligatoria y no premarcada.
- La validación en el navegador de los campos y del consentimiento.
- El envío simulado en el frontend con una duración de aproximadamente 1.5 s, botón bloqueado durante la simulación, toast de confirmación y limpieza de los cinco campos y del consentimiento.
- El correo de confirmación al interesado mediante Resend como PLUS opcional, que nunca bloquea el flujo del usuario.
- La preselección del programa cuando el interesado llega desde el botón de una tarjeta de la landing.

### Exclusiones explícitas

Quedan fuera de esta especificación y de la v1:

- Cualquier persistencia de datos, backend o base de datos. El envío es simulado y no se conserva ningún dato.
- La bandeja compartida de asesoras (caso B) y la atención de solicitudes.
- Las métricas de captación en vivo y cualquier panel analítico (caso C).
- El aviso por WhatsApp, tanto al interesado como al equipo.
- Cualquier aviso o correo interno al equipo del bootcamp.
- La autenticación, el inicio de sesión y los roles.
- La administración de programas: la lista es fija y no existe pantalla de administración.
- La exportación de datos en cualquier formato (CSV, Excel u otro).
- La publicación de duración, precio o fechas de cohorte dentro del formulario.
- Un estado de error de envío: no existe porque no hay backend.

### Procesos

#### P-01 Enviar una solicitud de información

- **Identificador:** P-01.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** interesado (visitante que completa el formulario).
- **Inicio / disparador:** el interesado activa el botón de envío del formulario.
- **Condiciones previas:**
  - El interesado está en la página del formulario.
  - El formulario muestra los cinco campos y la casilla de consentimiento LOPDP no premarcada.
  - Si llegó desde el botón de una tarjeta de programa, el selector trae ese programa preseleccionado.
  - La lista de programas es fija y tiene tres opciones.
- **Datos de entrada:** nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje (opcional), más el consentimiento LOPDP.
- **Pasos:**
  1. El interesado revisa el programa preseleccionado, si lo hay, y lo cambia si corresponde. (usuario)
  2. El interesado completa nombre completo, correo electrónico, número de teléfono y, si lo desea, el mensaje. (usuario)
  3. El interesado elige un programa en el desplegable si no venía preseleccionado. (usuario)
  4. El interesado marca la casilla de consentimiento LOPDP. (usuario)
  5. El interesado activa el botón de envío. (usuario)
  6. El producto valida los campos y el consentimiento antes de continuar (ver P-02). (producto)
  7. Si la validación es correcta, el producto entra en el estado "enviando": muestra la señal de carga y bloquea el botón de envío durante aproximadamente 1.5 s. (producto)
  8. El producto, de forma opcional y no bloqueante, solicita el correo de confirmación a Resend si hay clave configurada. (producto)
  9. Al terminar la simulación, el producto confirma y limpia el formulario (ver P-03). (producto)
- **Decisiones:**
  - Si la validación falla, el flujo se detiene en el paso 6 y deriva a P-02, rama de error: no se llega al estado "enviando".
  - El envío del correo de confirmación no condiciona el resultado del envío: se decide en P-04 y su fallo no altera el flujo del usuario.
  - El interesado puede cancelar en cualquier momento cerrando o abandonando la página; el producto no guarda nada.
- **Reglas aplicables:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-C01.
- **Resultado observable:** el interesado ve el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" y el formulario queda vacío con la casilla de consentimiento desmarcada.
- **Fallo o cancelación:** si el interesado abandona la página antes de enviar, no existe registro alguno y al volver el formulario aparece vacío. No hay estado de error de envío posible.

#### P-02 Validar el formulario

- **Identificador:** P-02.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** producto (validación automática en el navegador); el interesado corrige.
- **Inicio / disparador:** el interesado activa el botón de envío.
- **Condiciones previas:** el formulario está visible con los cinco campos y la casilla de consentimiento.
- **Datos de entrada:** el contenido actual de los cinco campos y el estado de la casilla de consentimiento.
- **Pasos:**
  1. El producto comprueba que nombre completo, correo electrónico, número de teléfono y programa de interés no estén vacíos. (producto)
  2. El producto comprueba el formato del correo: una sola "@" y dominio con punto. (producto)
  3. El producto comprueba el teléfono: solo dígitos y exactamente 9 o 10 dígitos. (producto)
  4. El producto comprueba que el programa elegido pertenezca a la lista fija de tres. (producto)
  5. El producto comprueba que la casilla de consentimiento esté marcada. (producto)
  6. Si hay uno o varios errores, el producto muestra el mensaje correspondiente junto a cada campo afectado y no envía. (producto)
  7. El interesado corrige lo indicado y vuelve a activar el botón de envío. (usuario)
  8. Si todo es correcto, el producto continúa en P-01, paso 7. (producto)
- **Decisiones:**
  - Los errores de varios campos se muestran a la vez, cada uno junto a su campo.
  - La validación es inmediata, en el navegador; no hay llamada a servidor.
  - El mensaje (campo opcional) no se valida por contenido ni longitud; solo se acepta vacío o con texto.
- **Reglas aplicables:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-C01.
- **Resultado observable:** o bien el formulario muestra mensajes claros junto a los campos con error, o bien el envío continúa.
- **Fallo o cancelación:** si el interesado deja de corregir y abandona la página, no se envía nada y no queda registro.

#### P-03 Confirmar y limpiar el formulario

- **Identificador:** P-03.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** producto; el interesado observa la confirmación.
- **Inicio / disparador:** fin de la simulación de aproximadamente 1.5 s posterior a una validación correcta.
- **Condiciones previas:** el formulario pasó la validación y el estado "enviando" está activo.
- **Datos de entrada:** ninguno nuevo; se usa el resultado de la simulación.
- **Pasos:**
  1. El producto muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". (producto)
  2. El producto limpia los cinco campos del formulario. (producto)
  3. El producto desmarca la casilla de consentimiento. (producto)
  4. El producto devuelve el botón de envío a su estado habilitado. (producto)
  5. El interesado puede iniciar una nueva solicitud desde cero. (usuario)
- **Decisiones:**
  - El toast aparece en la misma página; no se navega a una pantalla de agradecimiento.
  - La limpieza es total: ni siquiera el programa preseleccionado se conserva.
- **Reglas aplicables:** RN-08, RN-09, RN-10.
- **Resultado observable:** toast visible y formulario vacío, incluida la casilla de consentimiento desmarcada.
- **Fallo o cancelación:** si el interesado cierra la página durante la simulación, no se muestra el toast y no queda ningún registro.

#### P-04 Enviar correo de confirmación (PLUS opcional)

- **Identificador:** P-04.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** producto (integración con Resend); el interesado es el destinatario.
- **Inicio / disparador:** una solicitud superó la validación y entró en el estado "enviando".
- **Condiciones previas:** el correo electrónico del interesado es válido según RN-02.
- **Datos de entrada:** correo electrónico y nombre completo del interesado, y el programa elegido.
- **Pasos:**
  1. El producto comprueba si existe una clave de Resend configurada. (producto)
  2. Si no existe clave, el producto omite el correo y deja que el flujo del usuario continúe igual. (producto)
  3. Si existe clave, el producto solicita el envío del correo de confirmación al interesado. (producto)
  4. Si el envío se completa, el interesado recibe el correo además del toast en pantalla. (producto)
  5. Si el envío falla, el producto registra el fallo en la consola del navegador y deja que el flujo del usuario continúe igual. (producto)
- **Decisiones:**
  - Resend es opcional: nunca es requisito para que el interesado vea el toast ni para que el formulario se limpie.
  - El resultado del correo no se comunica al interesado como error.
- **Reglas aplicables:** RN-02, RN-10, RN-11, RN-12, RN-13.
- **Resultado observable:** cuando hay clave y el envío funciona, el interesado recibe un correo de confirmación; en cualquier otro caso, solo ve el toast.
- **Fallo o cancelación:** con clave ausente o con fallo de envío, el flujo del usuario termina igual: toast, limpieza y sin bloqueo.

## Rules, exclusions, and acceptance criteria

### Reglas del negocio

| ID | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-01 | El interesado envía el formulario con el campo nombre completo vacío. | El producto muestra un mensaje claro junto al campo y no envía. | Sin nombre no se puede contactar a la persona. | P-01, P-02 |
| RN-02 | El interesado envía el formulario con el correo vacío o con formato inválido. | El producto exige un formato válido con una sola "@" y dominio con punto; si no, muestra un mensaje junto al campo y no envía. | El correo es la vía de confirmación y de contacto. | P-01, P-02, P-04 |
| RN-03 | El interesado envía el formulario con el teléfono vacío o con formato inválido. | El producto acepta solo dígitos y exactamente 9 o 10 dígitos; cualquier otro carácter o longitud produce un mensaje junto al campo y no envía. | El PDF pide caracteres permitidos y una cantidad razonable de dígitos; 9 y 10 cubren fijo y celular de Ecuador y dan un criterio comprobable. | P-01, P-02 |
| RN-04 | El interesado envía el formulario sin programa elegido o con un valor fuera de la lista fija. | El producto exige un programa de la lista de tres y no envía con el selector vacío o con un valor ajeno. | La solicitud debe indicar de qué programa se pide información. | P-01, P-02 |
| RN-05 | El interesado deja el campo mensaje vacío. | El producto acepta el envío sin mensaje y no muestra error. | El mensaje es opcional por decisión de la estudiante. | P-01, P-02 |
| RN-06 | El interesado elige un programa. | El producto admite un solo programa por solicitud; el selector es de selección única. | Una solicitud corresponde a un programa, para que la asesora sepa qué responder. | P-01, P-02 |
| RN-07 | El interesado envía el formulario con la casilla de consentimiento LOPDP sin marcar. | El producto muestra el error junto a la casilla y no envía; la casilla nunca aparece premarcada. | El tratamiento de datos personales exige consentimiento explícito y no inducido. | P-01, P-02 |
| RN-08 | El interesado hace doble clic en el botón de envío o lo pulsa varias veces durante la simulación. | El producto bloquea el botón mientras dura el estado "enviando" y produce un solo envío. | Evita confirmaciones y correos duplicados. | P-01, P-03 |
| RN-09 | Una solicitud termina con éxito. | El producto limpia los cinco campos y desmarca la casilla de consentimiento, y habilita de nuevo el botón. | Deja el formulario listo para una nueva solicitud sin datos residuales. | P-01, P-03 |
| RN-10 | En cualquier momento del recorrido. | El producto no persiste ningún dato: no hay backend, ni base de datos, ni almacenamiento local, ni registro histórico. | El alcance de la v1 es un frontend con envío simulado. | P-01, P-02, P-03, P-04 |
| RN-11 | Existe clave de Resend configurada y el envío del correo de confirmación se completa. | El producto envía el correo al interesado y el flujo del usuario continúa igual: toast y limpieza. | El correo de confirmación es un PLUS de valor para el interesado. | P-01, P-04 |
| RN-12 | No existe clave de Resend configurada. | El producto omite el correo de confirmación, no muestra error y el flujo del usuario continúa igual: toast y limpieza. | El PLUS opcional no puede impedir el uso del formulario. | P-01, P-04 |
| RN-13 | Existe clave de Resend y el envío del correo falla. | El producto registra el fallo, no muestra error al interesado y el flujo del usuario continúa igual: toast y limpieza. | Un fallo de un servicio externo no debe romper el recorrido principal. | P-01, P-04 |
| RN-14 | El interesado llega al formulario desde el botón de una tarjeta de programa. | El producto abre el selector con ese programa preseleccionado y permite cambiarlo. | Ahorra un paso y mantiene el contexto de la tarjeta. | P-01, P-02, P-06 |

### Datos necesarios

| Dato | Quién lo aporta | Obligatoriedad | Valores permitidos | Quién lo ve o modifica | Qué ocurre si falta |
|---|---|---|---|---|---|
| Nombre completo | Interesado, al escribir en el campo. | Obligatorio | Texto libre no vacío. | Solo lo ve y lo modifica el interesado en el navegador; no se envía a ningún servidor. | Mensaje de error junto al campo; el envío no continúa (RN-01). |
| Correo electrónico | Interesado, al escribir en el campo. | Obligatorio | Formato de correo con una sola "@" y dominio con punto. | Solo lo ve y lo modifica el interesado; se usa además como destinatario del correo opcional de Resend. | Mensaje de error junto al campo; el envío no continúa (RN-02). |
| Número de teléfono | Interesado, al escribir en el campo. | Obligatorio | Solo dígitos; exactamente 9 o 10 dígitos. | Solo lo ve y lo modifica el interesado. | Mensaje de error junto al campo; el envío no continúa (RN-03). |
| Programa de interés | Interesado, al elegir en el desplegable, o el producto al preseleccionarlo desde una tarjeta. | Obligatorio | Uno de los tres valores de la lista fija (RN-C01 de `spec-landing-oferta-academica`). | Solo lo ve y lo modifica el interesado. | Mensaje de error junto al selector; el envío no continúa (RN-04). |
| Mensaje | Interesado, al escribir en el área de texto. | Opcional | Texto libre, incluido vacío. | Solo lo ve y lo modifica el interesado. | No ocurre nada: el envío continúa (RN-05). |
| Consentimiento LOPDP | Interesado, al marcar la casilla. | Obligatorio | Casilla marcada o desmarcada; nunca premarcada. | Solo lo ve y lo modifica el interesado. | Mensaje de error junto a la casilla; el envío no continúa (RN-07). |

Aclaración: los seis datos anteriores existen únicamente en la memoria del navegador durante la sesión de la página. Ningún dato se conserva; al limpiar el formulario o cerrar la página desaparecen (RN-10).

### Validaciones y mensajes

| Campo | Condición que se comprueba | Qué ve el usuario | Puede corregir y reintentar |
|---|---|---|---|
| Nombre completo | Que el campo no esté vacío ni contenga solo espacios. | "Ingresa tu nombre completo." junto al campo, con el borde en estado de error. | Sí: corrige y vuelve a enviar. |
| Correo electrónico | Que no esté vacío y que cumpla el formato con una sola "@" y dominio con punto. | "Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com." | Sí. |
| Número de teléfono | Que contenga solo dígitos y tenga exactamente 9 o 10 dígitos. | "El teléfono debe tener solo números, con 9 o 10 dígitos." | Sí. |
| Programa de interés | Que haya un programa elegido de la lista de tres. | "Selecciona el programa que te interesa." | Sí, eligiendo en el desplegable. |
| Mensaje | Ninguna: es opcional. | No muestra mensaje de validación. | No aplica. |
| Consentimiento LOPDP | Que la casilla esté marcada. | "Debes aceptar el tratamiento de tus datos personales para enviar la solicitud." junto a la casilla. | Sí, marcando la casilla. |

Los mensajes aparecen en español, junto al campo afectado, y se muestran todos los errores simultáneos en una misma validación.

### Estados del formulario

| Estado | Cómo se entra | Qué ve el usuario | Qué cambia | Cómo se sale |
|---|---|---|---|---|
| Vacío o con datos | Al abrir la página o mientras se escriben datos. | Los cinco campos (vacíos o con lo escrito), la casilla de consentimiento desmarcada y el botón de envío habilitado. | Nada; es el estado de reposo. | Al enviar pasa a "en validación"; al abandonar la página el estado desaparece. |
| En validación | Al activar el botón de envío. | El formulario tal como está; la comprobación es inmediata. | Nada visible de forma relevante. | Pasa a "error de validación" o a "enviando". |
| Enviando | Cuando la validación fue correcta. | Señal de carga y botón de envío bloqueado, sin posibilidad de un segundo clic. | El botón queda deshabilitado durante aproximadamente 1.5 s. | Al terminar la simulación pasa a "envío exitoso". Es un estado temporal, no un estado del producto. |
| Error de validación | Cuando al menos una comprobación falla. | Mensajes claros junto a los campos afectados y el botón habilitado de nuevo. | Se conserva lo escrito para corregir; no se limpia nada. | Al corregir y enviar de nuevo; o al abandonar la página. |
| Envío exitoso | Al terminar la simulación con validación correcta. | El toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". | Se limpian los cinco campos, se desmarca el consentimiento y se habilita el botón. | Al desaparecer el toast queda de nuevo en "vacío"; la duración del toast está pendiente de decidir (ver supuestos). |

No existe estado de error de envío: el envío es simulado y no hay backend que pueda fallar.

### Cálculos

**No aplica.** En este alcance no hay importes, tasas, impuestos, promedios ni ningún agregado que calcular. El único valor con tratamiento numérico es la cantidad de dígitos del teléfono, que es una validación de formato, no un cálculo de negocio.

### Alternativas, errores y recuperación

- **Falta un campo obligatorio:** el interesado ve el mensaje junto al campo; lo escrito se conserva; corrige y reintenta. Nada permanece fuera del navegador.
- **Correo con formato inválido** (sin "@", con dos "@", sin punto en el dominio): mensaje junto al campo; el interesado corrige y reintenta.
- **Teléfono con letras, símbolos, espacios, guiones o "+":** mensaje junto al campo indicando solo dígitos; el interesado corrige y reintenta.
- **Teléfono con 8 u 11 dígitos:** mismo mensaje de longitud; el interesado corrige y reintenta.
- **Programa sin elegir:** mensaje junto al selector; el interesado elige uno de los tres y reintenta.
- **Consentimiento sin marcar:** mensaje junto a la casilla; el interesado la marca y reintenta.
- **Doble clic o clic repetido en el botón:** el botón ya está bloqueado; solo se produce un envío y un toast.
- **Resend sin clave:** el correo se omite; el interesado ve el toast y el formulario se limpia igual.
- **Resend con fallo:** el fallo se registra; el interesado ve el toast y el formulario se limpia igual, sin ningún mensaje de error.
- **Interesado abandona la página:** no se envía nada, no se muestra toast y no queda ningún dato conservado.
- **Interesado vuelve a la página después de un envío exitoso:** encuentra el formulario vacío, sin programa preseleccionado si entró directo.

### Criterios de aceptación

| ID | Condición inicial | Acción | Resultado esperado | Proceso | Reglas |
|---|---|---|---|---|---|
| CA-01 | Página del formulario abierta. | Observar el formulario. | Se ven exactamente cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) y una casilla de consentimiento LOPDP desmarcada. | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-07 |
| CA-02 | Formulario vacío. | Observar el desplegable de programa. | El selector contiene exactamente tres opciones: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence". | P-01 | RN-04, RN-C01 |
| CA-03 | Formulario con nombre, correo, programa y consentimiento válidos y teléfono de 9 dígitos. | Activar el botón de envío. | El formulario pasa al estado "enviando": aparece la señal de carga y el botón queda bloqueado. | P-01 | RN-08 |
| CA-04 | Formulario válido, en estado "enviando". | Esperar aproximadamente 1.5 s. | Aparece el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". | P-03 | RN-09 |
| CA-05 | Envío exitoso. | Observar el formulario tras el toast. | Los cinco campos están vacíos, la casilla de consentimiento está desmarcada y el botón está habilitado. | P-03 | RN-09 |
| CA-06 | Formulario válido y teléfono con 9 dígitos. | Enviar. | La validación del teléfono pasa y el flujo continúa hacia el envío. | P-02 | RN-03 |
| CA-07 | Formulario válido y teléfono con 10 dígitos. | Enviar. | La validación del teléfono pasa y el flujo continúa hacia el envío. | P-02 | RN-03 |
| CA-08 | Teléfono con 8 dígitos y el resto del formulario válido. | Enviar. | Se muestra el mensaje de longitud junto al teléfono y no se llega al estado "enviando". | P-02 | RN-03 |
| CA-09 | Teléfono con 11 dígitos y el resto del formulario válido. | Enviar. | Se muestra el mensaje de longitud junto al teléfono y no se llega al estado "enviando". | P-02 | RN-03 |
| CA-10 | Teléfono con una letra intercalada y el resto del formulario válido. | Enviar. | Se muestra el mensaje de solo dígitos junto al teléfono y no se llega al estado "enviando". | P-02 | RN-03 |
| CA-11 | Teléfono con "+", espacio o guion y el resto del formulario válido. | Enviar. | Se muestra el mensaje de solo dígitos junto al teléfono y no se llega al estado "enviando". | P-02 | RN-03 |
| CA-12 | Correo sin "@", con dos "@" o con dominio sin punto. | Enviar. | Se muestra el mensaje de correo inválido junto al campo y no se llega al estado "enviando". | P-02 | RN-02 |
| CA-13 | Formulario completo y válido, con la casilla de consentimiento sin marcar. | Enviar. | Se muestra el error junto a la casilla y no se llega al estado "enviando". | P-02 | RN-07 |
| CA-14 | Formulario válido. | Hacer doble clic rápido en el botón de envío. | Se produce un solo envío: un solo toast y una sola limpieza; el botón permanece bloqueado durante la simulación. | P-01, P-03 | RN-08 |
| CA-15 | Clave de Resend configurada y envío del correo correcto. | Enviar un formulario válido. | El interesado recibe el correo de confirmación y además ve el toast y el formulario limpio. | P-04 | RN-11 |
| CA-16 | Sin clave de Resend configurada. | Enviar un formulario válido. | No se envía correo, no aparece ningún error y el interesado ve el toast y el formulario limpio. | P-04 | RN-12 |
| CA-17 | Clave de Resend configurada y servicio devolviendo error. | Enviar un formulario válido. | El fallo se registra, el interesado no ve error alguno y ve el toast y el formulario limpio. | P-04 | RN-13 |
| CA-18 | Un campo obligatorio vacío y el resto válido. | Enviar. | Se muestra el mensaje claro junto al campo vacío, lo escrito se conserva y no se llega al estado "enviando". | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-19 | El interesado llega desde el botón "Solicitar información" de la tarjeta "Data Science". | Observar el selector de programa. | El selector aparece preseleccionado con "Data Science" y el interesado puede cambiarlo. | P-01 | RN-14, RN-C01 |

### Texto de consentimiento LOPDP propuesto

> "Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella."

Notas sobre este texto:

- Adapta el texto vigente a los cinco campos reales del formulario: ya no menciona número de WhatsApp, ciudad, nivel educativo ni "cómo nos conociste", y sí menciona el teléfono y el mensaje.
- **Pendiente de revisión legal.**
- El correo de contacto para ejercer los derechos LOPDP está por definir; el texto lo referencia sin fijarlo.
- La casilla que acompaña a este texto nunca aparece premarcada (RN-07).

## Decisions and open questions

### Decisiones confirmadas

Todas confirmadas por la estudiante el 2026-11-12.

1. El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto.
2. El producto son dos páginas (landing y página de formulario); el formulario tiene cinco campos más el consentimiento LOPDP.
3. El envío es simulado en el frontend, sin backend ni base de datos; no existe persistencia.
4. Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera del alcance de la v1.
5. Resend es la vía del correo de confirmación, como PLUS opcional: sin clave o con fallo, el flujo del usuario continúa igual.
6. Los campos son nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje; son obligatorios los cuatro primeros y el mensaje es opcional.
7. El consentimiento LOPDP es obligatorio en una casilla no premarcada.
8. Los estados del envío son: con datos, en validación, enviando (botón bloqueado) y luego error de validación o envío exitoso; la simulación dura aproximadamente 1.5 s; tras el éxito se muestra un toast y se limpian los cinco campos y el consentimiento; no existe estado de error de envío.
9. La lista de programas es fija, con tres programas y sin pantalla de administración; las etiquetas visibles son las del PDF.
10. El sitio oficial de contenido es https://bootcamps.espol.edu.ec/, con los nombres oficiales "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools".
11. El teléfono acepta solo dígitos y exactamente 9 o 10 dígitos; cualquier otro carácter o longitud produce un error junto al campo.
12. El caso `uc-solicitud-informacion-interesado` fue aprobado explícitamente en la revisión del 2026-11-12 (revisión de la ficha del 2026-11-12T15:42:53.971Z).
13. El caso `uc-landing-oferta-academica` fue aprobado explícitamente en la revisión del 2026-11-12T15:43:14.178Z.

### Supuestos por validar

- Los textos exactos de los mensajes de validación de la tabla "Validaciones y mensajes" son propuestas de redacción; falta confirmación de la estudiante sobre su literalidad.
- Se asume que el toast permanece visible unos segundos y luego desaparece solo; la duración exacta no está confirmada.
- Se asume que el mensaje de confirmación de Resend se envía con el mismo texto del toast; el asunto y el cuerpo no están definidos.
- Se asume que el programa preseleccionado puede cambiarse libremente en el formulario.

### Preguntas abiertas

- ¿Cuál es el correo de contacto para ejercer los derechos LOPDP?
- ¿El texto de consentimiento LOPDP tendrá revisión legal y con qué redacción final?
- ¿Se enlaza la Política de Privacidad desde el formulario?
- ¿Debe el campo mensaje tener un límite de longitud? No se ha fijado ninguno.
- ¿Cuánto tiempo debe permanecer visible el toast de confirmación?