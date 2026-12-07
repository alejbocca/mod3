---
slug: "spec-ventas-lista-solicitudes"
title: "Acceso de ventas, lista de solicitudes y estado de atención"
description: "Especificación funcional del acceso por dirección propia con cuentas de rol «ventas», la lista de solicitudes guardadas por el formulario (con filtro por estado), el cambio reversible de estado «nueva»/«atendida» y la retención y eliminación de solicitudes (solo datos de prueba en la v1)."
spec_kind: spec
status: approved
created_at: "2026-12-04T20:39:47.232Z"
last_updated: "2026-12-04T21:34:06.863Z"
source_use_cases:
  - uc-asesora-atiende-solicitud-lista
related_specs:
  - slug: spec-formulario-solicitud-informacion
    relationship: depends-on
---
## Upstream use cases and scope

### Fuente

- Caso de uso origen: `uc-asesora-atiende-solicitud-lista`. El estado vigente consta en el harness (`specs_list`); la aprobación es de la estudiante y esta especificación no puede aprobarse antes que el caso.
- Depende de `spec-formulario-solicitud-informacion`, que define solo la creación de la solicitud con estado inicial «nueva» (D1). Esta especificación define el ciclo de vida del estado, la lista, el acceso, la retención y la eliminación.
- Decisiones del 2026-12-04 (D1 a D6 y las 11 de la ronda 2), registradas en `docs/proceso.md`.

### Alcance

- Tercera pantalla del producto: acceso y lista de ventas, en una dirección propia sin enlace desde la landing.
- Inicio de sesión con cuentas de rol «ventas» creadas por la estudiante (D2, decisión 2).
- Lista de solicitudes guardadas con su estado «nueva» o «atendida» (D3), con filtro por estado.
- Marcar una solicitud como «atendida» y devolverla a «nueva».
- Sin sesión no se muestran datos de solicitudes.
- Retención y eliminación de solicitudes (D6) y atención de pedidos de eliminación de titulares con procedimiento manual fuera del producto (decisión 11).

### Exclusiones explícitas

- Asignación de solicitudes a asesoras, notas, historial de quién y cuándo marcó, recordatorios de 24 h, métricas, supervisor y WhatsApp.
- Filtro por programa y filtros avanzados.
- Autoservicio de registro, recuperación automática de contraseña, pantalla de administración de cuentas y de programas (mejoras futuras).
- Detección de solicitudes duplicadas y función de eliminación por titular dentro del producto (mejoras futuras).
- Exportación de datos en cualquier formato.
- Tecnología, arquitectura, librerías, endpoints y tecnología de almacenamiento: no se definen aquí.

### Procesos

La numeración P-07 a P-10 es propuesta, por confirmar por la estudiante.

#### P-07 Acceder a la lista de ventas

- **Actor:** asesora de ventas.
- **Disparador:** abre la dirección propia del acceso de ventas; no hay enlace desde la landing (decisión 1).
- **Pasos:** (1) abre la dirección; (2) inicia sesión con su cuenta; (3) el producto verifica la cuenta y el rol «ventas»; (4) si es válida, muestra la lista (P-08); si no, muestra un error y no abre la sesión.
- **Decisiones:** sin sesión no se muestra ningún dato de solicitudes. Las cuentas las crea la estudiante, sin autoservicio ni gestión de usuarios (decisión 2). Sin recuperación automática de contraseña: la estudiante la restablece a mano. La sesión vence a las 8 horas desde el inicio de sesión, valor de prueba ajustable antes de usar datos reales; al vencer, la asesora vuelve al inicio de sesión sin perder la página (ronda 3, decisión 1). El inicio de sesión fallido muestra un mensaje único, sin bloqueo por intentos en la v1 (ronda 3, decisión 2).
- **Reglas aplicables:** RN-V01, RN-V02, RN-V08.
- **Fallo:** credenciales inválidas o cuenta sin rol «ventas»: sin acceso a la lista y con el mensaje único «Correo o contraseña incorrectos». Sesión vencida: la lista deja de mostrarse y se pide iniciar sesión.

#### P-08 Ver la lista de solicitudes

- **Actor:** asesora de ventas con sesión.
- **Pasos:** (1) el producto carga y muestra las solicitudes guardadas con fecha, nombre, correo, teléfono, programa, mensaje completo y estado; (2) la asesora las revisa y, si quiere, filtra por estado (todas, nuevas, atendidas); (3) si quiere ver solicitudes recién llegadas, pulsa «Actualizar».
- **Decisiones:** nuevas primero y, dentro de cada estado, más recientes arriba; sin filtro por programa (decisión 5). Los duplicados aparecen como filas separadas (decisión 8). La lista se carga al abrir la pantalla y se actualiza solo de forma manual con el botón «Actualizar»; no se actualiza sola ni en vivo (ronda 3, decisión 3).
- **Reglas aplicables:** RN-V02, RN-V03, RN-V09, RN-V11.
- **Fallo:** falla la carga: error visible, sin lista parcial presentada como completa. Lista vacía: se informa que no hay solicitudes.

#### P-09 Marcar una solicitud como atendida o devolverla a nueva

- **Actor:** asesora de ventas con sesión (cualquier cuenta de ventas).
- **Pasos:** (1) la asesora marca una solicitud como «atendida», o la devuelve a «nueva»; (2) el producto conserva el estado; (3) la lista muestra el nuevo estado y lo mantiene tras recargar.
- **Decisiones:** el estado es reversible y no se registra quién ni cuándo marcó (decisión 4). Si dos asesoras marcan la misma solicitud a la vez, gana el último cambio, sin aviso de conflicto ni bloqueo; tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar (ronda 3, decisión 4).
- **Reglas aplicables:** RN-V03, RN-V04, RN-V12.
- **Fallo:** si falla el marcado, la solicitud conserva su estado anterior y se muestra un error.

#### P-10 Conservar y eliminar solicitudes (retención)

- **Actor:** la estudiante (procedimiento manual fuera del producto).
- **Pasos:** (1) la solicitud se conserva solo el tiempo necesario para atenderla; (2) luego se elimina o anonimiza, con revisión periódica; (3) si un titular pide eliminar sus datos, escribe al correo de contacto LOPDP y la estudiante elimina o anonimiza el registro (decisión 11).
- **Decisiones:** una función de eliminación dentro del producto es mejora futura. Siguen por definir (preguntas abiertas 1, 5 y 6): plazo de retención (validación legal), elección entre eliminar o anonimizar, tratamiento de solicitudes «nuevas» nunca atendidas, plazo de respuesta al titular y efecto sobre correos ya enviados.
- **Reglas aplicables:** RN-V05, RN-V06, RN-V07, RN-V10.

## Rules, exclusions, and acceptance criteria

### Reglas del negocio

| ID | Condición | Comportamiento exigido | Procesos |
|---|---|---|---|
| RN-V01 | Alguien intenta acceder con credenciales inválidas o sin rol «ventas». | El producto no abre la lista y muestra siempre el mismo mensaje, «Correo o contraseña incorrectos», sin revelar si el correo existe. No hay bloqueo por intentos en la v1; el bloqueo por intentos es requisito antes de usar datos reales (ronda 3, decisión 2). | P-07 |
| RN-V02 | No hay sesión de rol «ventas». | No se muestra ningún dato de solicitudes; ocultar elementos en pantalla no cuenta como permiso. | P-07, P-08 |
| RN-V03 | Una solicitud se guarda desde el formulario. | Aparece en la lista con estado «nueva» y se mantiene en ese estado hasta que se marque. | P-08, P-09 |
| RN-V04 | La asesora marca una solicitud. | Puede marcarla «atendida» o devolverla a «nueva»; el estado se conserva y se ve tras recargar. Cualquier cuenta de ventas puede marcar. No hay asignación, notas ni historial de quién ni cuándo (D3, decisión 4). | P-09 |
| RN-V05 | La solicitud se conserva. | Solo el tiempo necesario para atenderla; luego se elimina o anonimiza, con revisión periódica (D6). El plazo está pendiente de validación legal y es obligatorio antes de usar datos reales. | P-10 |
| RN-V06 | Un titular pide eliminar sus datos. | Se atiende con un procedimiento manual fuera del producto: el titular escribe al correo LOPDP y la estudiante elimina o anonimiza el registro (decisión 11). La función dentro del producto es mejora futura. | P-10 |
| RN-V07 | La v1 se usa. | Solo con datos de prueba (D6); no se publica para datos reales sin la retención validada y sin la revisión legal del texto de consentimiento ampliado. | P-10 |
| RN-V08 | Se necesita una cuenta de ventas o recuperar una contraseña. | La estudiante crea las cuentas y restablece las contraseñas a mano; no hay autoservicio, recuperación automática ni gestión de usuarios (decisiones 2 y 3). La sesión vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales) y, al vencer, la asesora vuelve al inicio de sesión sin perder la página (ronda 3, decisión 1). | P-07 |
| RN-V09 | Se muestra la lista. | Cada fila: fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado (todas, nuevas, atendidas); sin filtro por programa (decisión 5). | P-08 |
| RN-V10 | Una misma persona envía más de una vez. | Cada envío es una fila separada; no se detectan duplicados. Limitación declarada de la v1 (decisión 8). | P-08, P-10 |
| RN-V11 | La asesora abre la pantalla de la lista o quiere ver solicitudes recién llegadas. | La lista se carga al abrir la pantalla y se actualiza de forma manual con el botón «Actualizar»; no se actualiza sola ni en vivo (ronda 3, decisión 3). | P-08 |
| RN-V12 | Dos asesoras marcan la misma solicitud a la vez. | Gana el último cambio; no hay aviso de conflicto ni bloqueo. Tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar (ronda 3, decisión 4). | P-09 |

La numeración RN-V08 a RN-V12 y CA-V09 a CA-V21 continúa la serie propuesta; está por confirmar.

### Estados de la solicitud

| Estado | Cómo se entra | Cómo se sale |
|---|---|---|
| nueva | Al guardarse la solicitud desde el formulario, o cuando la asesora devuelve una «atendida» a «nueva». | La asesora la marca como «atendida». Tras la retención, se elimina o anonimiza. |
| atendida | La asesora la marca. | La asesora la devuelve a «nueva». Tras la retención, se elimina o anonimiza. |

### Datos

Estado de la solicitud, fecha de recepción, cuenta de ventas (identidad, creada por la estudiante) y constancia del consentimiento con su fecha (decisión 10; la define también `spec-formulario-solicitud-informacion`). No se guarda quién ni cuándo marcó. Los cinco campos de la solicitud los define `spec-formulario-solicitud-informacion`.

### Criterios de aceptación

| ID | Condición inicial | Acción | Resultado esperado | Reglas |
|---|---|---|---|---|
| CA-V01 | Sin sesión. | Abrir el acceso de ventas. | No se muestra ninguna solicitud. | RN-V02 |
| CA-V02 | Credenciales inválidas. | Iniciar sesión. | Error visible y sin acceso a la lista. | RN-V01 |
| CA-V03 | Sesión de rol «ventas» y solicitudes guardadas. | Abrir la lista. | Se muestran las solicitudes con su estado. | RN-V02, RN-V03 |
| CA-V04 | Solicitud recién guardada. | Abrir la lista. | La solicitud aparece como «nueva». | RN-V03 |
| CA-V05 | Solicitud «nueva». | Marcarla como «atendida» y recargar. | Sigue «atendida». | RN-V04 |
| CA-V06 | Falla el marcado. | Marcar. | Conserva el estado anterior y hay un error visible. | RN-V04 |
| CA-V07 | Falla la carga de la lista. | Abrir la lista. | Error visible. | RN-V02 |
| CA-V08 | Cualquier sesión. | Observar la pantalla. | No hay asignación, notas ni métricas. | RN-V04 |
| CA-V09 | Solicitud «atendida». | Devolverla a «nueva» y recargar. | Sigue «nueva»; la pantalla no muestra quién ni cuándo marcó. | RN-V04 |
| CA-V10 | Sesión con solicitudes en ambos estados. | Abrir la lista. | Cada fila muestra fecha, nombre, correo, teléfono, programa, mensaje completo y estado. | RN-V09 |
| CA-V11 | Solicitudes nuevas y atendidas de distintas fechas. | Abrir la lista. | Las nuevas van primero y, dentro de cada estado, las más recientes arriba. | RN-V09 |
| CA-V12 | Solicitudes en ambos estados. | Filtrar por «nuevas», por «atendidas» y por «todas». | Se muestran solo las del estado elegido, o todas; no existe filtro por programa. | RN-V09 |
| CA-V13 | Sesión vencida (a las 8 horas desde el inicio de sesión). | Intentar ver o actualizar la lista. | La lista deja de mostrarse y se pide iniciar sesión; al iniciar de nuevo se vuelve a la página en la que estaba. | RN-V02, RN-V08 |
| CA-V14 | Landing y formulario. | Buscar un enlace al acceso de ventas. | No existe; el acceso solo se abre por su dirección propia. | RN-V08 |
| CA-V15 | Dos envíos con los mismos datos. | Abrir la lista. | Aparecen dos filas separadas. | RN-V10 |
| CA-V16 | Correo inexistente, o correo válido con contraseña incorrecta. | Iniciar sesión. | En ambos casos se muestra el mismo mensaje, «Correo o contraseña incorrectos», sin indicar si el correo existe. | RN-V01 |
| CA-V17 | Varios intentos fallidos seguidos. | Iniciar sesión de nuevo con credenciales válidas. | No hay bloqueo por intentos: el acceso se permite (límite declarado de la v1). | RN-V01 |
| CA-V18 | Lista abierta y una solicitud nueva guardada después. | Observar la lista y luego pulsar «Actualizar». | La lista no cambia sola; tras «Actualizar» aparece la solicitud nueva. | RN-V11 |
| CA-V19 | Dos asesoras con la misma solicitud abierta. | Cada una la marca con un estado distinto. | Prevalece el último cambio, sin aviso de conflicto ni bloqueo; la fila muestra el estado guardado por el servidor y, al actualizar, la lista refleja el estado real. | RN-V12 |
| CA-V20 | Sesión de rol «ventas» y ninguna solicitud guardada, o un filtro sin resultados. | Abrir la lista o aplicar el filtro. | Se informa que no hay solicitudes y se muestra una lista vacía, sin error. | RN-V09 |
| CA-V21 | Cuenta válida que no tiene rol «ventas». | Iniciar sesión. | No accede a la lista y ve el mismo mensaje, «Correo o contraseña incorrectos». | RN-V01 |

Los criterios de retención y eliminación no se redactan hasta que la estudiante decida el plazo de retención (RN-V05). El procedimiento manual de eliminación (RN-V06) ocurre fuera del producto y no tiene criterio de aceptación en pantalla.

## Decisions and open questions

**Confirmado por la estudiante (2026-12-04):** D1, D2, D3 y D6 en los términos recogidos arriba. D4 y D5 afectan al formulario.

**Confirmado por la estudiante (2026-12-04, ronda 2):** acceso por dirección propia sin enlace en la landing (1); cuentas creadas por la estudiante, sin autoservicio (2); sin recuperación automática de contraseña y sesión que vence (3); estado reversible sin historial (4); campos, orden y filtro de la lista (5); duplicados aceptados (8); constancia del consentimiento con fecha (10); eliminación manual por titular fuera del producto (11).

**Superadas (historial de la ronda 1):** las preguntas abiertas 1, 3, 4, 6 y 7 de la versión anterior de esta especificación; la 2 quedó resuelta salvo el tiempo de vencimiento de la sesión, el texto del error de inicio de sesión y el bloqueo por intentos, que la ronda 3 resuelve; la propuesta de eliminación manual «por confirmar» pasa a decisión.

**Confirmado por la estudiante (2026-12-04, ronda 3):** la sesión vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales) y vuelve al inicio de sesión sin perder la página (1); mensaje único «Correo o contraseña incorrectos» y sin bloqueo por intentos en la v1, con el bloqueo como requisito antes de usar datos reales (2); lista cargada al abrir y actualizada con el botón «Actualizar», sin actualización automática ni en vivo (3); marcado simultáneo: gana el último cambio, sin aviso ni bloqueo (4).

**Supuestos del builder por validar (no son decisiones):** la numeración de procesos P-07 a P-10, de reglas RN-V01 a RN-V12 y de criterios CA-V01 a CA-V21 es propuesta; la separación en esta especificación nueva sigue la recomendación del explorer.

**Estado:** el estado vigente consta en el harness (`specs_list`); la aprobación es de la estudiante.

**Preguntas abiertas:**

1. Plazo de retención (validación legal; obligatorio antes de datos reales), con el tratamiento de solicitudes «nuevas» nunca atendidas y la elección entre eliminar o anonimizar.
2. ¿Se confirma con el docente que el backend entra en la consigna?
3. Destino de la Política de Privacidad, asunto y cuerpo de los correos y direcciones definitivas.
4. Redacción final del texto de consentimiento ampliado y su revisión legal (afecta al formulario).
5. Plazo de respuesta al titular que pide eliminar sus datos.
6. Efecto sobre los correos ya enviados al titular (no se pueden retirar).

**Superados (historial de la ronda 2):** los cuatro detalles menores que la ronda 2 dejó sin decidir (tiempo de vencimiento de la sesión; texto del error de inicio de sesión y bloqueo por intentos; actualización de la lista ante solicitudes nuevas; resultado de un marcado simultáneo) quedan resueltos por la ronda 3.

**Requisitos antes de usar datos reales (condiciones, no preguntas):** plazo de retención validado, revisión legal del texto de consentimiento ampliado, bloqueo por intentos fallidos de inicio de sesión y revisión del valor de 8 horas de la sesión.
