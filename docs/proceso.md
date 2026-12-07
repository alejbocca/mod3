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

## Retoma de la Fase 1 — cambio de versión de AHK (2026-12-02)

### Decisión confirmada por la estudiante

- **AHK 3.7.0 autorizado por el docente.** La estudiante informó el 2026-12-02 que el docente autorizó trabajar con `agent-harness-kit` 3.7.0 en lugar de la 3.0.0 que fija la consigna. No se cambió ni se reinstaló la versión durante esta sesión: se encontró ya instalada.

### Hechos observados (no son decisiones nuevas)

- El agente de esta sesión es Claude Code. La configuración local `agent-harness-kit.config.local.json` declara `provider: claude-code` (cambio sin commit respecto del commit inicial, que usaba OpenCode) y las skills están materializadas en `.claude/skills/`.

### Comprobaciones de entorno reales (2026-12-02)

| Comprobación | Resultado real | Límite |
|---|---|---|
| `ahk --version` | `3.7.0` (binario en `C:\Users\aleja\AppData\Local\pnpm\bin\ahk.ps1`) | Confirma la versión del CLI; no valida el producto. |
| `node --version` (shell global) | `v24.16.0` | Es la instalación global del equipo; el toolchain aislado de Node 22.22.0 registrado el 2026-11-05 no se volvió a comprobar en esta sesión. |
| `pnpm --version` | `11.17.0` | Coincide con la versión exigida. |
| `ahk doctor` (MCP) | lib 3.7.0 al día; agentes lead, explorer, consultant, builder y reviewer presentes; skills presentes, incluida `ahk-use-case` con sus resources | No prueba las decisiones del producto. |
| Skill `ahk-use-case` | Legible en `.claude/skills/ahk-use-case/` (`SKILL.md`, `resources/template.md`, `resources/workflow.md`) | — |
| `specs.list` por MCP | Llamada real: 8 documentos, sin diagnósticos — casos `uc-solicitud-informacion-interesado` y `uc-landing-oferta-academica` (`approved`), `uc-atencion-solicitud-nueva-asesora` y `uc-metricas-captacion-vivo` (`superseded`), 2 especificaciones funcionales y 2 técnicas (`approved`) | No valida su contenido. |
| `health.run(2)` (MCP, `health.bat` → `pnpm build`) | **Pasa** (`state: passed`, código 0), 2026-12-02T16:16:38Z, runId `4f5837de-a6ea-48da-9e20-2d8bc2642b0f`; `tsc -b` y `vite build` completan | Comprueba el build de la plantilla, no funcionalidades del producto. |

### Efecto sobre el límite de health

- El fallo de `ahk health` registrado desde el 2026-11-05 correspondía a un bug de AHK 3.0.0 en Windows (`dist/cli.js:4408`). Con AHK 3.7.0 la comprobación pasa. Los registros anteriores se conservan tal como ocurrieron: los fallos con 3.0.0 fueron reales.

### Siguiente paso

- Revisar `docs/entregas/fase-01.md` contra el índice obligatorio de la consigna y resolver sus pendientes, una decisión por turno.

### Identificación de la entrega (2026-12-02)

- La estudiante proporcionó su identificación: **Alejandra Bocca**, cohorte **CB PFSD4 VI Cohorte Frontend React**, trabajo **individual**. Se completaron los marcadores de autoría y cohorte del apartado 1 en `docs/entregas/fase-01.md` y `docs/entregas/fase-02.md`. Esto resuelve el pendiente de identificación anotado el 2026-11-12.

### Apartado 9 de la Fase 1 redactado por la estudiante (2026-12-02)

- **Decisión confirmada:** el apartado 9 de `fase-01.md` describe la Fase 1 tal como se definió (sin landing, formulario de 8 campos, bandeja compartida en alcance), no el producto vigente de la Fase 2.
- El apartado se reemplazó por las respuestas de la estudiante en esta sesión. El agente solo corrigió ortografía, añadió conectores y sustituyó términos a pedido de ella («tablero de administración» → «bandeja compartida»; «postulación» → «solicitud de información»; los dashboards se atribuyen al supervisor, como en el caso C; en la alternativa se añadió «la solicitud no se envía»).
- **Motivos nuevos aportados el 2026-12-02** (no constaban antes): exclusión de la postulación con documentos para que la solicitud sea rápida y accesible; confirmación por correo y pantalla como primer contacto; sin WhatsApp al interesado porque la asesora lo contactará por ese medio; consentimiento obligatorio por tratarse de datos personales.
- **Corrección:** la versión anterior del apartado atribuía al agente la propuesta de enviar copia al bootcamp. No hay respaldo: la copia formaba parte de la idea inicial de la estudiante del 2026-11-05. Se declara que no hubo una propuesta del agente rechazada y se explica la alternativa evaluada. El motivo de la decisión de la Fase 1 no se registró en su momento.
- **Reflexión actual de la estudiante (no cambia la Fase 1 ni la Fase 2):** el correo al bootcamp habría bastado como aviso a los asesores y el aviso por WhatsApp sería redundante.
- Sin validar, según la estudiante: lista definitiva de programas y revisión legal del consentimiento LOPDP.

### Cambio del producto vigente y cierre del Markdown de la Fase 1 (2026-12-02)

- La estudiante reabrió `uc-solicitud-informacion-interesado` para el producto vigente: D1 aviso por correo aparte al equipo de ventas con los datos de la solicitud; D2 PLUS opcional con fallo silencioso; D3 dirección del equipo de ventas por definir; D4 un solo reintento inmediato del aviso (la confirmación al interesado no se reintenta); D5 el registro en base de datos no entra en la v1 y pasa a mejoras futuras. *(Corrección 2026-12-02, registrada el 2026-12-03: la confirmación al interesado también se reintenta una vez; ver «Decisiones del 2026-12-02 que no constaban en este registro» en la sección del 2026-12-03.)*
- Alternativas rechazadas por la estudiante: WhatsApp como respaldo del aviso (servicio externo nuevo) y reintento después de unas horas (exige persistir datos, contradice D5).
- El caso quedó en `needs-decision` y `specs_validate` válido. **Aprobación pendiente:** la estudiante escribió «Apruebo solicitud informacion interesado», pero falta su explicación en una línea del fallo del aviso y la identificación de la revisión (2026-12-02T19:05:39Z); no se registra como aprobado. *(Actualización 2026-12-03: el caso quedó aprobado; ver «Correcciones y aprobaciones del caso A y su especificación (2026-12-03)».)*
- Pendientes derivados para el producto vigente: actualizar `spec-formulario-solicitud-informacion`, `spec-tech-formulario-solicitud-informacion` y `fase-02.md` una vez aprobado el caso. *(Actualización 2026-12-03: la especificación funcional ya está alineada y aprobada; `fase-02.md` y la especificación técnica siguen pendientes, ver la sección del 2026-12-03.)*
- `fase-01.md`: se completó el apartado 10 (plantilla en navegador del 2026-11-05, comprobaciones del 2026-12-02 con AHK 3.7.0 y la fila de lectura final como pendiente). El PDF lo exporta la estudiante.

### Lectura final y exportación del PDF de la Fase 1 (2026-12-02)

- La estudiante confirmó que leyó `docs/entregas/fase-01.md` completo; la fila «Lectura final del documento» quedó como hecha.
- A pedido explícito de la estudiante, el agente exportó el Markdown a `docs/entregas/coding-bootcamps-espol-fase-01.pdf` con Markdown→HTML (marked, instalado fuera del proyecto) impreso a PDF con Microsoft Edge headless. La estudiante debe revisar el PDF antes de subirlo al aula virtual.

## Correcciones y aprobaciones del caso A y su especificación (2026-12-03)

### Corrección de cita

- La especificación `spec-formulario-solicitud-informacion` citaba una revisión vieja del caso. Se verificó contra el sistema y se corrigió.

### Decisiones confirmadas por la estudiante

Ocho decisiones, tomadas una pregunta por turno, aplicadas al caso `uc-solicitud-informacion-interesado` y alineadas en la especificación:

1. Durante la simulación de aproximadamente 1.5 s el formulario sigue visible y se bloquean el botón, los cinco campos y la casilla de consentimiento.
2. El error de un campo desaparece en cuanto la persona empieza a corregirlo.
3. Si la validación falla, el foco salta al primer campo con error (a la casilla si es el único error); todos los errores se muestran a la vez.
4. Mensajes de campo vacío específicos: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono», «Selecciona un programa».
5. Un teléfono con espacios, guiones, + u otro carácter que no sea dígito se rechaza; no se limpia ni se normaliza.
6. Textos aprobados: correo inválido «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com»; teléfono inválido «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones».
7. Consentimiento sin marcar: «Debes aceptar la Política de Privacidad para continuar».
8. Mensaje de más de 500 palabras: «El mensaje no puede superar las 500 palabras»; no hay contador visible; el límite se comprueba solo al enviar.

### Efecto del harness

- Editar el caso lo devolvió de `approved` a `needs-decision`, y la especificación también quedó en `needs-decision`. Se retiró una nota de redacción que se había colado en la decisión 8.

### Aprobaciones de la estudiante

- **Caso `uc-solicitud-informacion-interesado`: aprobado** en la revisión 2026-12-03T14:01:32.629Z. La transición generó la revisión 2026-12-03T14:02:36.972Z, sin cambio de contenido.
- **Especificación `spec-formulario-solicitud-informacion`: aprobada** en la revisión 2026-12-03T14:04:12.918Z, tras leerla ella misma. La transición generó la revisión 2026-12-03T14:36:53.723Z.
- Nota: la herramienta de transición solo recibe slug y estado, así que la identificación de la revisión aprobada consta en la conversación y en el registro de acciones del harness, no en un campo de la especificación.

### Auditoría de `fase-02.md` (v2.1)

- Se auditó `fase-02.md` (v2.1) frente al caso y la especificación aprobados: **69 hallazgos** (metadatos obsoletos, contradicciones y omisiones: dos correos y reintento, aviso a ventas, límite de 500 palabras, toast de 2 s, bloqueo de campos, foco, textos de error, RN-15 a RN-18). No se encontró contenido de arquitectura, librerías, endpoints ni almacenamiento.
- **Resultado:** `fase-02.md` se actualizará completo después de este registro. La estudiante eligió este orden porque el apartado 9 solo puede citar lo registrado en `proceso.md`.
- **Numeración de criterios de aceptación:** se seguirá una numeración única, la de la especificación (opción elegida por la estudiante); los CA de landing deberán renumerarse en ese paso.

### Decisiones del 2026-12-02 que no constaban en este registro

Confirmadas por la estudiante el 2026-12-02 y recogidas en el caso aprobado `uc-solicitud-informacion-interesado` (bloque «Confirmado por la estudiante (2026-12-02)»). Aquí solo se registra lo que ese caso dice; fuente de cada punto: el caso aprobado, con el número de decisión entre paréntesis.

1. **Correos independientes** (decisión 8): si uno de los dos correos falla, aun tras el reintento, el otro se envía igual.
2. **Toast y limpieza** (decisión 9): no esperan a los correos ni a sus reintentos; ocurren al terminar la simulación de aproximadamente 1.5 s.
3. **Toast visible 2 segundos** (decisión 10) y luego desaparece.
4. **Un reintento inmediato para ambos correos** (decisiones 5 y 7): si falla el aviso al equipo de ventas o la confirmación al interesado, se reintenta una sola vez, de inmediato; el fallo se registra en la consola del navegador y no se persisten datos. **Corrección:** la confirmación al interesado SÍ se reintenta; esto reemplaza lo anotado en D4 («la confirmación al interesado no se reintenta»), que quedó superado el mismo 2026-12-02. El texto original de D4 se conserva arriba.
5. **Texto de consentimiento sin revisión legal** (decisión 12): «no es necesario», por decisión de la estudiante.
6. **Correo de contacto LOPDP** (decisión 11): `alejandrabocca@gmail.com`, valor de prueba, para efectos de pruebas.
7. **Dirección del equipo de ventas** (decisión 3): `alejandrabocca@gmail.com`, valor de prueba, no definitiva de producción. Completa lo que D3 dejaba «por definir».
8. **Política de Privacidad** (decisión 13): se enlaza desde el formulario; su destino queda pendiente. No se crea una tercera página: el producto sigue siendo dos páginas.
9. **Límite del mensaje: 500 palabras** (decisión 14): si lo supera al enviar, se muestra un error junto al campo, el formulario no se envía, se conserva lo escrito y la persona puede corregir y reintentar. Con 500 palabras exactas es válido, con 501 es inválido y el mensaje vacío sigue siendo válido.

### Pendientes tras este registro

- Actualizar `fase-02.md`.
- La especificación técnica `spec-tech-formulario-solicitud-informacion` sigue en `needs-reconciliation` y no se toca en esta fase.
- Estado de health de la tarea #1: `failed` (modo repair), sin cambio. No se declara ningún pase.
- Actualización 2026-12-03: `fase-02.md` quedó en v2.2 (§1 a §20 alineados con el caso y la especificación aprobados) y fue revisado sin bloqueos; el cierre de la tarea sigue sujeto al health final.
- Actualización 2026-12-03 (cierre): la tarea #1 se cerró con el health final aprobado (corrida ae38d561-71e4-4d8f-9e2c-51ff93af2cfd, 15:12:19Z). Quedan pendientes la Fase 3 (spec-tech en needs-reconciliation), el asunto y cuerpo de los correos, el destino de la Política de Privacidad y las direcciones definitivas.

## Replanteo de la Fase 2: backend, persistencia y acceso de ventas (2026-12-04)

Registro hecho por el builder de la tarea #3 a partir de las decisiones D1 a D6 confirmadas por la estudiante el 2026-12-04. Es un cambio solo documental: no se tocó `src/`, `public/`, dependencias, configuración ni especificaciones técnicas.

### Decisiones confirmadas por la estudiante

1. **D1:** la v1 guarda las solicitudes y el equipo de ventas las lista.
2. **D2:** el acceso de ventas es con login y cuentas de rol «ventas».
3. **D3:** la asesora ve la lista y marca cada solicitud como «nueva» o «atendida», sin asignación ni notas.
4. **D4:** si falla el guardado se muestra un error visible, el formulario conserva lo escrito y el toast solo aparece con la confirmación del servidor.
5. **D5:** los dos correos (confirmación y aviso a ventas) siguen como PLUS opcional con fallo silencioso, enviados por el servidor tras guardar; el aviso ya no se pierde porque la solicitud queda guardada.
6. **D6:** solo datos de prueba. El plazo de retención está pendiente de validación legal y es obligatorio antes de datos reales. Se conserva solo el tiempo necesario para atender y luego se elimina o anonimiza, con revisión periódica. Los pedidos de eliminación de titulares se atienden.

### Propuesta pendiente de confirmación

- **Eliminación manual de titulares:** como procedimiento manual fuera de la v1. Es una propuesta; la estudiante debe confirmarla.

### Pregunta abierta

- Confirmar con el docente que el backend entra en la consigna.

### Decisiones previas que quedan superadas (se conservan como historial)

- 2026-11-12: «dos páginas», «envío simulado sin backend ni base de datos», «casos B y C fuera», «no existe estado de error de envío».
- 2026-12-02: «el producto sigue sin persistir datos», «el equipo no recibe la solicitud si el aviso falla», «el fallo se registra en la consola del navegador», «el toast ocurre al terminar la simulación».
- Siguen vigentes: el caso C (métricas) fuera, el fallo silencioso de los correos y el límite de 500 palabras.

### Estado de los documentos tras esta tarea

- `uc-solicitud-informacion-interesado`: reeditado; pasó de `approved` a `needs-decision` (regla del harness). Falta la aprobación de la estudiante.
- `spec-formulario-solicitud-informacion`: reeditada, en `needs-decision`.
- `uc-asesora-atiende-solicitud-lista` y `spec-ventas-lista-solicitudes`: creados en `draft`, no aprobados. El caso anterior `uc-atencion-solicitud-nueva-asesora` sigue `superseded`.
- `uc-landing-oferta-academica` y `spec-landing-oferta-academica`: solo se anotó el marco superado; su contenido no cambia.
- `spec-tech-formulario-solicitud-informacion` sigue en `needs-reconciliation`; `fase-03` queda pendiente de reconciliar. No se tocaron.
- `fase-02.md` pasa a v3.0 con marcas de «por definir» donde la estudiante no decidió.

### Preguntas abiertas nuevas (sin decidir)

Acceso desde la landing; cuentas y recuperación de contraseña; reversibilidad y quién/cuándo marca; campos y filtros de la lista; plazo de retención; eliminación por titular; consentimiento y revisión legal; mensaje de error y tiempo máximo; correos si falla el guardado y rastro de un correo fallido; duplicados; revalidación en el servidor; mensaje completo visible para ventas. Siguen abiertas: destino de la Política de Privacidad, asunto y cuerpo de los correos y direcciones definitivas.

## Segunda ronda de decisiones: acceso, lista, error de guardado y datos (2026-12-04)

Registro del builder de la tarea #4. Resuelve 11 de las 12 preguntas abiertas de la tarea #3, confirmadas una por una por la estudiante el 2026-12-04. Es un cambio solo documental: no se tocó `src/`, `public/`, dependencias, configuración, `spec-tech-*`, `fase-03` ni `README.md`.

### Decisiones confirmadas por la estudiante (ronda 2)

1. **Acceso de ventas:** por una dirección propia, sin enlace en la landing. RN-C03, CA-42 y la landing no cambian.
2. **Cuentas:** las crea la estudiante; sin autoservicio ni gestión de usuarios (mejora futura).
3. **Contraseña y sesión:** sin recuperación automática (la estudiante la restablece a mano); la sesión vence y pide iniciar sesión de nuevo; el tiempo de vencimiento está por definir.
4. **Estado de la solicitud:** reversible. Cualquier cuenta de ventas marca «atendida» y puede volver a «nueva»; sin historial de quién ni cuándo.
5. **Lista:** fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado (todas, nuevas, atendidas); sin filtro por programa.
6. **Error de guardado:** «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», junto al botón, sin borrar lo escrito; espera máxima de 10 segundos.
7. **Correos:** si falla el guardado no se envía ningún correo (el supuesto pasa a decisión). Si el guardado funciona y un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible.
8. **Duplicados:** aceptados en la v1, en filas separadas; limitación declarada; la detección es mejora futura.
9. **Validación en el servidor:** con las mismas reglas RN-01 a RN-07 y RN-15; si rechaza, el interesado ve el mismo error de guardado.
10. **Consentimiento:** se guarda la constancia con fecha. El texto se amplía para avisar del almacenamiento; su revisión legal es requisito antes de datos reales. La ampliación está redactada como propuesta POR CONFIRMAR, no como texto aprobado.
11. **Eliminación por titular:** procedimiento manual fuera del producto (el titular escribe al correo LOPDP y la estudiante elimina o anonimiza); la función dentro del producto es mejora futura. Confirma la propuesta de la ronda 1.

### Decisiones y supuestos anteriores que quedan superados (historial)

- Supuesto de la ronda 1: «si falla el guardado no se envían correos» pasa a decisión 7.
- Ronda 1: «reintento y rastro del correo fallido por definir» queda resuelto (reintento una vez; fallo en el registro del servidor).
- 2026-12-02 nº 12 / decisión 23 de la especificación: «el texto de consentimiento no tendrá revisión legal» queda superada por la decisión 10.
- La propuesta de eliminación manual «por confirmar» (ronda 1) pasa a decisión 11.

### Preguntas que siguen abiertas

- Plazo de retención (validación legal; obligatorio antes de datos reales), con el tratamiento de solicitudes «nuevas» nunca atendidas.
- Confirmar con el docente que el backend entra en la consigna.
- Destino de la Política de Privacidad.
- Asunto y cuerpo de los correos.
- Direcciones definitivas.
- Detalles menores no cubiertos por las 11 decisiones (no se decidieron): tiempo de vencimiento de la sesión, texto del error de inicio de sesión y bloqueo por intentos, actualización de la lista ante solicitudes nuevas y resultado de un marcado simultáneo.
- La numeración propuesta (P-07 a P-10, RN-19 a RN-22, RN-V01 a RN-V10, CA-44 a CA-53, CA-V01 a CA-V15) sigue por confirmar.

### Estado de los documentos

- Ningún caso ni especificación se aprobó; la aprobación es de la estudiante.
- Se editaron `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion`, `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` y `fase-02.md` (v3.1). En `spec-landing-oferta-academica` solo se corrigió la exclusión obsoleta de «envío simulado»; el contenido de la landing no cambia.
- `spec-tech-formulario-solicitud-informacion` y `fase-03` siguen pendientes de reconciliar.

## Tercera ronda de decisiones: detalles de ventas (2026-12-04)

Registro del builder de la tarea #5. Resuelve los cuatro detalles que la tarea #4 dejó «por definir», confirmados uno por uno por la estudiante el 2026-12-04. Es un cambio solo documental: no se tocó `src/`, `public/`, dependencias, configuración, `spec-tech-*`, `fase-03`, `README.md` ni los documentos de la landing y del formulario.

### Decisiones confirmadas por la estudiante (ronda 3)

1. **Vencimiento de la sesión:** la sesión de ventas vence a las 8 horas desde el inicio de sesión. Es un valor de prueba, ajustable antes de usar datos reales. Al vencer, la asesora vuelve al inicio de sesión sin perder la página.
2. **Inicio de sesión fallido:** mensaje único «Correo o contraseña incorrectos» para cualquier fallo, sin revelar si el correo existe. Sin bloqueo por intentos en la v1; el bloqueo por intentos queda como requisito antes de usar datos reales.
3. **Actualización de la lista:** se carga al abrir la pantalla y se actualiza de forma manual con un botón «Actualizar»; no se actualiza sola ni en vivo.
4. **Marcado simultáneo:** gana el último cambio, sin aviso de conflicto ni bloqueo. Tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar.

### Decisiones y detalles anteriores que quedan superados (historial)

- Ronda 2, decisión 3: «tiempo de vencimiento por definir» queda resuelto por la decisión 1 de esta ronda.
- Ronda 2, «detalles menores no cubiertos» (vencimiento, texto del error y bloqueo, actualización de la lista, marcado simultáneo): los cuatro quedan resueltos por las decisiones 1 a 4 de esta ronda.

### Preguntas que siguen abiertas

- Plazo de retención (validación legal; obligatorio antes de datos reales), con el tratamiento de solicitudes «nuevas» nunca atendidas.
- Confirmar con el docente que el backend entra en la consigna.
- Destino de la Política de Privacidad.
- Asunto y cuerpo de los correos.
- Direcciones definitivas.
- Redacción final y revisión legal del texto de consentimiento ampliado.
- Requisitos antes de datos reales (no son preguntas, son condiciones): plazo de retención, revisión legal del consentimiento y bloqueo por intentos fallidos; además de revisar el valor de 8 horas de la sesión.
- La numeración propuesta (P-07 a P-10, RN-19 a RN-22, RN-V01 a RN-V12, CA-44 a CA-53, CA-V01 a CA-V19) sigue por confirmar.

### Estado de los documentos

- Ningún caso ni especificación se aprobó; la aprobación es de la estudiante.
- Se editaron `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` y `fase-02.md` (v3.2). El caso y la especificación de ventas siguen en `draft`.

## Aprobaciones del 2026-12-04 (formulario)

Registro del builder de la tarea #9. Es un cambio solo documental: no se tocó `src/`, `public/`, dependencias, configuración, `spec-tech-*`, `fase-03`, `README.md`, el caso ni la especificación del formulario, ni los documentos de ventas y de la landing.

### Aprobaciones

La estudiante escribió el 2026-12-04: «Apruebo el caso y la especificación del formulario». El lead ejecutó las transiciones a `approved` en este orden:

1. `uc-solicitud-informacion-interesado`, revisión 2026-12-04T21:26:05.640Z.
2. `spec-formulario-solicitud-informacion`, revisión 2026-12-04T21:26:07.269Z.

`specs.validate` devolvió válido y `specs.list` confirmó los estados. La herramienta de transición solo recibe el identificador y el estado, así que la identificación de la revisión consta en el registro del harness y en la conversación, no en un campo del documento.

### Qué quedó aprobado

- La v1 con backend, persistencia y acceso de ventas.
- Las decisiones D1 a D6, las 11 de la ronda 2 y las 4 de la ronda 3, en lo que aplican al formulario.
- El criterio CA-54.
- La numeración propuesta (RN-19 a RN-22, CA-44 a CA-54) quedó aprobada con el documento, en cuanto formaba parte de él; no consta que la estudiante la confirmara por separado.

### Advertencias comunicadas antes de aprobar

Estas advertencias le fueron comunicadas a la estudiante antes de la aprobación y ella aprobó sin pedir cambios. No se registra una postura suya sobre cada advertencia.

1. El texto de consentimiento aprobado vigente no menciona el almacenamiento; la ampliación sigue como propuesta por confirmar y su revisión legal es obligatoria antes de usar datos reales.
2. El caso y la especificación de ventas siguen en `draft`.
3. La landing aprobada se editó en su marco el 2026-12-04 sin cascada de estado; queda por decidir si la estudiante la revisa de nuevo.
4. `spec-tech-formulario-solicitud-informacion` sigue en `needs-reconciliation` y la tarea #2 (Fase 3) está pendiente de reconciliar.

### Estado de los documentos

- Aprobados: `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion`, `uc-landing-oferta-academica` y `spec-landing-oferta-academica`.
- En `draft`: `uc-asesora-atiende-solicitud-lista` y `spec-ventas-lista-solicitudes`.
- En `needs-reconciliation`: `spec-tech-formulario-solicitud-informacion`.
- `docs/entregas/fase-02.md` se actualizó solo en el estado y la revisión de los dos documentos del formulario; no se reescribió contenido funcional.

## Aprobaciones del 2026-12-04 (ventas)

Registro del builder de la tarea #11. Es un cambio solo documental: no se tocó `src/`, `public/`, dependencias, configuración, `spec-tech-*`, `fase-03`, `README.md`, el caso ni la especificación de ventas, el formulario ni la landing.

### Aprobaciones

La estudiante escribió el 2026-12-04: «Apruebo el caso y la especificación de ventas». El lead ejecutó las transiciones a `approved` en este orden:

1. `uc-asesora-atiende-solicitud-lista`, revisión 2026-12-04T21:34:05.018Z.
2. `spec-ventas-lista-solicitudes`, revisión 2026-12-04T21:34:06.863Z.

`specs.validate` devolvió válido. La herramienta de transición solo recibe el identificador y el estado, así que la identificación de la revisión consta en el registro del harness y en la conversación, no en un campo del documento.

### Qué quedó aprobado

- Acceso por una dirección propia, sin enlace en la landing, con cuentas de rol «ventas» creadas por la estudiante.
- Lista con fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado.
- Estado reversible «nueva» y «atendida», sin historial.
- Botón «Actualizar», sin actualización automática.
- Sesión de 8 horas.
- Mensaje único «Correo o contraseña incorrectos», sin bloqueo por intentos en la v1.
- Marcado simultáneo: gana el último cambio.
- Retención y eliminación manual a pedido del titular.
- Los criterios CA-V01 a CA-V21, incluidos CA-V20 (lista vacía o filtro sin resultados) y CA-V21 (cuenta sin rol «ventas»).
- La numeración propuesta (P-07 a P-10, RN-V01 a RN-V12, CA-V01 a CA-V21) quedó aprobada con el documento, en cuanto formaba parte de él; no consta que la estudiante la confirmara por separado.

### Advertencias comunicadas antes de aprobar

Estas advertencias le fueron comunicadas a la estudiante antes de la aprobación y ella aprobó sin pedir cambios. No se registra una postura suya sobre cada advertencia.

1. Condiciones antes de usar datos reales: plazo de retención validado (incluidas las solicitudes «nuevas» nunca atendidas), revisión legal del consentimiento ampliado, bloqueo por intentos fallidos de inicio de sesión y revisión del valor de 8 horas de la sesión.
2. Preguntas abiertas externas: confirmación del docente de que el backend entra en la consigna, destino de la Política de Privacidad, asunto y cuerpo de los correos, direcciones definitivas, plazo de respuesta al titular y efecto sobre los correos ya enviados.
3. La landing aprobada se editó en su marco el 2026-12-04 sin cascada de estado; queda por decidir si la estudiante la revisa de nuevo.
4. `spec-tech-formulario-solicitud-informacion` sigue en `needs-reconciliation` y la tarea #2 (Fase 3) está pendiente de reconciliar.

### Estado de los documentos

- Aprobados: `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion`, `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes`, `uc-landing-oferta-academica` y `spec-landing-oferta-academica`.
- En `needs-reconciliation`: `spec-tech-formulario-solicitud-informacion`.
- `docs/entregas/fase-02.md` se actualizó en el estado y la revisión de los dos documentos de ventas, en el rango CA-V01 a CA-V21 y en las preguntas abiertas; no se reescribió contenido funcional y la versión sigue en 3.2.
