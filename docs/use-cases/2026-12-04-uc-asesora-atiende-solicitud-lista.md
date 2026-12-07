---
slug: "uc-asesora-atiende-solicitud-lista"
title: "Asesora de ventas consulta la lista de solicitudes y marca las atendidas"
description: "La asesora de ventas entra por una dirección propia (sin enlace en la landing) con una cuenta de rol «ventas» creada por la estudiante, ve la lista de solicitudes guardadas por el formulario (con filtro por estado) y marca cada una como «atendida» o la devuelve a «nueva», sin asignación, notas ni historial. Reemplaza de forma reducida al caso retirado de la bandeja de asesora."
spec_kind: use-case
status: approved
created_at: "2026-12-04T20:37:54.173Z"
last_updated: "2026-12-04T21:34:05.018Z"
---
## Actor, goal, and trigger

- **Actor principal:** asesora de ventas de Coding Bootcamps ESPOL, con una cuenta de rol «ventas» (D2, 2026-12-04).
- **Objetivo:** ver las solicitudes de información guardadas por el formulario y marcar cuáles ya atendió.
- **Disparador:** la asesora abre la dirección propia del acceso de ventas para revisar solicitudes. Esa dirección no se enlaza desde la landing (decisión 1, ronda 2).

## Preconditions and main flow

**Condiciones previas**

- La asesora tiene una cuenta de rol «ventas» creada por la estudiante. No hay autoservicio de registro ni gestión de usuarios (decisión 2; la gestión de usuarios es mejora futura).
- Existen solicitudes guardadas por el formulario (caso `uc-solicitud-informacion-interesado`). En la v1 son solo datos de prueba (D6).

**Recorrido principal**

1. La asesora abre la dirección del acceso de ventas (tercera pantalla del producto).
2. La asesora inicia sesión con su cuenta.
3. El producto muestra la lista de solicitudes guardadas. Cada fila muestra fecha, nombre, correo, teléfono, programa, mensaje completo y estado («nueva» o «atendida»). Las nuevas van primero y, dentro de cada estado, las más recientes arriba. La lista se puede filtrar por estado (todas, nuevas, atendidas); no hay filtro por programa (decisión 5). La lista se carga al abrir la pantalla; para ver solicitudes recién llegadas, la asesora pulsa el botón «Actualizar». No se actualiza sola ni en vivo (ronda 3, decisión 3).
4. La asesora atiende a la persona por sus propios medios (fuera del producto) y marca la solicitud como «atendida». Si se equivocó, puede devolverla a «nueva» (decisión 4).
5. El producto conserva el estado: tras recargar, la solicitud sigue con el estado marcado.
6. La asesora cierra sesión, o la sesión vence y el producto pide iniciar sesión de nuevo (decisión 3). La sesión vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales) y, al vencer, la asesora vuelve al inicio de sesión sin perder la página (ronda 3, decisión 1).

## Alternatives, failures, and rules

- **Credenciales inválidas:** el producto no abre la sesión y muestra siempre el mismo mensaje, «Correo o contraseña incorrectos», para cualquier fallo y sin revelar si el correo existe. En la v1 no hay bloqueo por intentos; el bloqueo es requisito antes de usar datos reales (ronda 3, decisión 2).
- **Sin sesión:** no se muestra la lista ni ningún dato de solicitudes; solo el acceso.
- **Cuenta sin rol «ventas»:** no accede a la lista y el producto muestra el mismo mensaje, «Correo o contraseña incorrectos».
- **Contraseña olvidada:** no hay recuperación automática; la estudiante la restablece a mano (decisión 3).
- **Sesión vencida:** la lista deja de mostrarse y se pide iniciar sesión de nuevo; al iniciar, la asesora vuelve a la página en la que estaba.
- **Lista vacía:** se muestra que no hay solicitudes. Un filtro sin resultados se muestra igual como lista vacía.
- **Falla la carga de la lista:** se muestra un error visible; no se muestra una lista parcial como si fuera completa.
- **Falla al marcar:** la solicitud conserva su estado anterior y se avisa del error.
- **Dos asesoras marcan la misma solicitud:** cualquier cuenta de ventas puede marcar (decisión 4) y no hay historial de quién ni cuándo. Si dos asesoras marcan la misma solicitud a la vez, gana el último cambio, sin aviso de conflicto ni bloqueo; tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar (ronda 3, decisión 4).
- **Duplicados:** una misma persona puede aparecer en varias filas separadas; es una limitación declarada de la v1 (decisión 8).
- **Regla (D3 y decisión 4):** la asesora solo ve la lista y marca «nueva» o «atendida»; el estado es reversible. No hay asignación de solicitudes, notas, recordatorios, métricas ni historial de quién o cuándo marcó.
- **Regla (D2):** solo las cuentas de rol «ventas» ven la lista; ocultar elementos en pantalla no es un permiso: sin sesión no se muestran los datos.
- **Regla (D6):** las solicitudes se conservan solo el tiempo necesario para atenderlas y luego se eliminan o anonimizan, con revisión periódica. El plazo está pendiente de validación legal y es obligatorio antes de usar datos reales; mientras tanto solo hay datos de prueba. El tratamiento de solicitudes «nuevas» nunca atendidas depende de ese plazo y sigue por definir.
- **Regla (decisión 11):** si un titular pide eliminar sus datos, escribe al correo de contacto LOPDP y la estudiante elimina o anonimiza su registro; es un procedimiento manual fuera del producto. Una función de eliminación dentro del producto es mejora futura.
- **Límite:** este caso no incluye supervisor, métricas en vivo, filtro por programa, filtros avanzados, asignación, notas, historial de marcado, recordatorios de 24 h ni WhatsApp.

## Observable outcome and acceptance criteria

**Resultado observable**

- La asesora ve la lista de solicitudes solo con sesión de rol «ventas».
- Cada solicitud muestra «nueva» o «atendida», y el estado marcado persiste al recargar.

**Criterios de aceptación**

1. Sin sesión de rol «ventas» no se muestra ninguna solicitud.
2. Con credenciales válidas de rol «ventas» se muestra la lista de solicitudes guardadas.
3. Una solicitud recién guardada aparece con estado «nueva».
4. La asesora puede marcar una solicitud como «atendida» y el estado se mantiene tras recargar.
5. Si falla el marcado, la solicitud conserva su estado anterior y se muestra un error.
6. Si falla la carga de la lista, se muestra un error visible.
7. No existen en la pantalla asignación, notas ni métricas.
8. La asesora puede devolver una solicitud «atendida» a «nueva» y el estado se mantiene tras recargar; la pantalla no muestra quién ni cuándo marcó.
9. Cada fila muestra fecha, nombre, correo, teléfono, programa, mensaje completo y estado.
10. Las solicitudes «nuevas» aparecen antes que las «atendidas» y, dentro de cada estado, las más recientes arriba.
11. El filtro por estado ofrece «todas», «nuevas» y «atendidas» y muestra solo las del estado elegido; no existe filtro por programa.
12. La sesión vence a las 8 horas desde el inicio de sesión y, al vencer, la lista deja de mostrarse y se pide iniciar sesión de nuevo; al iniciar, se vuelve a la página en la que estaba.
13. El acceso de ventas no tiene enlace en la landing ni en el formulario.
14. No existe pantalla de registro de cuentas ni de gestión de usuarios.
15. Con un correo inexistente o con una contraseña incorrecta se muestra el mismo mensaje, «Correo o contraseña incorrectos», sin indicar si el correo existe; no hay bloqueo por intentos en la v1.
16. La lista se carga al abrir la pantalla, no cambia sola y, al pulsar «Actualizar», muestra las solicitudes recién guardadas.
17. Si dos asesoras marcan la misma solicitud a la vez, prevalece el último cambio, sin aviso de conflicto ni bloqueo; la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar.
18. Si no hay solicitudes guardadas, o un filtro no tiene resultados, se informa que no hay solicitudes y se muestra una lista vacía, sin error.
19. Con una cuenta válida sin rol «ventas» no se accede a la lista y se muestra el mismo mensaje, «Correo o contraseña incorrectos».

## Decisions and open questions

**Confirmado por la estudiante (2026-12-04)**

1. D1: el producto guarda las solicitudes y ventas las lista.
2. D2: acceso con login y cuentas de rol «ventas».
3. D3: la asesora ve la lista y marca «nueva» o «atendida», sin asignación ni notas.
4. D6: solo datos de prueba; retención pendiente de validación legal y obligatoria antes de datos reales; eliminar o anonimizar tras atender con revisión periódica; pedidos de eliminación de titulares atendidos.
5. El caso `uc-atencion-solicitud-nueva-asesora` sigue `superseded` y no se reabre: este caso lo reemplaza de forma reducida. El caso de métricas (`uc-metricas-captacion-vivo`) sigue `superseded`.

**Confirmado por la estudiante (2026-12-04, ronda 2)**

1. Acceso por una dirección propia, sin enlace en la landing; RN-C03, CA-42 y la landing no cambian. Resuelve la pregunta abierta 1.
2. Las cuentas las crea la estudiante, sin autoservicio ni gestión de usuarios (mejora futura). Resuelve parte de la pregunta 2.
3. Sin recuperación automática de contraseña (la estudiante la restablece a mano); la sesión vence y pide iniciar sesión de nuevo; tiempo de vencimiento por definir (superado: lo fija la ronda 3 en 8 horas). Resuelve parte de la pregunta 2.
4. Estado reversible: cualquier cuenta de ventas marca «atendida» y puede volver a «nueva»; sin historial de quién ni cuándo. Resuelve la pregunta 3.
5. Lista: fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado (todas, nuevas, atendidas); sin filtro por programa. Resuelve la pregunta 4.
6. Duplicados aceptados en la v1 como filas separadas; limitación declarada (decisión 8).
7. Eliminación por titular: procedimiento manual fuera del producto (titular escribe al correo LOPDP; la estudiante elimina o anonimiza); función en el producto es mejora futura (decisión 11). Resuelve la pregunta 6.

**Confirmado por la estudiante (2026-12-04, ronda 3)**

1. La sesión de ventas vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales); al vencer, la asesora vuelve al inicio de sesión sin perder la página. Resuelve el tiempo de vencimiento de la decisión 3 de la ronda 2.
2. Inicio de sesión fallido: mensaje único «Correo o contraseña incorrectos» para cualquier fallo, sin revelar si el correo existe; sin bloqueo por intentos en la v1; el bloqueo por intentos queda como requisito antes de usar datos reales.
3. La lista se carga al abrir la pantalla y se actualiza de forma manual con el botón «Actualizar»; no se actualiza sola ni en vivo.
4. Marcado simultáneo: gana el último cambio, sin aviso de conflicto ni bloqueo; tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar.

**Superadas (historial de la ronda 1):** las preguntas abiertas 1, 2 (parcial), 3, 4 y 6 de este caso quedan resueltas por las decisiones anteriores; la propuesta «procedimiento manual por confirmar» pasa a decisión confirmada.

**Superados (historial de la ronda 2):** los cuatro detalles menores que la ronda 2 dejó sin decidir (tiempo de vencimiento de la sesión; texto del error de inicio de sesión y bloqueo por intentos; actualización de la lista ante solicitudes nuevas; resultado de un marcado simultáneo) quedan resueltos por la ronda 3.

**Estado del caso:** el estado vigente consta en el harness (`specs_list`); la aprobación es de la estudiante.

**Preguntas abiertas (sin decidir)**

1. Plazo de retención (validación legal; obligatorio antes de datos reales), incluido el tratamiento de solicitudes «nuevas» nunca atendidas.
2. ¿Se confirma con el docente que el backend entra en la consigna?
3. Destino de la Política de Privacidad, asunto y cuerpo de los correos y direcciones definitivas (afectan al formulario).
4. Redacción final del texto de consentimiento ampliado y su revisión legal (afecta al formulario).
5. Plazo de respuesta al titular que pide eliminar sus datos.
6. Efecto sobre los correos ya enviados al titular (no se pueden retirar).

**Requisitos antes de usar datos reales (condiciones, no preguntas):** plazo de retención validado, revisión legal del consentimiento ampliado, bloqueo por intentos fallidos de inicio de sesión y revisión del valor de 8 horas de la sesión.
