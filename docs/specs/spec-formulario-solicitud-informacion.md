---
slug: "spec-formulario-solicitud-informacion"
title: "Proceso de solicitud de información y confirmación en pantalla"
description: "Especificación funcional de la creación de la solicitud: formulario de cinco campos con consentimiento LOPDP, validación, guardado con estado inicial «nueva», toast solo con confirmación del servidor, error visible si falla el guardado, y dos correos opcionales por Resend enviados por el servidor tras guardar con fallo silencioso."
spec_kind: spec
status: approved
created_at: "2026-11-12T16:00:58.249Z"
last_updated: "2026-12-04T21:26:07.269Z"
source_use_cases:
  - uc-solicitud-informacion-interesado
related_specs:
  - slug: spec-landing-oferta-academica
    relationship: depends-on
  - slug: spec-ventas-lista-solicitudes
    relationship: required-by
---
## Upstream use cases and scope

### Fuente

- Caso de uso origen: `uc-solicitud-informacion-interesado` — "Interesado envía una solicitud de información y recibe confirmación", estado `needs-decision` desde el 2026-12-04 (reedición por D1 a D6); la aprobación vigente de la estudiante era la revisión 2026-12-03T14:02:36.972Z y debe repetirse sobre la nueva revisión.
- Para las reglas compartidas se toma como referencia `uc-landing-oferta-academica` — "Visitante consulta la oferta académica y solicita información", estado `approved` desde el 2026-11-12, revisión 2026-11-12T15:43:14.178Z.
- La lista fija de programas y su contenido académico se rigen por la especificación `spec-landing-oferta-academica`, regla RN-C01.
- Fuente de contenido académico: https://bootcamps.espol.edu.ec/ (consulta 2026-11-12).

### Alcance

Esta especificación cubre:

- La página del formulario con cinco campos: nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje.
- La casilla de consentimiento LOPDP, obligatoria y no premarcada.
- Un enlace a la Política de Privacidad visible en el formulario; su destino está pendiente de definir (ver preguntas abiertas). No se crea una página adicional para ella.
- La validación en el navegador de los campos y del consentimiento, y la misma validación en el servidor con las reglas RN-01 a RN-07 y RN-15 (decisión 47).
- El guardado de la solicitud con estado inicial «nueva» (D1), con el formulario visible y el botón de envío, los cinco campos y la casilla de consentimiento bloqueados mientras dura el guardado; toast de confirmación solo cuando el servidor confirma el guardado y limpieza de los cinco campos y del consentimiento (D4).
- El error visible cuando el guardado falla: el formulario conserva lo escrito y no se muestra el toast (D4). El texto es «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», se muestra junto al botón de envío y la espera máxima es de 10 segundos (decisión 44).
- La constancia del consentimiento con su fecha, guardada junto a la solicitud (decisión 48).
- Dos correos mediante Resend como PLUS opcional, enviados por el servidor tras guardar (D5), con fallo silencioso, que nunca bloquean ni retrasan el flujo del usuario: el correo de confirmación al interesado y un aviso aparte al equipo de ventas del bootcamp con nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje. La dirección del equipo de ventas es, por ahora, una dirección de prueba (D21); no se afirma como definitiva.
- El fallo silencioso de los correos: la solicitud ya está guardada y visible para ventas. Si un correo falla tras su reintento, el fallo queda en el registro del servidor (decisión 45).
- La preselección del programa cuando el interesado llega desde el botón de una tarjeta de la landing.

### Exclusiones explícitas

Quedan fuera de esta especificación y de la v1:

- La lista de ventas, el acceso con cuentas de rol «ventas», el cambio de estado «nueva»/«atendida» y la retención y eliminación de solicitudes: se definen en `uc-asesora-atiende-solicitud-lista` y su especificación `spec-ventas-lista-solicitudes`. Esta especificación solo define la creación de la solicitud con estado inicial «nueva».
- La asignación de solicitudes, las notas y los recordatorios (D3).
- Las métricas de captación en vivo y cualquier panel analítico (caso C).
- La detección de solicitudes duplicadas y la función de eliminación por titular dentro del producto (mejoras futuras, decisiones 46 y 49).
- El aviso por WhatsApp, tanto al interesado como al equipo.
- Cualquier aviso interno distinto del correo de aviso al equipo de ventas (PLUS opcional) descrito en el alcance.
- La autenticación, el inicio de sesión y los roles: pertenecen al caso de la asesora, no al formulario.
- La administración de programas: la lista es fija y no existe pantalla de administración.
- La exportación de datos en cualquier formato (CSV, Excel u otro).
- La publicación de duración, precio o fechas de cohorte dentro del formulario.
- Un contador de palabras visible mientras se escribe el mensaje: el límite de 500 palabras se comprueba solo al enviar.
- La limpieza o normalización del teléfono: el producto rechaza lo que no sea dígitos y no lo corrige por el interesado.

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
  7. Si la validación es correcta, el producto entra en el estado "guardando": muestra la señal de carga, mantiene el formulario visible, bloquea el botón de envío, los cinco campos y la casilla de consentimiento y guarda la solicitud con estado inicial «nueva». (producto)
  8. Si el servidor confirma el guardado, el producto confirma y limpia el formulario (ver P-03), sin esperar a los correos. (producto)
  9. De forma opcional y aparte, tras guardar, el servidor inicia los dos correos de Resend si hay clave configurada: la confirmación al interesado y el aviso al equipo de ventas (ver P-04). (producto)
  10. Si el guardado falla, el producto muestra un error visible, conserva lo escrito, no muestra el toast y no envía correos (ver P-03, rama de error). (producto)
- **Decisiones:**
  - Si la validación falla, el flujo se detiene en el paso 6 y deriva a P-02, rama de error: no se llega al estado "guardando".
  - El envío de los correos ocurre tras guardar, no condiciona lo que ve el interesado: se decide en P-04 y su fallo no altera el flujo del usuario.
  - El interesado puede abandonar la página antes de enviar sin que quede registro. Si la cierra durante el guardado, el resultado es incierto: puede haberse guardado sin que vea el toast; si reenvía, se aceptan los duplicados como filas separadas (RN-21).
- **Reglas aplicables:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-15, RN-16, RN-17, RN-18, RN-19, RN-20, RN-21, RN-22, RN-C01.
- **Resultado observable:** la solicitud queda guardada con estado «nueva»; el interesado ve el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" y el formulario queda vacío con la casilla de consentimiento desmarcada.
- **Fallo o cancelación:** si el interesado abandona la página antes de enviar, no existe registro alguno y al volver el formulario aparece vacío. Si el guardado falla, existe el estado de error de guardado (P-03).

#### P-02 Validar el formulario

- **Identificador:** P-02.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** producto (validación automática); el interesado corrige.
- **Inicio / disparador:** el interesado activa el botón de envío.
- **Condiciones previas:** el formulario está visible con los cinco campos y la casilla de consentimiento.
- **Datos de entrada:** el contenido actual de los cinco campos y el estado de la casilla de consentimiento.
- **Pasos:**
  1. El producto comprueba que nombre completo, correo electrónico, número de teléfono y programa de interés no estén vacíos. (producto)
  2. El producto comprueba el formato del correo: una sola "@" y dominio con punto. (producto)
  3. El producto comprueba el teléfono: solo dígitos y exactamente 9 o 10 dígitos; no lo limpia ni normaliza. (producto)
  4. El producto comprueba que el programa elegido pertenezca a la lista fija de tres. (producto)
  5. El producto comprueba que la casilla de consentimiento esté marcada. (producto)
  6. El producto comprueba que el mensaje, si existe, no supere 500 palabras. El límite se comprueba solo al enviar. (producto)
  7. Si hay uno o varios errores, el producto muestra el mensaje correspondiente junto a cada campo afectado, mueve el foco al primer campo con error (en el orden del formulario; si el único error es el consentimiento, a la casilla) y no envía. (producto)
  8. El interesado corrige lo indicado; el mensaje de error de cada campo desaparece en cuanto el interesado empieza a corregir ese campo. Luego vuelve a activar el botón de envío. (usuario)
  9. Si todo es correcto, el producto continúa en P-01, paso 7. (producto)
- **Decisiones:**
  - Los errores de varios campos se muestran a la vez, cada uno junto a su campo.
  - La validación en el navegador es inmediata. El servidor valida de nuevo con las mismas reglas RN-01 a RN-07 y RN-15 (RN-20); si rechaza, el interesado ve el error de guardado (P-03).
  - El mensaje (campo opcional) no se valida por contenido; se acepta vacío o con texto de hasta 500 palabras (RN-15). Con exactamente 500 palabras es válido; con 501 es inválido.
  - Un campo vacío muestra su mensaje de campo obligatorio específico, no el de formato.
- **Reglas aplicables:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-15, RN-16, RN-17, RN-18, RN-C01.
- **Resultado observable:** o bien el formulario muestra mensajes claros junto a los campos con error, con el foco en el primero, o bien el envío continúa.
- **Fallo o cancelación:** si el interesado deja de corregir y abandona la página, no se envía nada y no se guarda nada.

#### P-03 Confirmar el guardado y limpiar el formulario

- **Identificador:** P-03.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** producto; el interesado observa la confirmación.
- **Inicio / disparador:** el servidor responde al guardado posterior a una validación correcta.
- **Condiciones previas:** el formulario pasó la validación y el estado "guardando" está activo.
- **Datos de entrada:** ninguno nuevo; se usa el resultado del guardado (confirmado o fallido).
- **Pasos:**
  1. Si el servidor confirma el guardado, el producto muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". (producto)
  2. El producto limpia los cinco campos del formulario. (producto)
  3. El producto desmarca la casilla de consentimiento. (producto)
  4. El producto devuelve a su estado habilitado el botón de envío, los cinco campos y la casilla de consentimiento. (producto)
  5. El interesado puede iniciar una nueva solicitud desde cero. (usuario)
  6. Rama de error: si el guardado falla, el producto muestra un error visible, conserva lo escrito, habilita de nuevo el botón, los campos y la casilla, no muestra el toast y no envía correos. (producto)
- **Decisiones:**
  - El toast aparece en la misma página; no se navega a una pantalla de agradecimiento.
  - La limpieza es total: ni siquiera el programa preseleccionado se conserva.
  - El toast y la limpieza ocurren solo con la confirmación del servidor y no esperan a los correos de P-04 (RN-11). El error de guardado dice «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», aparece junto al botón de envío y se muestra si el servidor no confirma en 10 segundos o si rechaza la solicitud (RN-19, RN-20).
- **Reglas aplicables:** RN-08, RN-09, RN-10, RN-11, RN-19, RN-20.
- **Resultado observable:** con guardado confirmado, toast visible y formulario vacío, incluida la casilla de consentimiento desmarcada; con guardado fallido, error visible y formulario con lo escrito.
- **Fallo o cancelación:** si el interesado cierra la página durante el guardado, no ve el toast y el resultado es incierto; un reenvío posterior puede producir un duplicado, que se acepta (RN-21).

#### P-04 Enviar correos de confirmación y de aviso (PLUS opcional)

- **Identificador:** P-04.
- **Caso relacionado:** `uc-solicitud-informacion-interesado`.
- **Actor:** servidor del producto (integración con Resend); el interesado es el destinatario de la confirmación y el equipo de ventas es el destinatario del aviso.
- **Inicio / disparador:** la solicitud quedó guardada.
- **Condiciones previas:** el correo electrónico del interesado es válido según RN-02.
- **Datos de entrada:** para la confirmación, el correo electrónico y el nombre completo del interesado y el programa elegido; para el aviso, nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje.
- **Pasos:**
  1. El producto comprueba si existe una clave de Resend configurada. (producto)
  2. Si no existe clave, el producto omite ambos correos y deja que el flujo del usuario continúe igual. (producto)
  3. Si existe clave, el servidor solicita el envío del correo de confirmación al interesado y, de forma independiente, el envío del aviso al equipo de ventas. (producto)
  4. Si un envío se completa, el interesado recibe la confirmación además del toast en pantalla y el equipo de ventas recibe el aviso con los datos de la solicitud. (producto)
  5. Si el envío de cualquiera de los dos correos falla, el fallo es silencioso: el interesado no ve error, el otro correo se envía igual y la solicitud sigue guardada y visible para ventas. Cada correo se reintenta una sola vez; si falla tras el reintento, el fallo queda en el registro del servidor. (producto)
- **Decisiones:**
  - Resend es opcional: nunca es requisito para que el interesado vea el toast ni para que el formulario se limpie.
  - Los dos correos son independientes: que uno falle, aun tras el reintento, no impide que el otro se envíe.
  - Los correos corren aparte y nunca retrasan el toast ni la limpieza.
  - El resultado de los correos no se comunica al interesado como error.
  - Si el aviso falla, el equipo de ventas igual ve la solicitud en su lista, porque quedó guardada.
  - Si el guardado falla, no se envía ningún correo (decisión 45; antes era un supuesto).
  - La dirección del equipo de ventas que recibe el aviso es, por ahora, una dirección de prueba (D21); no se afirma como dirección definitiva.
- **Reglas aplicables:** RN-02, RN-10, RN-11, RN-12, RN-13, RN-19.
- **Resultado observable:** cuando hay clave y los envíos funcionan, el interesado recibe un correo de confirmación y el equipo de ventas recibe un aviso; en cualquier otro caso, el interesado solo ve el toast.
- **Fallo o cancelación:** con clave ausente o con fallo de envío, el flujo del usuario termina igual: toast, limpieza y sin bloqueo.

## Rules, exclusions, and acceptance criteria

### Reglas del negocio

| ID | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-01 | El interesado envía el formulario con el campo nombre completo vacío. | El producto muestra el mensaje «Ingresa tu nombre completo» junto al campo y no envía. | Sin nombre no se puede contactar a la persona. | P-01, P-02 |
| RN-02 | El interesado envía el formulario con el correo vacío o con formato inválido. | El producto exige un formato válido con una sola "@" y dominio con punto; si está vacío muestra «Ingresa tu correo electrónico» y si el formato es inválido muestra «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com», siempre junto al campo, y no envía. | El correo es la vía de confirmación y de contacto. | P-01, P-02, P-04 |
| RN-03 | El interesado envía el formulario con el teléfono vacío o con formato inválido. | El producto acepta solo dígitos y exactamente 9 o 10 dígitos; si está vacío muestra «Ingresa tu número de teléfono» y cualquier otro carácter (espacios, guiones, `+`, letras u otro que no sea dígito) o longitud produce «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones», junto al campo, y no envía. El producto no limpia ni normaliza el teléfono. | El PDF pide caracteres permitidos y una cantidad razonable de dígitos; 9 y 10 cubren fijo y celular de Ecuador y dan un criterio comprobable. | P-01, P-02 |
| RN-04 | El interesado envía el formulario sin programa elegido o con un valor fuera de la lista fija. | El producto muestra «Selecciona un programa» junto al selector, exige un programa de la lista de tres y no envía con el selector vacío o con un valor ajeno. | La solicitud debe indicar de qué programa se pide información. | P-01, P-02 |
| RN-05 | El interesado deja el campo mensaje vacío. | El producto acepta el envío sin mensaje y no muestra error. | El mensaje es opcional por decisión de la estudiante. | P-01, P-02 |
| RN-06 | El interesado elige un programa. | El producto admite un solo programa por solicitud; el selector es de selección única. | Una solicitud corresponde a un programa, para que la asesora sepa qué responder. | P-01, P-02 |
| RN-07 | El interesado envía el formulario con la casilla de consentimiento LOPDP sin marcar. | El producto muestra el error «Debes aceptar la Política de Privacidad para continuar» junto a la casilla y no envía; la casilla nunca aparece premarcada. | El tratamiento de datos personales exige consentimiento explícito y no inducido. | P-01, P-02 |
| RN-08 | El interesado hace doble clic en el botón de envío o lo pulsa varias veces durante el guardado. | El producto mantiene el formulario visible y bloquea el botón de envío, los cinco campos y la casilla de consentimiento mientras dura el estado "guardando", y produce un solo envío. | Evita confirmaciones y correos duplicados y que los datos cambien durante el guardado. | P-01, P-03 |
| RN-09 | El servidor confirma el guardado de la solicitud. | El producto muestra el toast, limpia los cinco campos y desmarca la casilla de consentimiento, y habilita de nuevo el botón, los campos y la casilla. Nada de esto ocurre sin la confirmación del servidor. | Deja el formulario listo para una nueva solicitud sin datos residuales. | P-01, P-03 |
| RN-10 | Una solicitud supera la validación y se envía. | El producto guarda la solicitud con estado inicial «nueva» (D1) y la constancia del consentimiento con su fecha (RN-22). Antes del envío o si el interesado abandona la página no se guarda nada. En la v1 solo hay datos de prueba (D6); la retención y la eliminación se rigen por `spec-ventas-lista-solicitudes`. | Las solicitudes deben quedar disponibles para ventas aunque falle el aviso por correo. | P-01, P-02, P-03, P-04 |
| RN-11 | Existe clave de Resend configurada, la solicitud quedó guardada y los envíos de correo se completan. | El servidor envía dos correos: la confirmación al interesado y, aparte, el aviso al equipo de ventas con nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje. Los correos corren aparte: el toast y la limpieza ocurren con la confirmación del guardado y nunca esperan a los correos. Si el guardado falla no se envía ningún correo. | La confirmación es un PLUS de valor para el interesado y el aviso permite al equipo de ventas conocer la solicitud; lo que ve el interesado no debe depender de ellos. | P-01, P-03, P-04 |
| RN-12 | No existe clave de Resend configurada. | El producto omite ambos correos (confirmación y aviso), no muestra error y el flujo del usuario continúa igual: toast y limpieza. | El PLUS opcional no puede impedir el uso del formulario. | P-01, P-04 |
| RN-13 | Existe clave de Resend y el envío de cualquiera de los dos correos falla. | El fallo es silencioso: el producto no muestra error al interesado y el flujo del usuario continúa igual: toast y limpieza. Los dos correos son independientes: el fallo de uno no impide el envío del otro. Si el aviso falla, el equipo de ventas igual ve la solicitud en su lista, porque quedó guardada. Cada correo se reintenta una sola vez; si falla tras el reintento, el fallo queda en el registro del servidor. | Un fallo de un servicio externo no debe romper el recorrido principal ni perder la solicitud. | P-01, P-04 |
| RN-14 | El interesado llega al formulario desde el botón de una tarjeta de programa. | El producto abre el selector con ese programa preseleccionado y permite cambiarlo. | Ahorra un paso y mantiene el contexto de la tarjeta. | P-01, P-02 |
| RN-15 | El interesado envía el formulario con un mensaje de más de 500 palabras. | El producto muestra el mensaje de error «El mensaje no puede superar las 500 palabras» junto al campo, no envía y conserva lo escrito; el error se muestra a la vez que los demás errores y el interesado puede corregir y reintentar. Con exactamente 500 palabras el mensaje es válido; con 501 es inválido. El mensaje vacío sigue siendo válido (RN-05). No hay contador de palabras visible mientras se escribe; el límite se comprueba solo al enviar. | Acota el tamaño del mensaje (decisión de la estudiante). | P-01, P-02 |
| RN-16 | El interesado empieza a corregir un campo que muestra un error. | El mensaje de error de ese campo desaparece en cuanto el interesado empieza a corregirlo. | Evita que quede visible un error que el interesado ya está atendiendo (decisión de la estudiante, 2026-12-03). | P-01, P-02 |
| RN-17 | La validación falla al enviar. | El producto muestra todos los errores a la vez y mueve el foco automáticamente al primer campo con error, en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla. | Lleva al interesado directamente a lo que debe corregir (decisión de la estudiante, 2026-12-03). | P-01, P-02 |
| RN-19 | Falla el guardado de la solicitud (D4), el servidor no confirma en 10 segundos o el servidor rechaza la solicitud. | El producto muestra junto al botón de envío el error «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», conserva lo que el interesado escribió, habilita de nuevo el botón, los campos y la casilla, no muestra el toast y no envía ningún correo. Es un solo mensaje: no distingue la falta de conexión del error del servidor. | El interesado no debe creer que su solicitud llegó si no quedó guardada, ni perder lo escrito. | P-01, P-03, P-04 |
| RN-18 | El interesado escribe en el teléfono espacios, guiones, `+` u otro carácter que no sea dígito. | El producto rechaza el valor con el mensaje de error del teléfono (RN-03) y el interesado lo corrige; el producto no lo limpia ni normaliza. | Decisión de la estudiante (2026-12-03): el producto no modifica lo que escribe el interesado. | P-01, P-02 |
| RN-20 | La solicitud llega al servidor. | El servidor valida con las mismas reglas RN-01 a RN-07 y RN-15. Si rechaza la solicitud, el interesado ve el mismo error de guardado de RN-19 y no se guarda nada ni se envían correos. | El navegador no es una garantía suficiente: el servidor no debe guardar datos que incumplan las reglas (decisión 47). | P-02, P-03 |
| RN-21 | Una misma persona envía más de una vez (por ejemplo, reenvía tras un fallo de red o cierra la pestaña durante el guardado). | Cada envío se guarda como una fila separada; el producto no detecta ni fusiona duplicados. Es una limitación declarada de la v1; la detección es mejora futura. | Decisión de la estudiante (decisión 46): el costo de detectar duplicados no entra en la v1. | P-01, P-03 |
| RN-22 | Se guarda una solicitud con el consentimiento marcado. | El producto guarda junto a la solicitud la constancia del consentimiento con su fecha. | Respaldo del consentimiento explícito (decisión 48). | P-01, P-03 |

La numeración RN-19 a RN-22 y CA-44 a CA-54 es propuesta; está por confirmar por la estudiante.

### Datos necesarios

| Dato | Quién lo aporta | Obligatoriedad | Valores permitidos | Quién lo ve o modifica | Qué ocurre si falta |
|---|---|---|---|---|---|
| Nombre completo | Interesado, al escribir en el campo. | Obligatorio | Texto libre no vacío. | Lo escribe el interesado; una vez guardada la solicitud, la ve el equipo de ventas con sesión; con clave de Resend se incluye en el aviso al equipo de ventas. | Mensaje de error junto al campo; el envío no continúa (RN-01). |
| Correo electrónico | Interesado, al escribir en el campo. | Obligatorio | Formato de correo con una sola "@" y dominio con punto. | Lo escribe el interesado; una vez guardada, la ve el equipo de ventas con sesión; se usa además como destinatario de la confirmación opcional de Resend y se incluye en el aviso. | Mensaje de error junto al campo; el envío no continúa (RN-02). |
| Número de teléfono | Interesado, al escribir en el campo. | Obligatorio | Solo dígitos; exactamente 9 o 10 dígitos. | Lo escribe el interesado; una vez guardada la solicitud, la ve el equipo de ventas con sesión; con clave de Resend se incluye en el aviso al equipo de ventas. | Mensaje de error junto al campo; el envío no continúa (RN-03). |
| Programa de interés | Interesado, al elegir en el desplegable, o el producto al preseleccionarlo desde una tarjeta. | Obligatorio | Uno de los tres valores de la lista fija (RN-C01 de `spec-landing-oferta-academica`). | Lo escribe el interesado; una vez guardada, la ve el equipo de ventas con sesión; con clave de Resend se incluye en el aviso. | Mensaje de error junto al selector; el envío no continúa (RN-04). |
| Mensaje | Interesado, al escribir en el área de texto. | Opcional | Texto libre de hasta 500 palabras, incluido vacío. | Lo escribe el interesado; una vez guardada, la ve el equipo de ventas con sesión; con clave de Resend se incluye en el aviso. | No ocurre nada: el envío continúa (RN-05). |
| Consentimiento LOPDP | Interesado, al marcar la casilla. | Obligatorio | Casilla marcada o desmarcada; nunca premarcada. | Lo marca el interesado. Se guarda la constancia del consentimiento con su fecha junto a la solicitud (RN-22). | Mensaje de error junto a la casilla; el envío no continúa (RN-07). |

Aclaración: los cinco campos se guardan con la solicitud al enviar (RN-10); también viajan en los correos opcionales de Resend (RN-11). La solicitud tiene además un estado («nueva» al crearse; el ciclo de vida, la fecha de recepción, la retención y la eliminación se definen en `spec-ventas-lista-solicitudes`). Antes del envío, los datos existen solo en el navegador.

### Validaciones y mensajes

| Campo | Condición que se comprueba | Qué ve el usuario | Puede corregir y reintentar |
|---|---|---|---|
| Nombre completo | Que el campo no esté vacío ni contenga solo espacios. | «Ingresa tu nombre completo» junto al campo, con el borde en estado de error. | Sí: corrige y vuelve a enviar. |
| Correo electrónico | Que no esté vacío y que cumpla el formato con una sola "@" y dominio con punto. | Vacío: «Ingresa tu correo electrónico». Formato inválido: «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com». | Sí. |
| Número de teléfono | Que no esté vacío, que contenga solo dígitos y que tenga exactamente 9 o 10 dígitos. No se limpia ni se normaliza. | Vacío: «Ingresa tu número de teléfono». Formato inválido (otro carácter o longitud): «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones». | Sí. |
| Programa de interés | Que haya un programa elegido de la lista de tres. | «Selecciona un programa». | Sí, eligiendo en el desplegable. |
| Mensaje | Que, si no está vacío, no supere 500 palabras. Se comprueba solo al enviar; no hay contador visible mientras se escribe. | «El mensaje no puede superar las 500 palabras» junto al campo. | Sí: acorta el mensaje y vuelve a enviar. |
| Consentimiento LOPDP | Que la casilla esté marcada. | «Debes aceptar la Política de Privacidad para continuar» junto a la casilla. | Sí, marcando la casilla. |

Los mensajes aparecen en español, junto al campo afectado, y se muestran todos los errores simultáneos en una misma validación. Un campo vacío usa su mensaje de campo obligatorio, no el de formato. El mensaje de error de un campo desaparece en cuanto el interesado empieza a corregirlo, y tras una validación fallida el foco va al primer campo con error (en el orden del formulario; si el único error es el consentimiento, a la casilla).

### Estados del formulario

| Estado | Cómo se entra | Qué ve el usuario | Qué cambia | Cómo se sale |
|---|---|---|---|---|
| Vacío o con datos | Al abrir la página o mientras se escriben datos. | Los cinco campos (vacíos o con lo escrito), la casilla de consentimiento desmarcada y el botón de envío habilitado. | Nada; es el estado de reposo. | Al enviar pasa a "en validación"; al abandonar la página el estado desaparece. |
| En validación | Al activar el botón de envío. | El formulario tal como está; la comprobación es inmediata. | Nada visible de forma relevante. | Pasa a "error de validación" o a "guardando". |
| Guardando | Cuando la validación fue correcta. | El formulario sigue visible, con señal de carga y con el botón de envío, los cinco campos y la casilla de consentimiento bloqueados, sin posibilidad de un segundo clic. | El botón, los cinco campos y la casilla quedan deshabilitados mientras dura el guardado. | Al confirmarse el guardado pasa a "envío exitoso"; si falla, a "error de guardado". Es un estado temporal. |
| Error de validación | Cuando al menos una comprobación falla. | Mensajes claros junto a los campos afectados, todos a la vez, el foco en el primer campo con error y el botón habilitado de nuevo. | Se conserva lo escrito para corregir; no se limpia nada. El mensaje de un campo desaparece cuando el interesado empieza a corregirlo. | Al corregir y enviar de nuevo; o al abandonar la página. |
| Error de guardado | Cuando el servidor no confirma el guardado, no responde en 10 segundos o rechaza la solicitud (D4). | «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» junto al botón de envío, el formulario con lo escrito y el botón, los campos y la casilla habilitados; sin toast. | Se conserva lo escrito; no se limpia nada y no se envían correos. | Al corregir y enviar de nuevo; o al abandonar la página. |
| Envío exitoso | Cuando el servidor confirma el guardado. | El toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". | Se limpian los cinco campos, se desmarca el consentimiento y se habilitan el botón, los campos y la casilla. | El toast permanece visible 2 segundos y luego desaparece; entonces queda de nuevo en "vacío". |

Existe el estado de error de guardado (D4). Los correos de Resend no añaden estados al formulario: ocurren aparte y no cambian lo que ve el interesado. El estado de la solicitud («nueva» al crearse) se define en `spec-ventas-lista-solicitudes`.

### Cálculos

**No aplica.** En este alcance no hay importes, tasas, impuestos, promedios ni ningún agregado que calcular. El único valor con tratamiento numérico es la cantidad de dígitos del teléfono, que es una validación de formato, no un cálculo de negocio.

### Alternativas, errores y recuperación

- **Falta un campo obligatorio:** el interesado ve el mensaje específico del campo junto a él; lo escrito se conserva; corrige y reintenta. No se guarda nada.
- **Correo con formato inválido** (sin "@", con dos "@", sin punto en el dominio): mensaje «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» junto al campo; el interesado corrige y reintenta.
- **Teléfono con letras, símbolos, espacios, guiones o "+":** mensaje «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones» junto al campo; el producto no lo limpia ni normaliza; el interesado corrige y reintenta.
- **Teléfono con 8 u 11 dígitos:** el mismo mensaje; el interesado corrige y reintenta.
- **Programa sin elegir:** mensaje «Selecciona un programa» junto al selector; el interesado elige uno de los tres y reintenta.
- **Consentimiento sin marcar:** mensaje «Debes aceptar la Política de Privacidad para continuar» junto a la casilla; el interesado la marca y reintenta.
- **Mensaje con más de 500 palabras:** mensaje de error «El mensaje no puede superar las 500 palabras» junto al campo, junto con los demás errores si los hay; no se envía y se conserva lo escrito; el interesado lo acorta y reintenta. Un mensaje de exactamente 500 palabras es válido; uno de 501 es inválido; un mensaje vacío es válido. No hay contador visible mientras se escribe.
- **Varios errores a la vez:** se muestran todos a la vez y el foco salta al primer campo con error, en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla.
- **El interesado empieza a corregir un campo con error:** el mensaje de error de ese campo desaparece.
- **Doble clic o clic repetido en el botón:** el botón, los cinco campos y la casilla ya están bloqueados; solo se produce un envío y un toast.
- **Falla el guardado:** el error «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» junto al botón, el formulario conserva lo escrito, sin toast y sin correos; el interesado puede reintentar.
- **El guardado no responde en 10 segundos:** se muestra el mismo error de guardado.
- **Sin conexión o error del servidor:** no se distinguen; es un solo mensaje.
- **El servidor rechaza la solicitud por no cumplir las reglas:** el interesado ve el mismo error de guardado.
- **El interesado cierra la página o reenvía durante o tras un fallo de red:** el resultado es incierto y puede haber duplicados; se aceptan como filas separadas y no se avisa (limitación declarada, RN-21).
- **Falla un correo tras su reintento:** el fallo queda en el registro del servidor; la solicitud sigue guardada y visible.
- **Resend sin clave:** se omiten la confirmación y el aviso; el interesado ve el toast y el formulario se limpia igual.
- **Falla el correo de confirmación:** el interesado ve el toast y el formulario limpio, sin ningún mensaje de error, y el aviso al equipo de ventas se envía igual.
- **Falla el aviso al equipo de ventas:** el interesado ve el toast y el formulario limpio, sin ningún mensaje de error, y la confirmación al interesado se envía igual. El equipo de ventas igual ve la solicitud en su lista, porque quedó guardada.
- **Interesado abandona la página antes de enviar:** no se envía nada, no se muestra toast y no se guarda nada.
- **Interesado vuelve a la página después de un envío exitoso:** encuentra el formulario vacío, sin programa preseleccionado si entró directo.

### Criterios de aceptación

| ID | Condición inicial | Acción | Resultado esperado | Proceso | Reglas |
|---|---|---|---|---|---|
| CA-01 | Página del formulario abierta. | Observar el formulario. | Se ven exactamente cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) y una casilla de consentimiento LOPDP desmarcada. | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-07 |
| CA-02 | Formulario vacío. | Observar el desplegable de programa. | El selector contiene exactamente tres opciones: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence". | P-01 | RN-04, RN-C01 |
| CA-03 | Formulario con nombre, correo, programa y consentimiento válidos y teléfono de 9 dígitos. | Activar el botón de envío. | El formulario pasa al estado "guardando": sigue visible, aparece la señal de carga y quedan bloqueados el botón, los cinco campos y la casilla de consentimiento. | P-01 | RN-08 |
| CA-04 | Formulario válido, en estado "guardando", con el servidor confirmando el guardado. | Esperar la confirmación. | Aparece el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". | P-03 | RN-09 |
| CA-05 | Guardado confirmado. | Observar el formulario tras el toast. | Los cinco campos están vacíos, la casilla de consentimiento está desmarcada y el botón está habilitado. | P-03 | RN-09 |
| CA-06 | Formulario válido y teléfono con 9 dígitos. | Enviar. | La validación del teléfono pasa y el flujo continúa hacia el envío. | P-02 | RN-03 |
| CA-07 | Formulario válido y teléfono con 10 dígitos. | Enviar. | La validación del teléfono pasa y el flujo continúa hacia el envío. | P-02 | RN-03 |
| CA-08 | Teléfono con 8 dígitos y el resto del formulario válido. | Enviar. | Se muestra el mensaje de teléfono inválido junto al teléfono y no se llega al estado "guardando". | P-02 | RN-03 |
| CA-09 | Teléfono con 11 dígitos y el resto del formulario válido. | Enviar. | Se muestra el mensaje de teléfono inválido junto al teléfono y no se llega al estado "guardando". | P-02 | RN-03 |
| CA-10 | Teléfono con una letra intercalada y el resto del formulario válido. | Enviar. | Se muestra el mensaje de solo dígitos junto al teléfono y no se llega al estado "guardando". | P-02 | RN-03 |
| CA-11 | Teléfono con "+", espacio o guion y el resto del formulario válido. | Enviar. | Se muestra el mensaje de solo dígitos junto al teléfono, el producto no modifica el valor escrito y no se llega al estado "guardando". | P-02 | RN-03, RN-18 |
| CA-12 | Correo sin "@", con dos "@" o con dominio sin punto. | Enviar. | Se muestra el mensaje de correo inválido junto al campo y no se llega al estado "guardando". | P-02 | RN-02 |
| CA-13 | Formulario completo y válido, con la casilla de consentimiento sin marcar. | Enviar. | Se muestra el error junto a la casilla y no se llega al estado "guardando". | P-02 | RN-07 |
| CA-14 | Formulario válido. | Hacer doble clic rápido en el botón de envío. | Se produce un solo envío: un solo toast y una sola limpieza; el botón, los campos y la casilla permanecen bloqueados durante el guardado. | P-01, P-03 | RN-08 |
| CA-15 | Clave de Resend configurada y envíos de correo correctos. | Enviar un formulario válido. | El interesado recibe el correo de confirmación, el equipo de ventas recibe un correo de aviso aparte con nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje, y el interesado además ve el toast y el formulario limpio. | P-04 | RN-11 |
| CA-16 | Sin clave de Resend configurada. | Enviar un formulario válido. | No se envía ningún correo (ni confirmación ni aviso), no aparece ningún error y el interesado ve el toast y el formulario limpio. | P-04 | RN-12 |
| CA-17 | Clave de Resend configurada y el servicio devolviendo error en el correo de confirmación. | Enviar un formulario válido. | El interesado no ve error alguno y ve el toast y el formulario limpio. | P-04 | RN-13 |
| CA-18 | Un campo obligatorio vacío y el resto válido. | Enviar. | Se muestra el mensaje específico del campo vacío junto a él, lo escrito se conserva y no se llega al estado "guardando". | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-19 | El interesado llega desde el botón "Solicitar información" de la tarjeta "Data Science". | Observar el selector de programa. | El selector aparece preseleccionado con "Data Science" y el interesado puede cambiarlo. | P-01 | RN-14, RN-C01 |
| CA-20 | Clave de Resend configurada y el servicio devolviendo error en el aviso al equipo de ventas. | Enviar un formulario válido. | El interesado no ve error alguno y ve el toast y el formulario limpio, y la solicitud aparece guardada en la lista de ventas aunque no llegue el aviso. | P-04 | RN-13 |
| CA-21 | Clave de Resend configurada y el envío de uno de los dos correos fallando. | Enviar un formulario válido. | El otro correo se envía igual: si falla la confirmación se envía el aviso al equipo de ventas, y si falla el aviso se envía la confirmación al interesado. | P-04 | RN-13 |
| CA-22 | Clave de Resend configurada y los correos tardando. | Enviar un formulario válido. | El toast y la limpieza del formulario aparecen con la confirmación del guardado, sin esperar a los correos. | P-01, P-03, P-04 | RN-11, RN-13 |
| CA-23 | Mensaje de exactamente 500 palabras y el resto del formulario válido. | Enviar. | La validación del mensaje pasa y el flujo continúa hacia el envío. | P-02 | RN-15 |
| CA-24 | Mensaje de 501 palabras y el resto del formulario válido. | Enviar. | Se muestra «El mensaje no puede superar las 500 palabras» junto al campo mensaje, no se llega al estado "guardando" y se conserva lo escrito. | P-02 | RN-15 |
| CA-25 | Formulario con un campo mostrando un mensaje de error tras una validación fallida. | Empezar a corregir ese campo. | El mensaje de error de ese campo desaparece. | P-02 | RN-16 |
| CA-26 | Formulario con errores en varios campos. | Enviar. | Se muestran todos los errores a la vez y el foco salta al primer campo con error, en el orden del formulario. | P-02 | RN-17 |
| CA-27 | Formulario con el consentimiento sin marcar como único error. | Enviar. | Se muestra el error junto a la casilla y el foco va a la casilla. | P-02 | RN-07, RN-17 |
| CA-28 | Formulario con todos los campos obligatorios vacíos. | Enviar. | Cada campo muestra su mensaje específico: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» y «Selecciona un programa». | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-29 | Correo con formato inválido y teléfono con formato inválido (no vacíos). | Enviar. | Se muestran «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» y «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones», y no los mensajes de campo vacío. | P-02 | RN-02, RN-03 |
| CA-30 | Consentimiento sin marcar. | Enviar. | Se muestra junto a la casilla «Debes aceptar la Política de Privacidad para continuar». | P-02 | RN-07 |
| CA-31 | Se escribe un mensaje largo en el campo mensaje. | Observar el campo mientras se escribe. | No hay contador de palabras visible; el límite se comprueba solo al enviar. | P-02 | RN-15 |
| CA-44 | Formulario válido y el guardado fallando. | Enviar. | Se muestra un error visible, el formulario conserva lo escrito, no aparece el toast y no se envía ningún correo. | P-01, P-03, P-04 | RN-19 |
| CA-45 | Formulario válido y guardado confirmado. | Enviar y consultar la lista de ventas con sesión de rol «ventas». | La solicitud existe con estado «nueva» y los cinco campos enviados. | P-01 | RN-10 |
| CA-46 | Formulario válido, el guardado correcto y el servicio de correo con error. | Enviar. | La solicitud queda guardada y visible para ventas aunque ningún correo llegue. | P-04 | RN-10, RN-13 |
| CA-47 | Formulario válido, el guardado todavía sin respuesta del servidor. | Observar el toast. | El toast no aparece hasta la confirmación del servidor. | P-03 | RN-09 |
| CA-48 | Formulario válido y el guardado fallando. | Enviar. | Junto al botón de envío aparece «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» y el formulario conserva lo escrito. | P-03 | RN-19 |
| CA-49 | Formulario válido y el servidor sin responder. | Esperar 10 segundos tras enviar. | Se muestra el error de guardado y no el toast. | P-03 | RN-19 |
| CA-50 | Solicitud que incumple alguna regla RN-01 a RN-07 o RN-15 y llega al servidor. | Enviar. | El servidor la rechaza, no se guarda, no se envían correos y el interesado ve el mismo error de guardado. | P-02, P-03 | RN-20 |
| CA-51 | Formulario válido y guardado confirmado. | Enviar y consultar la solicitud guardada. | Queda la constancia del consentimiento con su fecha. | P-01 | RN-22 |
| CA-52 | Dos envíos con los mismos datos. | Enviar dos veces y consultar la lista de ventas. | Aparecen dos filas separadas; no se detectan duplicados. | P-01 | RN-21 |
| CA-53 | Guardado correcto y un correo fallando tras su reintento. | Enviar. | La solicitud sigue guardada y visible y el fallo queda en el registro del servidor; el interesado no ve error. | P-04 | RN-13 |
| CA-54 | Clave de Resend configurada, guardado correcto y el envío de un correo (confirmación o aviso) fallando en el primer intento. | Enviar un formulario válido. | El servidor reintenta ese correo exactamente una vez, de inmediato; si el reintento se completa, el correo se entrega; si también falla, el fallo queda en el registro del servidor y no hay un segundo reintento; el interesado no ve error, ve el toast y el formulario limpio, y la solicitud sigue guardada y visible para ventas. | P-04 | RN-13 |

### Texto de consentimiento LOPDP (texto aprobado vigente)

> "Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella."

Notas sobre este texto:

- Adapta el texto vigente a los cinco campos reales del formulario: ya no menciona número de WhatsApp, ciudad, nivel educativo ni "cómo nos conociste", y sí menciona el teléfono y el mensaje.
- El texto no cambia por el aviso al equipo de ventas: su finalidad ya cubre el envío de los datos a ese equipo (decisión de la estudiante, 2026-12-02).
- Superado el 2026-12-04 (decisión 48): la nota «sin revisión legal» (2026-12-02) ya no rige. El texto se amplía para avisar que los datos se guardan para gestionar la solicitud, y su revisión legal es requisito antes de datos reales. La ampliación está en la propuesta de abajo, por confirmar; este texto vigente no se modifica hasta que la estudiante la apruebe.
- El correo de contacto para ejercer los derechos LOPDP es, para efectos de pruebas, `alejandrabocca@gmail.com` (valor de prueba, D22); el texto lo referencia sin escribirlo y no cambia.
- El formulario enlaza la Política de Privacidad; el destino del enlace está pendiente (D24).
- La casilla que acompaña a este texto nunca aparece premarcada (RN-07).

#### Propuesta de ampliación (POR CONFIRMAR por la estudiante; no es texto aprobado)

> "… con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. Entiendo que mis datos se guardan para gestionar mi solicitud. …" (el resto del texto aprobado se mantiene).

Redacción final y revisión legal pendientes; no menciona plazo de conservación hasta que se defina.

## Decisions and open questions

### Decisiones confirmadas

**Confirmadas por la estudiante el 2026-12-04**

34. D1: la v1 guarda las solicitudes y el equipo de ventas las lista. Supera las decisiones 3 y 18.
35. D2: el acceso de ventas es con login y cuentas de rol «ventas» (ver `spec-ventas-lista-solicitudes`).
36. D3: la asesora ve la lista y marca «nueva» o «atendida», sin asignación ni notas. El caso B original sigue reemplazado; su versión reducida es `uc-asesora-atiende-solicitud-lista`. El caso C sigue fuera. Supera la decisión 4 en lo que respecta a B.
37. D4: si falla el guardado se muestra un error visible, el formulario conserva lo escrito y el toast solo aparece con la confirmación del servidor. Supera la parte de la decisión 8 sobre «no existe estado de error de envío».
38. D5: los dos correos siguen como PLUS opcional con fallo silencioso, enviados por el servidor tras guardar; el aviso ya no se pierde porque la solicitud queda guardada. Supera las decisiones 15 y 17 en lo que respecta al reintento, la consola del navegador y la espera de la simulación.
39. D6: solo datos de prueba; el plazo de retención está pendiente de validación legal y es obligatorio antes de datos reales; se conserva solo el tiempo necesario para atender y luego se elimina o anonimiza, con revisión periódica; los pedidos de eliminación de titulares se atienden, con un procedimiento manual fuera de la v1 propuesto y POR CONFIRMAR por la estudiante.
40. El producto son tres pantallas: landing, formulario y acceso/lista de ventas. Supera «dos páginas» de las decisiones 2 y 24.

**Confirmadas por la estudiante el 2026-12-04 (ronda 2)**

41. Acceso de ventas por una dirección propia, sin enlace en la landing; RN-C03, CA-42 y la landing no cambian (ver `spec-ventas-lista-solicitudes`).
42. Las cuentas de ventas las crea la estudiante, sin autoservicio ni gestión de usuarios (mejora futura).
43. Sin recuperación automática de contraseña; la sesión vence y pide iniciar sesión de nuevo (ver `spec-ventas-lista-solicitudes`).
44. Error de guardado: «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», junto al botón, sin borrar lo escrito; espera máxima de 10 segundos.
45. Si falla el guardado no se envía ningún correo (el supuesto pasa a decisión). Si el guardado funciona y un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible.
46. Duplicados aceptados en la v1, en filas separadas; limitación declarada; la detección es mejora futura.
47. El servidor valida con las mismas reglas RN-01 a RN-07 y RN-15; si rechaza, el interesado ve el mismo error de guardado.
48. Se guarda la constancia del consentimiento con fecha. El texto de consentimiento se amplía para avisar del almacenamiento (propuesta por confirmar); su revisión legal es requisito antes de datos reales. Supera la decisión 23.
49. Eliminación a pedido del titular: procedimiento manual fuera del producto (el titular escribe al correo LOPDP y la estudiante elimina o anonimiza); la función en el producto es mejora futura. Confirma la propuesta de la decisión 39.
(Las decisiones de la ronda 2 sobre la lista y el estado de las solicitudes están en `spec-ventas-lista-solicitudes`.)

**Decisiones previas superadas por 2026-12-04 (se conservan como historial):** 2 (dos páginas), 3 (envío simulado, sin backend), 4 (B), 8 (simulación de 1.5 s y sin error de envío), 15 (reintento y consola), 17 (toast al terminar la simulación), 18 (sin base de datos) y 24 (dos páginas). Ronda 2: la decisión 15 queda además superada en cuanto a dónde queda el rastro (ahora el registro del servidor, no la consola) y la 23 (sin revisión legal) por la 48.

**Confirmadas por la estudiante el 2026-11-12**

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
12. El caso `uc-solicitud-informacion-interesado` fue aprobado explícitamente en la revisión del 2026-11-12 (revisión de la ficha del 2026-11-12T15:42:53.971Z); fue aprobado con los cambios de 2026-12-02 en la revisión 2026-12-03T14:02:36.972Z, que sustituye a la aprobación del 20:46:52Z, ya reemplazada por esta revisión.
13. El caso `uc-landing-oferta-academica` fue aprobado explícitamente en la revisión del 2026-11-12T15:43:14.178Z.

**Confirmadas por la estudiante el 2026-12-02**

14. Además de la confirmación al interesado, el producto envía un aviso aparte al equipo de ventas del bootcamp con nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje. Reemplaza la exclusión anterior de cualquier aviso interno. Es un PLUS opcional con fallo silencioso: sin clave de Resend se omiten ambos correos y el flujo continúa igual.
15. Si falla el envío de cualquiera de los dos correos, el producto lo reintenta una sola vez, de inmediato. Si el reintento también falla, se registra el fallo en la consola del navegador (no se persiste nada), el interesado no ve error y el flujo continúa. El equipo de ventas no recibe esa solicitud porque el producto no conserva datos.
16. Los dos correos son independientes: si uno falla, aun tras el reintento, el otro se envía igual.
17. El toast y la limpieza del formulario no esperan a los correos ni a sus reintentos: ocurren al terminar la simulación de aproximadamente 1.5 s; los correos y reintentos corren aparte y nunca retrasan lo que ve el interesado.
18. El registro de solicitudes en una base de datos no entra en la v1 y pasa a mejoras futuras; no existe estado de error de envío ante el interesado.
19. El texto de consentimiento LOPDP no cambia: su finalidad ya cubre el envío de los datos al equipo de ventas.
20. El toast permanece visible 2 segundos y luego desaparece.
21. La dirección del correo del equipo de ventas que recibe el aviso es, «para efectos de test», `alejandrabocca@gmail.com`. Es un valor de prueba; no se afirma como dirección definitiva de producción.
22. El correo de contacto para ejercer los derechos LOPDP es, «para efectos de pruebas», `alejandrabocca@gmail.com`. Es un valor de prueba.
23. Revisión legal del texto de consentimiento: «no es necesario». Es una decisión de la estudiante; deja de ser un pendiente.
24. La Política de Privacidad se enlaza desde el formulario. El destino del enlace (URL o dónde está la política) queda pendiente. No se crea una tercera página: el alcance sigue siendo de dos páginas y aún no se decide el destino.
25. El campo mensaje tiene un límite de 500 palabras. Si el mensaje supera 500 palabras al enviar, se muestra un mensaje de error junto al campo, no se envía y se conserva lo escrito; el error se muestra junto a los demás errores a la vez y el interesado puede corregir y reintentar. Con exactamente 500 palabras el mensaje es válido; con 501 es inválido. El mensaje sigue siendo opcional (vacío es válido).

**Confirmadas por la estudiante el 2026-12-03**

26. (Durante el guardado desde 2026-12-04) Durante la simulación de ~1.5 s el formulario sigue visible y se bloquean el botón de envío, los cinco campos y la casilla de consentimiento (no solo el botón).
27. El mensaje de error de un campo desaparece en cuanto el interesado empieza a corregir ese campo.
28. Si la validación falla, el foco salta automáticamente al primer campo con error (en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla). Todos los errores se muestran a la vez, como ya dice el caso.
29. Mensajes de campo obligatorio vacío, específicos por campo: nombre completo → «Ingresa tu nombre completo»; correo → «Ingresa tu correo electrónico»; teléfono → «Ingresa tu número de teléfono»; programa → «Selecciona un programa».
30. El teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza con el mensaje de error y el interesado lo corrige; el producto no lo limpia ni normaliza.
31. Textos de error de formato: correo inválido → «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com»; teléfono inválido → «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones». Un campo vacío usa el mensaje de la decisión 29, no estos.
32. Consentimiento sin marcar → error junto a la casilla: «Debes aceptar la Política de Privacidad para continuar».
33. Mensaje de más de 500 palabras → «El mensaje no puede superar las 500 palabras». No hay contador de palabras visible mientras se escribe; el límite se comprueba solo al enviar.

### Supuestos por validar

- Los textos exactos de los mensajes de validación de la tabla "Validaciones y mensajes" quedaron confirmados por la estudiante el 2026-12-03 (decisiones 29 a 33); ya no son propuestas de redacción.
- Se asume que el mensaje de confirmación de Resend se envía con el mismo texto del toast; el asunto y el cuerpo no están definidos.
- Los números CA-44 a CA-54, RN-19 a RN-22 y las decisiones 41 a 49 se agregan al final para no renumerar los criterios de la landing (supuesto del builder; la numeración única queda por confirmar).
- El asunto y el cuerpo del aviso al equipo de ventas no están definidos; solo se confirmaron los datos que debe incluir.
- Se asume que el programa preseleccionado puede cambiarse libremente en el formulario.
- Se asume que una palabra es una secuencia de caracteres separada por espacios; la forma de contarlas no está confirmada.

### Preguntas abiertas

Siguen abiertas (ronda 2, 2026-12-04):

- Plazo de retención de las solicitudes (validación legal; obligatorio antes de datos reales).
- ¿Se confirma con el docente que el backend entra en la consigna?
- ¿A qué dirección o página apunta el enlace a la Política de Privacidad?
- ¿Cuáles son el asunto y el cuerpo de los dos correos (confirmación al interesado y aviso al equipo de ventas)?
- Direcciones definitivas (la del equipo de ventas y la de contacto LOPDP son valores de prueba).
- Redacción final del texto de consentimiento ampliado y su revisión legal (decisión 48).

Resueltas el 2026-12-04 (ronda 2, se conservan como historial): texto y tiempo del error de guardado (44), correos si falla el guardado y rastro de un correo fallido (45), duplicados (46), validación en el servidor (47) y consentimiento guardado (48).
