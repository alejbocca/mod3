---
slug: "uc-solicitud-informacion-interesado"
title: "Interesado envía una solicitud de información y recibe confirmación"
description: "El interesado completa y envía el formulario de cinco campos de un programa; el producto guarda la solicitud con estado inicial «nueva» y, solo con la confirmación del servidor, muestra el toast; si el guardado falla muestra un error visible y conserva lo escrito. Como PLUS opcional, el servidor envía tras guardar un correo de confirmación al interesado y un aviso al equipo de ventas."
spec_kind: use-case
status: approved
created_at: "2026-11-05T20:45:58.751Z"
last_updated: "2026-12-04T21:26:05.640Z"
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
- El producto guarda cada solicitud enviada para que el equipo de ventas la consulte (decisión D1, 2026-12-04). El envío ya no es simulado: la confirmación depende de que el guardado se complete.

**Recorrido principal**

1. El interesado abre la página del formulario. Si llegó desde el botón de una tarjeta de programa, el programa de esa tarjeta llega preseleccionado en el selector.
2. El producto muestra los cinco campos del formulario (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) y la casilla de consentimiento LOPDP no premarcada. El formulario muestra además un enlace a la Política de Privacidad (destino pendiente).
3. El interesado completa los campos y envía el formulario.
4. El producto valida los campos obligatorios, el formato del correo, el formato del teléfono y que el consentimiento esté marcado, y comprueba que el mensaje, si existe, no supere 500 palabras. El límite de palabras se comprueba solo al enviar. Si la validación falla, se muestran todos los errores a la vez y el foco salta automáticamente al primer campo con error (en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla).
5. Si la validación pasa, el producto guarda la solicitud con estado inicial «nueva» y muestra un estado de carga mientras dura el guardado. Durante el guardado el formulario sigue visible y se bloquean el botón de envío, los cinco campos y la casilla de consentimiento.
6. Solo cuando el servidor confirma que la solicitud quedó guardada, el producto muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo", que permanece visible 2 segundos y luego desaparece.
7. Tras la confirmación del guardado, el producto limpia los cinco campos y la casilla de consentimiento.
8. Si Resend está configurado, además, una vez guardada la solicitud, el servidor envía dos correos (PLUS opcional): un correo de confirmación al interesado y un correo de aviso aparte al equipo de ventas del bootcamp con los datos de la solicitud (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje). Si no hay clave configurada, el flujo del usuario continúa igual. Los dos correos son independientes y su fallo es silencioso: el interesado no ve ningún error y la solicitud sigue guardada y visible para ventas. Los correos no retrasan el toast ni la limpieza de campos. Cada correo se reintenta una sola vez, de inmediato. Si un correo falla tras su reintento, el fallo queda en el registro del servidor (no en la consola del navegador) y la solicitud sigue guardada y visible para ventas (decisión 7 de la ronda 2).

## Alternatives, failures, and rules

- **Campo obligatorio vacío:** el producto muestra un mensaje claro junto al campo, específico por campo (nombre completo → «Ingresa tu nombre completo»; correo → «Ingresa tu correo electrónico»; teléfono → «Ingresa tu número de teléfono»; programa → «Selecciona un programa»), y el formulario no se envía. Son obligatorios el nombre completo, el correo electrónico, el número de teléfono y el programa de interés; el mensaje es opcional.
- **Correo con formato inválido:** el producto muestra junto al campo el mensaje «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» y el formulario no se envía. Un campo vacío usa el mensaje de campo obligatorio, no este.
- **Teléfono con caracteres no permitidos o con una longitud distinta de 9 o 10 dígitos (solo dígitos, exactamente 9 o 10 dígitos):** el producto muestra junto al campo el mensaje «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones» y el formulario no se envía. Un campo vacío usa el mensaje de campo obligatorio, no este. Un teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza con ese mensaje y el interesado lo corrige; el producto no lo limpia ni normaliza.
- **Consentimiento LOPDP no marcado:** el producto muestra junto a la casilla el error «Debes aceptar la Política de Privacidad para continuar» y el formulario no se envía.
- **Mensaje con más de 500 palabras:** el producto muestra junto al campo el mensaje «El mensaje no puede superar las 500 palabras», el formulario no se envía y se conserva lo escrito; con exactamente 500 palabras es válido. No hay contador de palabras visible mientras se escribe; el límite se comprueba solo al enviar.
- **Varios errores a la vez:** se muestran todos los errores a la vez y el foco salta automáticamente al primer campo con error, en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla.
- **El interesado empieza a corregir un campo con error:** el mensaje de error de ese campo desaparece en cuanto empieza a corregirlo.
- **Falla el guardado (D4, 2026-12-04):** el producto muestra un error visible, el formulario conserva lo que la persona escribió, no se muestra el toast de confirmación y no se envía ningún correo (los correos son posteriores al guardado). El texto del error es «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», se muestra junto al botón de envío, y la espera máxima antes de mostrarlo es de 10 segundos (decisión 6 de la ronda 2). No se distingue la falta de conexión del error del servidor: es un solo mensaje. Si el servidor rechaza la solicitud por no cumplir las reglas de validación, el interesado ve este mismo error (decisión 9).
- **Doble clic en el botón de envío:** durante el guardado el botón, los cinco campos y la casilla de consentimiento permanecen bloqueados y se produce un solo envío. Si la persona reenvía tras un fallo de red o cierra la pestaña durante el guardado, se aceptan los duplicados: cada envío queda en una fila separada y no se detectan ni se fusionan (decisión 8, limitación declarada de la v1; la detección es mejora futura).
- **Resend sin clave configurada:** se omiten el correo de confirmación y el aviso al equipo de ventas, y el flujo del usuario continúa con el toast y la limpieza de campos.
- **Falla el correo de confirmación al interesado:** el interesado no ve ningún error y el flujo no se bloquea; la solicitud ya está guardada.
- **Falla el aviso al equipo de ventas:** el interesado no ve ningún error y el flujo no se bloquea. A diferencia de lo anterior, la solicitud ya está guardada y el equipo de ventas la ve en su lista aunque el aviso falle.
- **Regla:** cada solicitud corresponde a un solo programa.
- **Regla:** los cuatro primeros campos son obligatorios y el mensaje es opcional.
- **Regla:** el consentimiento LOPDP es obligatorio y la casilla no está premarcada.
- **Regla:** el producto guarda cada solicitud enviada con estado inicial «nueva»; el equipo de ventas la consulta en una lista con acceso (caso `uc-asesora-atiende-solicitud-lista`). Además de los cinco campos, se guarda la constancia del consentimiento con su fecha (decisión 10). Los duplicados se aceptan como filas separadas (decisión 8).
- **Regla:** la confirmación es un toast en la misma página, no una pantalla aparte, y solo se muestra cuando el servidor confirma el guardado.
- **Regla:** existe un estado de error de guardado. Los estados del envío son: con datos, en validación, guardando (botón, cinco campos y casilla de consentimiento bloqueados, con el formulario visible) y, al final, error de validación, error de guardado o envío exitoso.
- **Límite:** las métricas en vivo, la asignación de solicitudes a asesoras y las notas quedan fuera del alcance de la v1 y pasan a mejoras futuras. La lista y el cambio de estado de ventas están en el caso de la asesora. Los correos son un PLUS opcional.
- **Regla:** los dos correos (confirmación al interesado y aviso al equipo de ventas) son independientes y se envían tras guardar: si uno falla, el otro se envía igual.
- **Regla:** el toast y la limpieza de campos no esperan a los correos: ocurren cuando el servidor confirma el guardado. Si el guardado falla, no hay toast, el formulario conserva lo escrito y se muestra un error.
- **Regla:** la retención y eliminación de las solicitudes guardadas (D6) se describe en el caso de la asesora; en la v1 solo se usan datos de prueba. El plazo de retención sigue pendiente de validación legal.
- **Regla (decisión 9):** el servidor valida con las mismas reglas que el navegador (RN-01 a RN-07 y RN-15 de la especificación). Si rechaza la solicitud, el interesado ve el mismo error de guardado.
- **Regla (decisión 7):** si falla el guardado no se envía ningún correo (antes era un supuesto; ahora es decisión).
- **Regla (decisión 11):** la eliminación de datos a pedido del titular es un procedimiento manual fuera del producto: el titular escribe al correo de contacto LOPDP y la estudiante elimina o anonimiza el registro. Una función dentro del producto es mejora futura.
- **Limitación declarada de la v1 (decisión 8):** puede haber solicitudes duplicadas de una misma persona; ventas las ve como filas separadas.
- **Regla:** el mensaje es opcional y admite hasta 500 palabras.
- **Regla:** el formulario muestra un enlace a la Política de Privacidad; no se crea una tercera página.
- **Regla:** el mensaje de error de un campo desaparece en cuanto el interesado empieza a corregir ese campo.
- **Regla:** si la validación falla, el foco salta al primer campo con error (en el orden del formulario) y todos los errores se muestran a la vez.
- **Regla:** el producto no limpia ni normaliza el teléfono: lo que no sea dígitos se rechaza.

## Observable outcome and acceptance criteria

**Resultado observable**

- El interesado ve el toast de confirmación en la misma página.
- Los cinco campos y la casilla de consentimiento quedan limpios y desmarcados, listos para una nueva solicitud.
- La solicitud queda guardada con estado «nueva» y es visible para el equipo de ventas en su lista.
- Si el guardado falla, el interesado ve un error y el formulario conserva lo escrito; no hay toast.
- Si Resend está configurado y los envíos se completan, el interesado recibe el correo de confirmación y el equipo de ventas recibe el correo de aviso con los datos de la solicitud.

**Criterios de aceptación**

1. La página del formulario muestra exactamente cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) más la casilla de consentimiento LOPDP no premarcada.
2. Con los cuatro campos obligatorios completos, formatos válidos y consentimiento marcado, al enviar se muestra el estado de carga mientras se guarda, el formulario sigue visible y quedan bloqueados el botón de envío, los cinco campos y la casilla de consentimiento.
3. Cuando el servidor confirma el guardado se muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo"; sin confirmación del servidor no se muestra.
4. Tras el éxito, los cinco campos quedan vacíos y la casilla de consentimiento queda desmarcada.
5. Si falta un campo obligatorio, o el correo o el teléfono tienen formato inválido, se muestra el mensaje de error junto al campo y no se llega al estado de envío.
6. Si el consentimiento no está marcado, se muestra el error y no se llega al estado de envío.
7. Un doble clic en el botón de envío no produce más de un envío; durante el guardado permanecen bloqueados el botón, los cinco campos y la casilla de consentimiento.
8. Si el interesado llega desde la tarjeta de un programa, el selector de programa aparece preseleccionado con ese programa.
9. Criterio del PLUS opcional: con Resend sin clave configurada o con un fallo de envío del correo de confirmación o del aviso al equipo de ventas, el toast y la limpieza de campos ocurren igual (tras el guardado) y el interesado no ve ningún error.
10. Con Resend configurado y una solicitud guardada, el equipo de ventas recibe un correo de aviso aparte con nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje.
11. Si el aviso al equipo de ventas falla, el interesado ve el toast y el formulario limpio, no aparece ningún error y la solicitud sigue guardada y visible en la lista de ventas.
12. Si el correo de confirmación al interesado falla, el interesado ve el toast y el formulario limpio y no aparece ningún error.
13. Si falla el envío de uno de los dos correos, el otro correo se envía igual.
14. Aunque los correos tarden o fallen, el toast y la limpieza de campos aparecen cuando el servidor confirma el guardado, sin esperar a los correos.
15. Si el mensaje tiene exactamente 500 palabras y el resto es válido, la validación pasa y el flujo continúa.
16. Si el mensaje supera 500 palabras, se muestra el error junto al campo, no se llega al estado de envío y se conserva lo escrito.
17. Tras aparecer, el toast permanece visible 2 segundos y luego desaparece.
18. El formulario muestra un enlace a la Política de Privacidad.
19. El mensaje de error de un campo desaparece en cuanto el interesado empieza a corregir ese campo.
20. Si la validación falla, se muestran todos los errores a la vez y el foco salta automáticamente al primer campo con error, en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla.
21. Un campo obligatorio vacío muestra su mensaje específico: nombre completo → «Ingresa tu nombre completo»; correo → «Ingresa tu correo electrónico»; teléfono → «Ingresa tu número de teléfono»; programa → «Selecciona un programa».
22. Un teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza con el mensaje de error y no se limpia ni se normaliza.
23. Un correo con formato inválido muestra «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» y un teléfono con formato inválido muestra «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones»; un campo vacío muestra el mensaje del criterio 21, no estos.
24. Con el consentimiento sin marcar se muestra junto a la casilla «Debes aceptar la Política de Privacidad para continuar».
25. Con un mensaje de más de 500 palabras se muestra «El mensaje no puede superar las 500 palabras»; no hay contador de palabras visible mientras se escribe y el límite se comprueba solo al enviar.
26. Si el guardado falla, se muestra un error visible, el formulario conserva lo escrito, no se muestra el toast y no se envía ningún correo.
27. Tras un envío exitoso, la solicitud existe con estado «nueva» y es visible para ventas, también tras recargar la página de ventas.
28. El error de guardado dice «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», aparece junto al botón de envío y el formulario conserva lo escrito.
29. Si el guardado no se confirma en 10 segundos, se muestra el error de guardado (criterio 28) y no el toast.
30. Si el servidor rechaza la solicitud por no cumplir las reglas de validación, el interesado ve el mismo error de guardado y no el toast.
31. Con un envío exitoso queda guardada la constancia del consentimiento con su fecha, junto a la solicitud.
32. Dos envíos con los mismos datos quedan como dos filas separadas en la lista de ventas; no se detectan duplicados.
33. Si el guardado falla, no se envía ningún correo; si el guardado funciona y un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible para ventas.

## Decisions and open questions

**Confirmado por la estudiante (2026-12-04)**

1. D1: la v1 guarda las solicitudes y el equipo de ventas las lista. Supera la decisión 2026-11-12 nº 2 (sin backend ni base de datos) y la 2026-12-02 nº 6.
2. D2: el acceso de ventas es con login y cuentas de rol «ventas».
3. D3: la asesora ve la lista y marca cada solicitud como «nueva» o «atendida», sin asignación ni notas. El caso B original sigue reemplazado; su versión reducida es el caso `uc-asesora-atiende-solicitud-lista`. El caso C (métricas) sigue fuera.
4. D4: si falla el guardado se muestra un error visible, el formulario conserva lo escrito y el toast solo aparece con la confirmación del servidor. Supera «no existe estado de error de envío».
5. D5: los dos correos siguen como PLUS opcional con fallo silencioso, enviados por el servidor tras guardar; el aviso ya no se pierde porque la solicitud queda guardada. Supera la parte de la decisión 2026-12-02 que decía que el equipo no recibe la solicitud si el aviso falla y la que registraba el fallo en la consola del navegador.
6. D6: solo datos de prueba. El plazo de retención está pendiente de validación legal y es obligatorio antes de usar datos reales. Se conserva solo el tiempo necesario para atender y luego se elimina o anonimiza, con revisión periódica. Los pedidos de eliminación de titulares se atienden; el procedimiento manual fuera de la v1 es una propuesta POR CONFIRMAR por la estudiante.
7. Son tres pantallas: landing, formulario y acceso/lista de ventas. Supera «el producto son dos páginas».

**Confirmado por la estudiante (2026-12-04, ronda 2)**

1. Acceso de ventas por una dirección propia, sin enlace en la landing (la landing no cambia).
2. Las cuentas de ventas las crea la estudiante; sin autoservicio ni gestión de usuarios (mejora futura).
3. Sin recuperación automática de contraseña; la estudiante la restablece a mano. La sesión vence y pide iniciar sesión de nuevo; el tiempo de vencimiento estaba por definir (vencimiento definido en la ronda 3: 8 horas desde el inicio de sesión).
4. El estado es reversible: cualquier cuenta de ventas marca «atendida» y puede volver a «nueva»; sin historial de quién ni cuándo.
5. La lista muestra fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba; filtro por estado (todas, nuevas, atendidas); sin filtro por programa. Detalle en el caso de la asesora.
6. Error de guardado: «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», junto al botón, sin borrar lo escrito; espera máxima de 10 segundos. Resuelve la pregunta abierta 2 de la ronda 1.
7. Si falla el guardado no se envía ningún correo (el supuesto pasa a decisión). Si el guardado funciona y un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible. Resuelve la pregunta 3.
8. Duplicados aceptados en la v1, en filas separadas; limitación declarada; la detección es mejora futura. Resuelve la pregunta 4.
9. El servidor valida con las mismas reglas RN-01 a RN-07 y RN-15; si rechaza, el interesado ve el mismo error de guardado. Resuelve la pregunta 5.
10. Se guarda la constancia del consentimiento con fecha. El texto de consentimiento se amplía para avisar del almacenamiento (propuesta POR CONFIRMAR, más abajo); su revisión legal es requisito antes de datos reales. Resuelve la pregunta 1.
11. Eliminación a pedido del titular: procedimiento manual fuera del producto (el titular escribe al correo LOPDP y la estudiante elimina o anonimiza); la función en el producto es mejora futura. La propuesta de la ronda 1 queda confirmada.

**Superadas por 2026-12-04 (se conservan como historial)**

- 2026-11-12 nº 2 (dos páginas; envío simulado sin backend ni base de datos), nº 3 (casos B y C fuera; B vuelve reducido), nº 6 (no existe estado de error de envío; simulación de 1.5 s).
- 2026-12-02 nº 2 y 7 (fallo silencioso: se mantiene; «no recibe esa solicitud» y consola del navegador: superados), nº 6 (el producto sigue sin persistir datos), nº 9 (el toast ya no ocurre al terminar la simulación sino con la confirmación del guardado) y nº 12 (sin revisión legal del texto de consentimiento: ver preguntas abiertas).
- 2026-12-03 nº 1 (la simulación de ~1.5 s se lee ahora como «durante el guardado»).
- 2026-12-04 ronda 2: el supuesto «si falla el guardado no se envían correos» pasa a decisión 7; el «por definir» del reintento y del rastro de un correo fallido queda resuelto (reintento una vez; fallo en el registro del servidor); la nota «el texto de consentimiento no tendrá revisión legal» (2026-12-02 nº 12) queda superada por la decisión 10: la revisión legal es requisito antes de datos reales.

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

**Confirmado por la estudiante (2026-12-02)**

1. Además del correo de confirmación al interesado, el producto envía un correo de aviso aparte al equipo de ventas del bootcamp con los datos de la solicitud. Reemplaza la exclusión anterior de «cualquier aviso interno».
2. El aviso es un PLUS opcional con fallo silencioso, igual que el correo al interesado; si falla, el equipo de ventas no recibe esa solicitud.
3. El destinatario es el correo del equipo de ventas del bootcamp; para efectos de test, su dirección es `alejandrabocca@gmail.com` (valor de prueba, no definitiva de producción).
4. El texto de consentimiento LOPDP no cambia: su finalidad ya cubre el envío de los datos al equipo de ventas.
5. Si falla el envío de cualquiera de los dos correos (el aviso al equipo de ventas o la confirmación al interesado), el producto lo reintenta una sola vez, de inmediato.
6. El registro de solicitudes en una base de datos no entra en la v1: el producto sigue sin persistir datos y ese registro pasa a mejoras futuras.
7. Corrección posterior de la estudiante (2026-12-02): el correo de confirmación al interesado también se reintenta una sola vez; esto reemplaza la decisión 5 original, que decía que no se reintentaba. "Guardar la novedad" significa registrar el fallo en la consola del navegador, no persistir datos.
8. Los dos correos son independientes: si uno falla, aun tras el reintento, el otro se envía igual.
9. El toast y la limpieza no esperan a los correos ni a sus reintentos; ocurren al terminar la simulación de aproximadamente 1.5 s.
10. El toast permanece visible 2 segundos y luego desaparece.
11. Para efectos de pruebas, el correo de contacto para ejercer los derechos LOPDP es `alejandrabocca@gmail.com` (valor de prueba).
12. El texto de consentimiento no tendrá revisión legal: «no es necesario», por decisión de la estudiante.
13. La Política de Privacidad se enlaza desde el formulario; su destino queda pendiente. No se crea una tercera página: el producto sigue siendo dos páginas.
14. El mensaje tiene un límite de 500 palabras: si lo supera al enviar, se muestra un error junto al campo, el formulario no se envía, se conserva lo escrito, el error se muestra junto a los demás errores y la persona puede corregir y reintentar. Con 500 palabras exactas es válido, con 501 es inválido y el mensaje vacío sigue siendo válido.

**Confirmado por la estudiante (2026-12-03)**

1. Durante la simulación de ~1.5 s el formulario sigue visible y se bloquean el botón de envío, los cinco campos y la casilla de consentimiento (no solo el botón).
2. El mensaje de error de un campo desaparece en cuanto el interesado empieza a corregir ese campo.
3. Si la validación falla, el foco salta automáticamente al primer campo con error (en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla). Todos los errores se muestran a la vez, como ya dice el caso.
4. Mensajes de campo obligatorio vacío, específicos por campo: nombre completo → «Ingresa tu nombre completo»; correo → «Ingresa tu correo electrónico»; teléfono → «Ingresa tu número de teléfono»; programa → «Selecciona un programa».
5. El teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza con el mensaje de error y el interesado lo corrige; el producto no lo limpia ni normaliza.
6. Textos de error de formato: correo inválido → «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com»; teléfono inválido → «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones». Un campo vacío usa el mensaje de la decisión 4, no estos.
7. Consentimiento sin marcar → error junto a la casilla: «Debes aceptar la Política de Privacidad para continuar».
8. Mensaje de más de 500 palabras → «El mensaje no puede superar las 500 palabras». No hay contador de palabras visible mientras se escribe; el límite se comprueba solo al enviar, igual que en el caso aprobado.

**Texto de consentimiento LOPDP (sin revisión legal, por decisión de la estudiante (2026-12-02))**

Texto alineado a los cinco campos del formulario:

"Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella."

Este es el texto aprobado vigente. Con la decisión 10 (2026-12-04, ronda 2) el texto debe ampliarse para avisar que los datos se guardan, y su revisión legal es requisito antes de usar datos reales (supera «sin revisión legal», 2026-12-02 nº 12). Para efectos de pruebas, el correo de contacto para ejercer los derechos es `alejandrabocca@gmail.com` (valor de prueba).

**Propuesta de ampliación del texto de consentimiento (POR CONFIRMAR por la estudiante; no es texto aprobado)**

"… con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. Entiendo que mis datos se guardan para gestionar mi solicitud. …" (el resto del texto aprobado se mantiene). La redacción final y su revisión legal están pendientes; el plazo de conservación no se menciona hasta que se defina.

**Supuesto por validar**

- Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio oficial dentro del contenido de cada tarjeta; falta confirmación de la estudiante.
- Se asume que una palabra es una secuencia de caracteres separada por espacios; la forma de contarlas no está confirmada.

**Preguntas abiertas**

- ¿A qué dirección o página apunta el enlace a la Política de Privacidad?
- Resueltas el 2026-12-04 (ronda 2): consentimiento guardado (decisión 10), texto y tiempo del error (6), correos si falla el guardado (7), duplicados (8) y validación del servidor (9). Se conserva el historial arriba.
- Siguen abiertas:
  1. Plazo de retención de las solicitudes (validación legal; obligatorio antes de datos reales).
  2. ¿Se confirma con el docente que el backend entra en la consigna?
  3. Redacción final del texto de consentimiento ampliado y su revisión legal.
  4. Destino de la Política de Privacidad, asunto y cuerpo de los correos y direcciones definitivas.
