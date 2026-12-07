# Fase 1 · Definición funcional — Coding Bootcamps ESPOL

*Reconstrucción del 2026-11-12 del estado de la definición al 2026-11-06. El archivo original de esta fase no se conservó: este documento se redacta a partir de los casos de uso aprobados, de las especificaciones vigentes y de la bitácora `docs/proceso.md`, sin inventar conversaciones ni aprobaciones retroactivas. La versión revisada y acumulativa es `fase-02.md`.*

## 1. Identificación del proyecto

| Campo | Valor |
|---|---|
| Nombre del producto | Coding Bootcamps ESPOL — plataforma de promoción y solicitud de información |
| Autoría | Alejandra Bocca (trabajo individual) |
| Cohorte | CB PFSD4 VI Cohorte Frontend React |
| Fecha del documento | 2026-11-12 |
| Versión | 1.0-reconstruida |
| Identificación | Fase 1 · Definición funcional |

## 2. Problema y contexto

La situación que la estudiante describió el 2026-11-05 es la siguiente: el interesado llena un formulario de "Solicitar información" y no recibe ninguna confirmación automática; los datos se acumulan en un archivo CSV/Excel que una asesora de ventas descarga completo todos los días, aunque solo le interese la información nueva que se ha captado; no existe ningún aviso al equipo cuando entra una solicitud; el contacto con el interesado ocurre al día siguiente o varios días después; y no hay un sistema propio que centralice las solicitudes y permita medir la captación.

**Hechos aportados por la estudiante**

- El formulario actual no confirma la recepción al interesado.
- La data se acumula en un archivo CSV/Excel y se descarga completa a diario, incluida la información ya revisada.
- No hay aviso por correo ni por WhatsApp al equipo de ventas.
- La asesora revisa el archivo y contacta al interesado por WhatsApp y luego por llamada, con una demora de uno o varios días.
- No existe un sistema propio de registro, seguimiento ni medición.

**Supuestos por validar**

- Se asume que el volumen diario de solicitudes es manejable por una asesora o un equipo pequeño; no hay cifras que lo respalden.
- Se asume que el interesado espera una confirmación inmediata y que su ausencia afecta la percepción del bootcamp.
- Se asume que la descarga completa diaria es la causa principal de la demora en el contacto, y no la capacidad de atención del equipo.

No se realizaron entrevistas ni se dispone de estadísticas propias del proceso actual. Todo lo anterior proviene de la descripción de la estudiante el 2026-11-05.

## 3. Usuarios y objetivos

| Usuario | Quién es | Objetivo |
|---|---|---|
| Interesado | Persona que quiere información sobre uno de los programas del bootcamp y llena el formulario. | Recibir información del programa y una confirmación de que su solicitud fue recibida, sin quedar en la duda de si el envío funcionó. |
| Asesora de ventas | Persona del equipo comercial que atiende las solicitudes. | Enterarse de inmediato de una solicitud nueva y atenderla sin descargar todo el archivo ni revisar manualmente qué es nuevo. |
| Supervisor | Persona que responde por la captación y la atención del equipo comercial. | Medir cuántas solicitudes entran, de qué programa y en qué estado están, y cómo se está atendiendo, sin depender de archivos descargados. |

## 4. Descripción general de la solución

En lenguaje natural, el recorrido completo que se definió en esta fase es el siguiente. El interesado pide información sobre un programa desde el sitio y recibe una confirmación inmediata de que su solicitud fue recibida. El sistema registra la solicitud y avisa al equipo de ventas en el momento. La asesora atiende la solicitud desde una bandeja compartida, sin descargar el archivo completo, y deja constancia de la atención. El supervisor consulta métricas de captación actualizadas en vivo para saber cuántas solicitudes entran, de qué programa y en qué estado están.

Esta descripción es funcional: no define componentes de interfaz, librerías, lenguajes ni mecanismos de almacenamiento. Tampoco afirma que el producto exista o funcione; describe lo que se definió en la Fase 1.

## 5. Alcance inicial y exclusiones

**Capacidades comprometidas en la versión inicial**

1. El interesado envía una solicitud de información y recibe confirmación.
2. La asesora de ventas recibe y atiende una solicitud nueva desde una bandeja compartida.
3. El supervisor consulta métricas de captación en vivo.

**Exclusiones declaradas**

- Sin pantalla de administración de programas: la lista de programas es fija.
- Sin exportación de datos.
- Sin postulación formal con carga de documentos.

**Mejoras futuras**

- Por definir. En esta fase no se priorizó ningún trabajo posterior a las tres capacidades anteriores.

## 6. Secciones o pantallas previstas

| Sección o pantalla | Propósito | Quién la usa | Información que muestra | Acciones | Casos relacionados |
|---|---|---|---|---|---|
| "Solicitar información" | Recoger la solicitud del interesado y confirmarle la recepción. | Interesado | Formulario con nombre completo, correo, WhatsApp, programa de interés, comentario opcional, ciudad, nivel educativo y "cómo nos conociste"; consentimiento LOPDP en casilla no premarcada; confirmación en pantalla tras el envío. | Completar los campos, aceptar el consentimiento, enviar. | Caso A |
| Bandeja compartida de solicitudes | Centralizar las solicitudes nuevas para que el equipo las atienda sin descargar archivos. | Asesora de ventas y supervisor | Solicitudes con nombre, programa, fecha y hora y datos de contacto; estado de cada una; filtros por programa y estado. | Filtrar, tomar una solicitud, registrar una nota, marcar como atendida; el supervisor puede reasignar. | Caso B, alimentado por el caso A |
| Panel de métricas de captación | Medir la captación y la atención del periodo. | Supervisor | Solicitudes por programa, por fecha y por estado; tasa de atención; rendimiento por asesora; rango por defecto de 30 días. Solo datos agregados, sin datos personales. | Consultar y cambiar el rango de fechas o el programa. | Caso C, alimentado por los casos A y B |

## 7. Casos de uso de la versión inicial

Las fichas se reconstruyen con la redacción que tenían en la Fase 1: formulario de ocho campos, correo real de confirmación, aviso por WhatsApp y bandeja compartida. La Fase 2 revisó ese alcance; en particular, redujo el formulario a cinco campos y dejó fuera la bandeja y las métricas. Los archivos de los casos B y C conservan su contenido de la Fase 1 y están marcados como `superseded`.

### 7.1 Caso A — Interesado envía una solicitud de información y recibe confirmación

Archivo: `docs/use-cases/uc-solicitud-informacion-interesado.md`

| Campo | Contenido en la Fase 1 |
|---|---|
| Identificador | Caso A · `uc-solicitud-informacion-interesado` |
| Actor | Interesado: persona que quiere información sobre un programa del bootcamp. |
| Objetivo | Enviar su solicitud y recibir confirmación de que fue recibida. |
| Inicio | El interesado decide pedir información sobre un programa y abre la sección "Solicitar información". |
| Condiciones previas | El formulario está disponible; el interesado dispone de correo electrónico, WhatsApp y los datos que el formulario pide; los programas se eligen de una lista fija. |
| Pasos | 1. Abre "Solicitar información". 2. Completa nombre completo, correo, WhatsApp, programa de interés, comentario opcional, ciudad, nivel educativo y "cómo nos conociste". 3. Acepta el consentimiento LOPDP en una casilla no premarcada. 4. Envía. 5. Ve la confirmación en pantalla. 6. Recibe un correo de confirmación. |
| Alternativas | Campo obligatorio vacío: se muestra el error y no se envía (el comentario es el único opcional). Los campos obligatorios y el formato del correo se validan según lo acordado y el error se muestra junto al campo. Consentimiento sin marcar: error y no se envía. |
| Restricciones | Ocho campos; solo el comentario es opcional; el consentimiento LOPDP es obligatorio y nunca está premarcado; cada solicitud corresponde a un solo programa; "aplicar" significa solicitar información; la confirmación es correo inmediato más pantalla, sin WhatsApp automático al interesado. |
| Resultado | La solicitud queda registrada y el interesado recibe la confirmación. |
| Criterios observables | El formulario muestra los ocho campos y el consentimiento no premarcado; un envío con los obligatorios completos y el consentimiento marcado produce confirmación en pantalla y correo de confirmación; un envío con un obligatorio vacío o con el consentimiento sin marcar no se completa y muestra el error; la solicitud queda disponible para el caso B. |

Nota de la reconstrucción: la ficha de la Fase 1 no registró qué ve el interesado si falla el envío del correo de confirmación. Ese comportamiento quedó definido en la Fase 2 y no se atribuye a esta fase.

### 7.2 Caso B — Asesora de ventas recibe y atiende una solicitud nueva

Archivo: `docs/use-cases/uc-atencion-solicitud-nueva-asesora.md`

| Campo | Contenido en la Fase 1 |
|---|---|
| Identificador | Caso B · `uc-atencion-solicitud-nueva-asesora` |
| Actor | Asesora de ventas del equipo comercial del bootcamp. |
| Objetivo | Enterarse de inmediato de una solicitud nueva y atenderla sin revisar el archivo del día anterior. |
| Inicio | Un interesado envía una solicitud (caso A) y queda registrada como nueva. |
| Condiciones previas | Existe al menos una asesora y un supervisor con acceso a la bandeja; la solicitud está registrada como nueva con identificador, programa, fecha y datos de contacto; los servicios de correo y WhatsApp están operativos. |
| Pasos | 1. El sistema registra la solicitud como nueva. 2. Envía un aviso inmediato por correo y por WhatsApp al equipo, con referencia a la solicitud, y programa un recordatorio a las 24 horas si sigue sin atenderse. 3. La asesora abre la bandeja compartida. 4. Filtra por programa o estado si lo necesita. 5. Toma la solicitud, que queda asignada a ella. 6. Contacta al interesado por WhatsApp o por llamada. 7. Registra una nota del contacto. 8. Marca la solicitud como atendida. |
| Alternativas | Falla el aviso por correo o por WhatsApp: la solicitud sigue visible como nueva, se reintenta el aviso y se alerta por el otro canal. La solicitud sigue nueva a las 24 horas: se reenvía el aviso. Dos asesoras intentan tomarla: solo una lo consigue. Nadie la atiende: permanece nueva y visible, con recordatorios cada 24 horas. Falla al guardar la nota o el cambio de estado: no se pierde la solicitud y se informa el problema. |
| Restricciones | La bandeja es compartida y la primera asesora que toma la solicitud la atiende; una solicitud atendida no se elimina, deja de listarse como nueva pero permanece en el historial; cada solicitud corresponde a un solo programa y a una sola asesora asignada; el supervisor ve todas y puede reasignar, pero no atender en nombre de otra; el proveedor de WhatsApp se decide en la fase técnica y la integración forma parte del alcance inicial; no se define asignación automática por programa. |
| Resultado | El equipo recibe el aviso; la solicitud aparece en la bandeja sin descargar archivos; al terminar queda asignada, con nota y estado "atendida". |
| Criterios observables | Se envía aviso por correo y por WhatsApp en un tiempo breve; la solicitud nueva aparece con nombre, programa, fecha y hora y datos de contacto; la bandeja filtra por programa y por estado; tomar la solicitud la asigna; dos asesoras no pueden tomarla a la vez; la nota y el estado "atendida" la retiran de las nuevas; si falla un aviso, la solicitud sigue nueva; no hace falta descargar el archivo completo; a las 24 horas sin atender se reenvía el aviso. |

### 7.3 Caso C — Supervisor consulta métricas de captación en vivo

Archivo: `docs/use-cases/uc-metricas-captacion-vivo.md`

| Campo | Contenido en la Fase 1 |
|---|---|
| Identificador | Caso C · `uc-metricas-captacion-vivo` |
| Actor | Supervisor del equipo comercial del bootcamp. |
| Objetivo | Medir y analizar la captación y la atención de solicitudes en vivo, sin depender de archivos descargados. |
| Inicio | El supervisor necesita revisar el desempeño de la captación o del equipo de ventas. |
| Condiciones previas | Existen solicitudes registradas por el caso A y estados de atención generados por el caso B; el supervisor tiene acceso al panel; los datos están disponibles y actualizados. |
| Pasos | 1. Abre el panel; por defecto se muestran los últimos 30 días. 2. Ve las solicitudes por programa, por fecha y por estado. 3. Ve la tasa de atención del periodo. 4. Ve el rendimiento por asesora. 5. Cambia el rango de fechas o el programa si lo necesita. 6. El panel se actualiza solo cuando entra una solicitud o cambia un estado. 7. Interpreta la información y decide; no modifica solicitudes. |
| Alternativas | Sin datos en el periodo o filtro: estado vacío claro, sin cifras inventadas. Falla la actualización automática: se indica la fecha y hora de la última actualización disponible. Datos incompletos o inconsistentes: se muestra lo disponible y no se bloquea la consulta. Si hace falta el detalle de una solicitud, se consulta en la bandeja del caso B. |
| Restricciones | Solo el supervisor accede; las métricas se calculan a partir de las solicitudes y sus estados y no se editan a mano; el panel es de solo lectura; muestra solo datos agregados, sin datos personales; el rango por defecto es de 30 días; no se define la tecnología de actualización, la exportación ni reportes en PDF. |
| Resultado | El supervisor ve en un panel las solicitudes por programa, fecha y estado, la tasa de atención y el rendimiento por asesora, y las cifras cambian solas. |
| Criterios observables | Ve el total por programa, fecha y estado; ve la tasa de atención del periodo; ve cuántas atendió cada asesora; puede filtrar por rango y por programa; las cifras se actualizan sin recargar; hay estado vacío claro; una asesora sin rol de supervisor no entra; obtiene la información sin descargar archivos; al abrir se muestran 30 días; no hay datos personales ni detalle de solicitud. |

## 8. Decisiones y preguntas pendientes

**Decisiones confirmadas**

| Fecha | Decisión |
|---|---|
| 2026-11-05 | La idea se separa en tres casos de uso independientes: A, B y C. |
| 2026-11-05 | El formulario del caso A tiene ocho campos: nombre completo, correo, WhatsApp, programa de interés, comentario opcional, ciudad, nivel educativo y "cómo nos conociste". |
| 2026-11-06 | Confirmación al interesado = correo inmediato más pantalla, sin WhatsApp automático al interesado. |
| 2026-11-06 | Todos los campos son obligatorios excepto el comentario. |
| 2026-11-06 | El consentimiento LOPDP es obligatorio y va en una casilla no premarcada. |
| 2026-11-06 | "Aplicar" significa solicitar información. |
| 2026-11-06 | Si falla el aviso al bootcamp, se registra, se reintenta y se alerta. |
| 2026-11-06 | Bandeja compartida; el aviso al equipo es por correo y WhatsApp; "atender" = tomar, registrar nota y marcar atendida; filtros por programa y estado. |
| 2026-11-06 | Si una solicitud sigue nueva a las 24 horas, se reenvía el aviso. Las asesoras ven y atienden; el supervisor ve todas y puede reasignar, sin atender en nombre de otra. |
| 2026-11-06 | El actor del caso C es el supervisor; métricas por programa, fecha y estado, tasa de atención y rendimiento por asesora; actualización automática; sin exportación; rango por defecto de 30 días; panel solo agregado. |
| 2026-11-06 | Programas como lista fija, sin pantalla de administración en la v1. |
| 2026-11-06 | La integración real de WhatsApp forma parte del alcance de la v1; el proveedor se decide en la fase técnica. |
| 2026-11-06 | Un solo aviso interno, el del caso B; el caso A deja de enviar copia al bootcamp. |

**Supuestos por validar**

| Supuesto | Caso afectado |
|---|---|
| El aviso incluye nombre y programa, pero no todos los datos personales del interesado. | B |
| La nota del contacto es texto libre. | B |
| La asesora contacta al interesado fuera del sistema y solo registra el resultado. | B |
| La tasa de atención es la proporción de solicitudes atendidas sobre las nuevas del periodo. | C |
| El rendimiento por asesora cuenta las solicitudes marcadas como atendidas por cada una. | C |

**Preguntas abiertas**

| Pregunta | Caso afectado |
|---|---|
| ¿Qué programas estarán disponibles al inicio? *Pendiente: lista definitiva de programas de la versión inicial.* | A, B, C |
| ¿El texto de consentimiento y la Política de Privacidad tienen revisión legal? *Pendiente: revisión legal del texto de consentimiento LOPDP.* | A |
| ¿Cuál es el correo de contacto para ejercer los derechos LOPDP? *Pendiente: correo de contacto para ejercer los derechos LOPDP.* | A |
| ¿Hay un tiempo máximo de atención o escalamiento además del recordatorio de 24 horas? | B |
| ¿Qué se registra si el interesado no responde? | B |
| ¿Los recordatorios se repiten cada 24 horas sin límite o se detienen tras varios intentos? | B |
| ¿La tasa de atención y el rendimiento deben medirse con otra fórmula, por ejemplo contactos realizados y no solo solicitudes atendidas? | C |

## 9. Decisiones propias y uso de IA

*Redactada por Alejandra Bocca el 2026-12-02 con sus propias respuestas. Describe la Fase 1 tal como se definió; los cambios posteriores están en `fase-02.md`.*

**Agente y comprobación de AHK**

Usé OpenCode y comprobé la versión con `ahk --version`, que devolvió 3.0.0. Este documento lo terminé el 2026-12-02 con Claude Code y AHK 3.7.0, con autorización del docente.

**Decisiones que tomé y por qué**

- Excluí la postulación formal con carga de documentos, porque quiero facilitar la solicitud de información para que sea rápida y accesible.
- La confirmación por correo y en pantalla al interesado es importante porque es una manera de hacer un primer contacto y comenzar el seguimiento.
- Sin WhatsApp al interesado, porque luego una asesora se comunicará por ese medio; así comenzamos una conversación con un humano.
- El consentimiento debe ser obligatorio porque tratamos con datos y es importante tener ese consentimiento.

**Propuesta del agente o alternativa evaluada**

No hubo una propuesta del agente que yo rechazara. La copia del correo al bootcamp era parte de mi idea inicial. En la Fase 1 evalué dos alternativas: enviar copia del correo de confirmación al bootcamp desde el caso A, o dejar un solo aviso interno desde el caso B, por correo y WhatsApp al equipo de ventas. Elegí la segunda; no registré el motivo en ese momento. Revisándolo hoy, creo que el correo de confirmación sí debe llegar también al bootcamp como un aviso para que los asesores puedan estar atentos de un nuevo registro; la notificación solo por correo está bien, y una notificación también al WhatsApp sería redundante.

**Recorrido principal**

El usuario interesado abre Solicitar información, completa los datos de los 8 campos, y sí, solo el comentario es opcional, el usuario marca la casilla de consentimiento y al terminar el proceso recibe confirmación en pantalla y correo de confirmación. La solicitud queda registrada y disponible para que la asesora la tome desde la bandeja compartida, donde podrá consultar quién entró y qué respondió. Las métricas de las solicitudes recibidas las consulta el supervisor en el panel de métricas.

**Situación alternativa**

Si intenta enviar sin marcar el consentimiento, la solicitud no se envía y aparecerá un mensaje haciendo notar que falta marcar ese campo.

**Lo que sigue sin validar**

- La lista definitiva de programas.
- La revisión legal del texto de consentimiento LOPDP.

**Ayuda que recibí de la IA**

Preguntas, ordenar ideas y detectar contradicciones.

## 10. Fuentes y comprobaciones de esta fase

| Fuente o comprobación | Resultado | Límite |
|---|---|---|
| `docs/use-cases/uc-solicitud-informacion-interesado.md` (caso A) | Ficha del interesado, aprobada en la Fase 1 el 2026-11-06. | Su redacción actual corresponde a la Fase 2 (cinco campos); este documento reconstruye la versión de ocho campos. El 2026-12-02 la estudiante reabrió este caso para el producto vigente (aviso por correo al equipo de ventas); hoy figura como `needs-decision` hasta su nueva aprobación. Ese cambio no altera lo descrito en esta Fase 1. |
| `docs/use-cases/uc-atencion-solicitud-nueva-asesora.md` (caso B) | Ficha de la asesora con bandeja, aviso y recordatorio de 24 horas. | Hoy figura como `superseded`: quedó fuera del alcance de la v1 en la Fase 2. |
| `docs/use-cases/uc-metricas-captacion-vivo.md` (caso C) | Ficha del supervisor con panel de métricas en vivo. | Hoy figura como `superseded`: quedó fuera del alcance de la v1 en la Fase 2. |
| `docs/proceso.md` | Bitácora de decisiones del 2026-11-05 y del 2026-11-06, y registro de la reconstrucción. | Es un registro de trabajo, no una fuente externa. |
| `ahk --version` | `3.0.0` | Confirma la versión del CLI; no valida el producto. |
| `node --version` | `v22.22.0` | Toolchain aislado del proyecto. |
| `pnpm --version` | `11.17.0` | Coincide con la versión exigida. |
| Plantilla abierta en el navegador | Registrado el 2026-11-05: `http://127.0.0.1:5173` respondió `200`, título `proyecto-bootcamp`, `#root` presente. | Confirma el arranque inicial de React; no prueba funcionalidades del producto. No se re-ejecutó el 2026-12-02. |
| `ahk doctor` | Agentes y skills OK. | No prueba las decisiones del producto. |
| `specs.list` por MCP | Devuelve los seis documentos del proyecto en el estado del 2026-11-12: dos casos aprobados, dos casos `superseded` y dos especificaciones `approved`. En la Fase 1 solo existían los tres casos de uso originales. | No valida su contenido. |
| `specs.validate` | Válido. | Comprueba estructura y enlaces, no la calidad de las decisiones. |
| `pnpm build` de la plantilla | Registrado el 2026-11-05: `tsc -b` y `vite build` completan y generan `dist/`. | En esta reconstrucción **no se re-ejecutó**. Comprueba el build de la plantilla, no funcionalidades del producto. |
| `ahk health` | **Falla** por un bug de AHK 3.0.0 en Windows: `dist/cli.js:4408`, `spawn` con `call "<path>"`. | No se declara un pase que no ocurrió. El build de la plantilla consta como registrado el 2026-11-05 y **no se re-ejecutó** en esta reconstrucción. |
| `ahk --version` (2026-12-02) | `3.7.0`, versión autorizada por el docente para terminar este documento con Claude Code. | Confirma la versión del CLI usada en la retoma; las comprobaciones de la Fase 1 se hicieron con 3.0.0. |
| `ahk doctor` y `specs.list` por MCP (2026-12-02) | Agentes y skills OK con AHK 3.7.0; `specs.list` responde con los casos y especificaciones del proyecto, sin diagnósticos. | No prueban las decisiones del producto. |
| Health con `pnpm build` (2026-12-02) | **Pasa** con AHK 3.7.0 (`health.run`, código 0, 2026-12-02T16:16:38Z). | Comprueba el build de la plantilla, no funcionalidades del producto. Los fallos con 3.0.0 se conservan como ocurrieron. |
| Lectura final del documento | Hecha: la estudiante confirmó el 2026-12-02 que leyó el Markdown completo. | Comprueba títulos, referencias y coherencia con sus decisiones; no prueba funcionalidades del producto. |

<!-- AHK-LEARNING-CHECKPOINT: F1-RECONSTRUCCION reconstruido el 2026-11-12; no sustituye a fase-02.md -->
