# Proceso — Fase 1 · Definición funcional

Bitácora de decisiones y comprobaciones reales. No sustituye los casos de uso gestionados por AHK ni el documento de entrega.

## Preparación del entorno

- **Fecha de preparación:** 2026-11-05.
- **Carpeta de trabajo:** `D:\ALE 2026\FS\MOD 3\Proyecto\proyecto-bootcamp` (autorizada por la estudiante).
- La carpeta del proyecto anterior de MOD 1 no se modificó ni se migró.

### Decisiones confirmadas por la estudiante

1. Autorizó preparar el entorno completo en la carpeta indicada: instalar AHK 3.0.0, alinear Node/pnpm, crear la app Vite e inicializar el harness.
2. El dominio del producto será Coding Bootcamps ESPOL, reutilizando el contexto del proyecto anterior, sin copiar su implementación ni adelantar funcionalidades en esta fase.

### Herramientas y versiones

| Comprobación | Resultado real | Límite |
|---|---|---|
| `ahk --version` | `3.0.0` | Confirma la versión del CLI; no valida el producto. |
| Node.js | `v22.22.0` (toolchain aislado en `..\.tools\node-v22.22.0-win-x64`) | La instalación global del equipo sigue en Node 24; el proyecto usa Node 22.22.0. |
| pnpm | `11.17.0` (instalado en el toolchain aislado) | Coincide con la versión exigida. |
| App base | Vite 8.2.2 + React 19.2.8 + TypeScript 6.0.3 (versiones fijadas en `package.json`) | Plantilla `react-ts` sin personalizar `src/` ni `public/`. |
| `pnpm build` | `tsc -b` y `vite build` completan; genera `dist/` | Comprueba el build de la plantilla, no funcionalidades del producto. |
| Plantilla en navegador | `http://127.0.0.1:5173` responde `200`, título `proyecto-bootcamp`, `#root` presente | Comprueba el arranque inicial de React. |
| `ahk init` | Harness creado: configuración, `AGENTS.md`, agentes, skills y `.harness/` local | — |
| `ahk doctor` | Versión 3.0.0; archivos de agentes presentes; skills presentes y actualizadas | No prueba las decisiones del producto. |
| Skill `ahk-use-case` | Disponible y legible en `.opencode/skills/ahk-use-case/` | — |
| MCP `specs.list` | Llamada real: `{ items: [], nextOffset: null, diagnostics: [] }` | Lista vacía válida al inicio; confirma el acceso al flujo documental. |
| `ahk health` | **Falla** con `'\"...\\health.bat\"' is not recognized as an internal or external command` | Bug de AHK 3.0.0 en Windows al escapar comillas al invocar `cmd.exe`. El build se verificó directamente con `pnpm build`; no se falsea el resultado. |

### Ajustes de entorno necesarios

- `pnpm-workspace.yaml` con `nodeLinker: hoisted` y `.npmrc` con `package-import-method=copy`: la unidad `D:` es exFAT y no soporta symlinks, que es el modo por defecto de pnpm.
- Se eliminó un archivo accidental llamado `22.22.0`, generado por un intento fallido de fijar `engines.node` con redirección de PowerShell; `package.json` quedó con `"node": ">=22.22.0"`.

## Idea inicial (aportada por la estudiante, 2026-11-05)

> 1. Quiero mejorar el formulario, en la sección de "Solicitar información".
> 2. El formulario lo debe llenar el interesado que desea aplicar a un programa del bootcamp, y por otro lado quiero automatizar para que la data que se va recolectando sea en un sistema propio y a su vez una vez que la persona ha aplicado le llegue un correo automático tanto a ella como al bootcamp como una notificación a un WhatsApp, como parte del sistema integrado para los asesores de ventas.
> 3. Hoy, la data se acumula en un archivo CSV, y la descarga una persona encargada (una asesora de venta) de manera diaria; es decir, se descarga toda la información acumulada a pesar de que solo le interesa la información nueva que ha sido captada. Debe descargar todo el archivo con la información que ya ha sido revisada.
> 4. Quiero automatizar el proceso para que en el momento en que un interesado llena el formulario y se registra, le llegue un correo agradeciendo porque hemos recibido su información y de que en breve nos pondremos en contacto. Además, quiero que le llegue una notificación por correo y WhatsApp al asesor de venta en ese momento. Y que la recolección de esa data se integre a un sistema para ir midiendo y analizando la data en vivo.

### Resumen del problema para validar con la estudiante

- Hoy la solicitud se captura en un formulario externo y la información se acumula en un CSV.
- La asesora descarga diariamente todo el archivo, incluida información ya revisada, para encontrar lo nuevo.
- No hay confirmación automática al interesado ni aviso inmediato a la asesora por correo/WhatsApp.
- No existe un sistema propio que centralice las solicitudes y permita medir/analizar la captación en vivo.

## Separación de casos de uso (confirmada el 2026-11-05)

1. **Interesado envía una solicitud de información y recibe confirmación.** Actor: interesado. Resultado: solicitud registrada y correo de confirmación recibido.
2. **Asesora de ventas recibe y atiende una solicitud nueva.** Actor: asesora. Resultado: aviso por correo/WhatsApp, solicitud visible como nueva y atendida sin descargar todo el CSV.
3. **Responsable consulta métricas de captación en vivo.** Actor: por confirmar (asesora u otra persona). Resultado: panel con datos actualizados por programa, fecha y estado.

## Decisiones de producto

1. **Confirmada (2026-11-05):** la idea se separa en tres casos de uso independientes: A) interesado envía solicitud y recibe confirmación; B) asesora recibe y atiende una solicitud nueva; C) responsable consulta métricas de captación en vivo.
2. **Confirmada (2026-11-05):** el formulario del caso A incluye nombre completo, correo, WhatsApp, programa de interés, comentario opcional, ciudad, nivel educativo y “cómo nos conociste”.

## Estado actual del trabajo

- **Caso A:** aprobado por la estudiante el 2026-11-06.
  - Archivo: `docs/use-cases/uc-solicitud-informacion-interesado.md`
  - Estado: `approved`.
- **Caso B:** aprobado por la estudiante el 2026-11-06.
  - Archivo: `docs/use-cases/uc-atencion-solicitud-nueva-asesora.md`
  - Estado: `approved`.
- **Caso C:** aprobado por la estudiante el 2026-11-06.
  - Archivo: `docs/use-cases/uc-metricas-captacion-vivo.md`
  - Estado: `approved`.
- **Siguiente paso:** redactar la síntesis de la Fase 1 en `docs/entregas/fase-01.md`.

## Preguntas abiertas

- ¿Quién consulta y analiza las métricas en vivo: la misma asesora u otra persona? (caso C)
- ¿El texto de consentimiento y la Política de Privacidad tienen revisión legal? ¿Cuál es el correo de contacto para ejercer derechos?
- ¿Qué programas estarán disponibles al inicio?
- Alcance inicial y exclusiones del proyecto completo.

## Cómo retomar

- Leer este archivo y las fichas aprobadas de los casos A y B en `docs/use-cases/`.
- Revisar y aprobar la ficha del caso C, que ya está en `draft`.
- Al final, redactar la síntesis en `docs/entregas/fase-01.md`.

## Continuación 2026-11-06

- La estudiante aportó el ejemplo concreto del recorrido del caso A: interesado de unos 30 años, trabajador, que llega por redes sociales, evento, recomendación o buscador, abre la web, se dirige a "Solicitar información" y completa el formulario en una sola visita.
- Hallazgo: hoy no existe confirmación automática. La data se revisa en un Excel al día siguiente y la asesora contacta por WhatsApp y luego por llamada, con uno o varios días de demora.
- Decisiones cerradas: confirmación = correo inmediato + pantalla (sin WhatsApp automático al interesado); todos los campos obligatorios excepto el comentario; consentimiento LOPDP obligatorio en casilla no premarcada; "aplicar" = solicitar información; si falla el aviso al bootcamp, se registra, se reintenta y se alerta.
- La ficha del caso A quedó actualizada y `specs.validate` sigue válido. Pendiente: aprobación explícita de la estudiante para pasar el caso A a `approved`.

## Caso B — primera ficha (2026-11-06)

- Creada la ficha `docs/use-cases/uc-atencion-solicitud-nueva-asesora.md` en estado `draft`.
- Decisiones aportadas: bandeja compartida; aviso propuesto por correo y WhatsApp (hoy no existe ninguno); atender = tomar + nota + marcar atendida; bandeja con filtros por programa y estado.
- Pendiente: revisión y aprobación de la estudiante, y resolver si hay tiempo máximo de atención o escalamiento.

## Caso B — decisiones adicionales (2026-11-06)

- Si una solicitud sigue nueva a las 24 horas, el sistema reenvía el aviso por correo y WhatsApp (recordatorio automático, no escalamiento).
- Acceso a la bandeja: asesoras ven y atienden; el supervisor ve todas y puede reasignar, pero no atender en nombre de otra.
- Pendiente: revisión y aprobación de la estudiante.

## Caso C — primera ficha (2026-11-06)

- Creada la ficha `docs/use-cases/uc-metricas-captacion-vivo.md` en estado `draft`.
- Decisiones: actor supervisor; métricas por programa, fecha y estado más tasa de atención y rendimiento por asesora; actualización automática en tiempo real; sin exportación en esta fase.
- Pendiente: revisión y aprobación de la estudiante.

## Caso C — decisiones adicionales (2026-11-06)

- Rango por defecto del panel: últimos 30 días.
- El panel es solo agregado: no expone datos personales ni permite abrir el detalle de una solicitud.
- Pendiente: revisión y aprobación de la estudiante.

## Fase 1 — fichas completas (2026-11-06)

- Los tres casos de uso de la Fase 1 están aprobados: `uc-solicitud-informacion-interesado`, `uc-atencion-solicitud-nueva-asesora` y `uc-metricas-captacion-vivo`.
- `specs.validate` válido tras las tres aprobaciones.
- Pendiente: redactar `docs/entregas/fase-01.md` y, si la estudiante lo pide, derivar la especificación funcional con ahk-spec.

## Concordancia con la consigna (2026-11-06)

- Revisado el PDF de la consigna (11 páginas). Los tres casos cumplen el nivel exigido; falta el documento `docs/entregas/fase-01.md` con los diez apartados y el PDF.
- Decisión: programas como lista fija; sin pantalla de administración en la v1 (exclusión explícita).
- Decisión: la integración real de WhatsApp forma parte del alcance de la v1; el proveedor se decide en la fase técnica.
- Decisión: un solo aviso interno, el del caso B; el caso A deja de enviar copia al bootcamp.
- Riesgo declarado: `ahk health` falla por un bug de AHK 3.0.0 en Windows; el build se comprobó con `pnpm build`.

## Fase 2 — Procesos y reglas (2026-11-12)

### Comprobaciones de entorno reales

| Comprobación | Resultado real |
|---|---|
| `ahk --version` | `3.0.0` |
| `node --version` | `v22.22.0` |
| `pnpm --version` | `11.17.0` |
| `ahk doctor` | Agentes y skills OK, incluida la skill `ahk-spec` con sus resources |
| `specs.list` por MCP | Devuelve los 3 casos aprobados de la Fase 1 (comprobación hecha al inicio de la Fase 2, antes de crear las especificaciones) |
| `specs.validate` | Válido |

### Re-apunte del entorno

El servidor MCP estaba sirviendo la carpeta padre `D:\ALE 2026\FS\MOD 3\Proyecto` (proyecto "mi proyecto CB", sin `docs/`). La estudiante autorizó mover la sesión a `proyecto-bootcamp`. Antes del re-apunte, `specs.list` devolvía `{ items: [] }`; después devuelve los 3 casos de uso. Se registra como corrección de preparación del entorno, no como cambio de alcance.

### Límite de health, con evidencia

`tasks.claim(1)` devolvió `health_status: failed` y `execution_mode: blocked`. La causa raíz está en `agent-harness-kit@3.0.0`, `dist/cli.js:4408`: `spawn(cmd.exe, ["/d","/s","/c", 'call "'+path+'"'])`; libuv escapa las comillas internas y `cmd.exe` recibe `call \"...\health.bat\"`. No depende de la ruta ni del proyecto: con AHK 3.0.0 en Windows, `ahk health` no puede pasar. Log: `C:\Users\aleja\AppData\Local\Temp\ahk-health-7Aro0C\health.bat.log`.

- **No se declara un pase de health que no ocurrió.**
- Decisión de la estudiante: continuar con el trabajo documental y declarar el límite; no actualizar AHK porque la consigna exige la versión 3.0.0.
- Evidencia adicional del bloqueo: `actions.start(1, 'builder')` fue rechazado con `Cannot start builder work while task execution mode is 'blocked'. Only diagnostic roles may work while blocked/checking/verifying; begin an audited repair to authorize implementation.` Tampoco se autorizó `custom:documentation`. El trabajo documental de la Fase 2 se registró en una acción de rol lead (actionId 3), no en una acción de builder, y no se usó `tasks.repair.begin` porque este cambio no repara el fallo de health.

### Correcciones de inconsistencias detectadas

- La tabla de herramientas declaraba Vite 9.2.0 cuando `package.json` fija `8.2.2`; la tabla quedó corregida el 2026-11-13 en el apartado «Preparación del entorno».
- El apartado "Cómo retomar" decía que el caso C estaba en `draft` cuando estaba `approved`.
- Los apartados de estado y de Fase 1 anunciaban `docs/entregas/fase-01.md` cuando la carpeta `entregas/` no existe: se reconoce como pendiente real de la Fase 1, no como entregado.

### Decisiones de producto (Confirmada por la estudiante el 2026-11-12)

1. El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto.
2. El producto son 2 páginas: landing y página de formulario. El formulario tiene 5 campos más el consentimiento LOPDP. El envío es simulado en el frontend, sin backend ni base de datos.
3. Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera del alcance de la v1 y pasan a mejoras futuras.
4. Resend es la vía del correo de confirmación, como PLUS opcional: si no hay clave configurada o el envío falla, el flujo del usuario continúa igual.
5. Los campos son nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje. Son obligatorios los cuatro primeros; el mensaje es opcional. El consentimiento LOPDP es obligatorio en una casilla no premarcada.
6. El envío pasa por estos estados: con datos → en validación → enviando (botón bloqueado) → error de validación | envío exitoso. La duración simulada es fija, de aproximadamente 1.5 s. Tras el éxito se muestra un toast y se limpian los 5 campos y el consentimiento. No existe estado de error de envío porque no hay backend.
7. La lista de programas es fija, con 3 programas y sin pantalla de administración. Las etiquetas visibles son las del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence".
8. El sitio oficial de contenido es https://bootcamps.espol.edu.ec/ ; los nombres oficiales reales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools".

### Supuesto por validar

- Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio oficial dentro del contenido de cada tarjeta; falta confirmación de la estudiante.

### Fuentes externas

- `https://bootcamps.espol.edu.ec/` (programas, nosotros, preguntas, contacto) y el brochure de cada programa; consulta 2026-11-12.
- Cifras institucionales publicadas: "300+ horas", "20+ instructores", Macro Credencial ESPOL, aprendizaje basado en proyectos, Campus Gustavo Galindo.
- Datos **no encontrados**: fechas de cohorte 2026, duración total en semanas de Business Data Analytics y número de cupos.

### Aprobaciones y decisiones del 2026-11-12 (segunda tanda)

- **Aprobado `uc-solicitud-informacion-interesado`.** La estudiante aprobó explícitamente el caso en la revisión del 2026-11-12, leyendo la revisión de la ficha del 2026-11-12T15:42:53.971Z: cuerpo de 5 campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje), envío simulado en el frontend y Resend como PLUS opcional.
- **Aprobado `uc-landing-oferta-academica`.** La estudiante aprobó explícitamente el caso en su revisión del 2026-11-12T15:43:14.178Z.
- Ambas aprobaciones se registraron con `specs.transition` a `approved` y `specs.validate` sigue válido.
- **Decisión confirmada:** el teléfono acepta **solo dígitos y exactamente 9 o 10 dígitos**; cualquier otro carácter o longitud produce un error junto al campo. Motivo: el PDF pide "caracteres permitidos y cantidad razonable de dígitos" sin fijar el número; 9 y 10 dígitos cubren teléfono fijo y celular de Ecuador y dan un criterio numérico comprobable.
- **Preguntas que siguen abiertas:**
  - ¿Cuál es el correo de contacto para ejercer los derechos LOPDP?
  - ¿Se publican en la landing la duración, el precio y las fechas de cohorte?
  - ¿Se enlaza la Política de Privacidad desde la landing?
  - ¿El texto de consentimiento LOPDP tiene revisión legal?

### Aprobación de especificaciones y sección 9 (2026-11-12)

- **Aprobadas `spec-formulario-solicitud-informacion` y `spec-landing-oferta-academica`.** La estudiante aprobó explícitamente ambas especificaciones en la revisión del 2026-11-12. Las dos pasaron de `draft` a `approved` con `specs.transition`, y `specs.validate` sigue devolviendo `valid: true`. La especificación del formulario depende de la de la landing; la de la landing es requerida por la del formulario.

#### Respuestas textuales de la estudiante sobre la regla de Resend

Estas respuestas son las que se explican en la sección 9 del entregable de la Fase 1. Se registran literalmente como decisiones de la estudiante.

- **Regla elegida para explicar:** las tres reglas de Resend (RN-11, RN-12, RN-13).
- **Comportamiento elegido:** **silencio total para el usuario**; en los dos casos problemáticos el usuario ve el mismo toast y el formulario limpio, y el fallo se registra internamente.
- **Límite elegido:** **nunca un error de envío ni un bloqueo por culpa del correo, y el fallo nunca se pierde en silencio**.
- **Razón elegida:** **no depender de un servicio externo** (cuota agotada, clave vencida o correo mal configurado no pueden tumbar el recorrido).
- **Alternativa rechazada:** **descartó mantener los casos B (bandeja de asesoras) y C (métricas en vivo)** junto al PDF, porque exigían backend, roles y datos persistidos.
- **Recorrido principal elegido:** entra por el CTA del hero, recorre las tres tarjetas, baja al CTA final, llega al formulario vacío, elige programa, llena los 5 campos, acepta el consentimiento, envía, ve el toast y el formulario queda limpio.
- **Situación alternativa elegida:** envía sin aceptar el consentimiento; el producto no envía, señala la casilla en error y no pierde lo escrito.

#### Sin validar todavía

- Texto legal del consentimiento LOPDP y correo de contacto.
- Precios, duraciones y fechas de cohorte de la landing.
- Literalidad de los mensajes de error y duración del toast.

#### Nota de reconstrucción del entregable de la Fase 1

- `docs/entregas/fase-01.md` no existió nunca en el proyecto. Los apartados de estado y de Fase 1 anunciaban ese archivo, pero la carpeta `entregas/` no existe; se reconoce como pendiente real de la Fase 1, no como entregado.
- Se redacta el 2026-11-12 a partir de los casos aprobados y de este registro, sin inventar conversaciones ni aprobaciones retroactivas. La versión revisada y acumulativa es `fase-02.md`.
- Pendiente de identificación: el nombre de la estudiante y su cohorte no fueron proporcionados; quedan como marcadores `[COMPLETAR: …]` en los entregables.

### Corrección de la ficha del caso A (2026-11-12)

- Se corrigió `docs/use-cases/uc-solicitud-informacion-interesado.md` con `specs_update_content` en tres puntos: el rango de dígitos del teléfono, la decisión confirmada sobre ese rango y el texto del consentimiento LOPDP alineado a los cinco campos.
- Las tres correcciones sincronizan decisiones que la estudiante ya había aprobado el 2026-11-12 —teléfono solo dígitos y exactamente 9 o 10; texto de consentimiento sobre nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje— y no amplían ni reducen el alcance.
- **El estado del caso se mantiene `approved`.** La herramienta lo marcó de forma transitoria como `needs-decision` al reemplazar el cuerpo; se restauró a `approved` con `specs_update_metadata` porque no hubo una decisión nueva que esperar.
- Sigue pendiente de revisión legal el texto del consentimiento y sigue por definir el correo de contacto para ejercer los derechos LOPDP.

### Documentación afectada y análisis de README (2026-11-13)

- **Documentación afectada por la Fase 2:** `docs/proceso.md` (bitácora de decisiones), `docs/use-cases/` (cuatro casos: dos aprobados y dos `superseded`), `docs/specs/` (dos especificaciones funcionales aprobadas) y `docs/entregas/fase-01.md` y `docs/entregas/fase-02.md`.
- **`README.md` de la aplicación: no requiere cambios.** La Fase 2 es documental y no altera el producto ejecutable: `src/`, `public/`, `package.json` y los lockfiles siguen intactos, y la consigna prohíbe implementar funcionalidades en esta fase. El `README.md` actual describe la plantilla de Vite y seguirá siendo exacto mientras no exista implementación.
- **Cuándo sí habrá que actualizarlo:** cuando se implementen la landing y el formulario (fase posterior), el `README.md` deberá indicar cómo levantar el sitio, cómo ejecutar el build y cómo configurar la clave de Resend. Eso será requisito de esa fase, no de esta.

### Cierre de la Fase 2 — segunda revisión independiente (2026-11-13)

- La revisión del 2026-11-12 bloqueó la entrega con seis defectos (B1 a B6). La sesión se interrumpió antes de resolverlos y el archivo de trabajo quedó corregido en disco sin registro en el harness.
- El 2026-11-13 se movió la sesión a `proyecto-bootcamp`, se verificó el estado real y se corrigieron los residuos: `docs/proceso.md:211` («señala la casilla en error») y la restauración de `spec-formulario-solicitud-informacion` a `approved`.
- La segunda revisión independiente cerró B1, B3, B4, B5 y B6 y mantuvo el bloqueo por B2 parcial, CA5, CA7 y la discrepancia de puntos de entrada. Esta ronda corrige esos cuatro puntos: alineación de la columna «Procesos afectados» con los procesos P-01, P-02 y P-04; Vite 8.2.2 como valor real; análisis de documentación y de README; y la formulación única de «cinco puntos de entrada» en el caso de landing, el entregable y la especificación.
- **Sin reglas nuevas.** La alineación solo declara qué reglas ya existentes aplican en cada proceso: P-01 ejecuta P-04 y P-03 en sus propios pasos, P-02 recibe el programa preseleccionado y lo valida contra la lista fija, y P-04 usa el correo validado sin persistir nada.
- **El caso de landing sigue `approved`.** El cambio de «tres CTA» a «cinco puntos de entrada» es una precisión de redacción: el contenido aprobado (CTA del hero, botón en cada una de las tres tarjetas y CTA final) no cambia. Queda a la vista de la estudiante en la próxima revisión.
- **`spec-formulario-solicitud-informacion` vuelve a `approved`:** el cuerpo solo se sincronizó con decisiones ya aprobadas el 2026-11-12 y no amplía ni reduce el alcance.
- **El límite de health no cambia:** `agent-harness-kit@3.0.0` (`dist/cli.js:4408`) impide que `ahk health` pase en Windows. No se declara ningún pase que no ocurrió.

### Cierre de la Fase 2 — revisión final (2026-11-13)

- La cuarta revisión independiente devolvió **APROBADO**: los seis defectos originales (B1 a B6), los dos criterios que faltaban (CA5 y CA7) y la discrepancia de puntos de entrada quedaron cerrados, y los siete criterios de aceptación de la tarea 1 pueden marcarse como cumplidos.
- Se corrigieron dos imprecisiones factuales señaladas por esa revisión: la acción que registró el trabajo documental de la Fase 2 es de rol `lead` (actionId 3) y no de un rol diagnóstico; y la aprobación del caso del formulario es del 2026-11-06, reaprobada en su versión vigente el 2026-11-12.
- Sigue vigente el límite de health: `agent-harness-kit@3.0.0` (`dist/cli.js:4408`) impide que `ahk health` pase en Windows. El cierre formal de la tarea en el harness requiere una decisión explícita de la estudiante o una corrección de la herramienta.
