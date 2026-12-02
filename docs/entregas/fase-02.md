# Fase 2 · Procesos y reglas del negocio — Coding Bootcamps ESPOL

Este documento integra y actualiza la definición de la Fase 1. Se puede leer de forma autónoma: contiene el problema, los usuarios, el alcance, las pantallas, los casos de uso, los seis procesos, las reglas del negocio, los datos, las validaciones, los estados, las alternativas, los criterios de aceptación y la trazabilidad entre todo lo anterior.

## 1. Identificación del proyecto

| Campo | Valor |
|---|---|
| Nombre del producto | Coding Bootcamps ESPOL — plataforma de promoción y solicitud de información |
| Autoría | [COMPLETAR: nombre completo o "individual"] |
| Cohorte | [COMPLETAR: cohorte del aula virtual] |
| Fecha del documento | 2026-11-12 (actualizado 2026-11-13) |
| Versión | 2.1 |
| Identificación | Fase 2 · Procesos y reglas del negocio |
| Modalidad | Individual |

Este documento integra y actualiza la definición de la Fase 1: conserva el problema y el contexto, reemplaza el alcance por el de dos pantallas con envío simulado y reorganiza los procesos y las reglas en una sola versión vigente.

## 2. Problema y contexto

La situación descrita por la estudiante el 2026-11-05 es la siguiente: el interesado llena un formulario de "Solicitar información" y no recibe ninguna confirmación automática; los datos se acumulan en un archivo CSV/Excel que una asesora de ventas descarga completo todos los días, aunque solo le interese la información nueva captada; no existe ningún aviso al equipo cuando entra una solicitud; el contacto con el interesado ocurre al día siguiente o varios días después; y no hay un sistema propio que centralice las solicitudes y permita medir la captación.

**Hechos aportados por la estudiante**

- El formulario actual no confirma la recepción al interesado.
- La data se acumula en un archivo CSV/Excel y se descarga completa a diario, incluida la información ya revisada.
- No hay aviso por correo ni por WhatsApp al equipo de ventas.
- La asesora revisa el archivo y contacta al interesado por WhatsApp y luego por llamada, con una demora de uno o varios días.
- No existe un sistema propio de registro, seguimiento ni medición.

**Supuestos, no hechos**

- Se asume que el volumen diario de solicitudes es manejable por una asesora o un equipo pequeño; no hay cifras que lo respalden.
- Se asume que el interesado espera una confirmación inmediata y que su ausencia afecta la percepción del bootcamp.
- Se asume que la descarga completa diaria es la causa principal de la demora en el contacto, y no la capacidad de atención del equipo.

No se realizaron entrevistas ni se dispone de estadísticas propias del proceso actual. Todo lo anterior proviene de la descripción de la estudiante; las cifras de este documento, cuando existen, son citas de la institución con su fuente y no mediciones del proyecto.

**Dato verificado del proceso público actual (consulta 2026-11-12)**

En `https://bootcamps.espol.edu.ec/` la solicitud se atiende en una página propia del sitio, `https://bootcamps.espol.edu.ec/solicita-informacion.html`, que no contiene un formulario construido por el sitio: embebe un formulario de un tercero en un marco del servicio Tally (`https://tally.so/embed/RWx06v`). Al enviarse, ese formulario avisa a la página mediante un mensaje del navegador y la página redirige a `gracias.html`; en el código observado no aparece un backend propio del bootcamp que reciba, guarde o consulte las solicitudes. Esa observación respalda dos decisiones de esta fase: el formulario se define como una pieza propia del producto y la confirmación se resuelve en pantalla, sin depender de un servidor propio. La observación se limita a lo publicado en esa página en la fecha indicada; no describe procesos internos del bootcamp. La página oficial no muestra un backend propio que reciba la solicitud; sí se observa que el envío se apoya en un servicio externo y que la página posterior registra eventos de analítica de terceros.

## 3. Usuarios y objetivos

En la versión 1 hay dos actores vigentes.

| Actor | Quién es | Objetivo en la v1 |
|---|---|---|
| Visitante de la landing | Persona que llega al sitio sin autenticarse, por redes sociales, un evento, una recomendación o un buscador. | Conocer la oferta de los tres programas y decidir si solicita información. |
| Interesado que envía la solicitud | Visitante que ya decidió pedir información y completa el formulario. | Enviar su solicitud y recibir una confirmación inmediata de que fue recibida. |

**Actores retirados del alcance**

- **Asesora de ventas.** Su objetivo era enterarse de inmediato de una solicitud nueva y atenderla desde una bandeja compartida. No puede ejercerlo en la v1 porque no hay backend que reciba la solicitud, ni roles que distingan a la asesora, ni persistencia que permita listar, asignar o marcar solicitudes como atendidas.
- **Supervisor.** Su objetivo era medir la captación y la atención con datos agregados en vivo. No puede ejercerlo porque no hay datos persistidos que agregar ni panel que leer, y porque exigiría autenticación y permisos.

**Efecto sobre el alcance**

El producto se reduce a la captación: presentar la oferta y permitir que una persona manifieste su interés. Todo lo que ocurre después del envío —recibir, asignar, atender, medir— queda fuera y se conserva como mejora futura. Esta reducción no elimina el problema descrito: la v1 resuelve la ausencia de confirmación al interesado y deja de depender de un archivo descargado para manifestar el interés; no resuelve la atención ni la medición.

## 4. Descripción general de la solución

En lenguaje natural, el recorrido completo es el siguiente. Una persona llega a la landing y ve el hero con el nombre y el logotipo de Coding Bootcamps ESPOL, un título, una descripción de la formación en tecnología, un recurso visual y el botón "Solicita información". Se desplaza y encuentra exactamente tres tarjetas, una por programa, cada una con su descripción general, qué aprenderá, los módulos o tecnologías, las habilidades y un botón "Solicitar información". Puede seguir hasta la sección de beneficios institucionales y hasta el cierre, donde el botón "Quiero más información" ofrece una última entrada al formulario.

Cualquiera de esos botones lleva a la misma página de formulario. Si vino del botón de una tarjeta, el selector de programa llega con ese programa ya elegido y puede cambiarlo; si vino del hero o del cierre, el selector llega vacío.

En el formulario la persona encuentra cinco campos —nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje— y una casilla de consentimiento LOPDP que nunca aparece marcada. Completa lo que corresponde, marca la casilla y envía. El producto revisa en el navegador que los cuatro primeros campos estén completos, que el correo tenga forma de correo, que el teléfono tenga solo dígitos y exactamente 9 o 10, que el programa sea uno de los tres y que el consentimiento esté marcado. Si algo falla, muestra el mensaje junto al campo y conserva lo escrito.

Si todo está correcto, el botón queda bloqueado, aparece una señal de carga y, al cabo de una simulación fija de aproximadamente 1,5 segundos, se muestra un aviso breve en la misma página: "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". En ese momento los cinco campos se vacían, la casilla se desmarca y el botón vuelve a estar disponible. No se navega a otra pantalla y no se guarda nada.

De forma opcional, si existe una clave de Resend configurada, se pide a ese servicio el envío de un correo de confirmación al interesado. Si no hay clave o el envío falla, la persona ve exactamente el mismo aviso y el formulario se limpia igual.

Esta descripción es funcional. No define componentes, librerías, endpoints ni mecanismos de almacenamiento, y no afirma que el producto exista o funcione: describe lo que se definió.

## 5. Alcance inicial y exclusiones

**Capacidades comprometidas en la versión 1**

1. El visitante recorre la landing y ve la oferta de los tres programas con el contenido publicado en el sitio oficial.
2. El visitante llega al formulario desde cualquiera de los cinco puntos de entrada —el CTA del hero, los tres botones de las tarjetas de programa y el CTA final—, con el programa preseleccionado si vino de una tarjeta y vacío si vino del hero o del cierre.
3. El interesado envía una solicitud con cinco campos más el consentimiento LOPDP y recibe una confirmación en pantalla, con el formulario limpio al terminar.
4. El interesado puede recibir además un correo de confirmación por Resend cuando el servicio está configurado y responde bien.

**Exclusiones explícitas y su justificación**

| Exclusión | Por qué queda fuera |
|---|---|
| Backend y persistencia | La v1 es un frontend con envío simulado; no hay servidor, base de datos, almacenamiento local ni registro histórico. Sin backend no hay dónde guardar ni qué consultar. |
| Bandeja de asesoras | Exige solicitudes guardadas, estados, asignación y roles. Sin persistencia no existe la bandeja. |
| Métricas de captación | Exigen datos agregables y una fuente confiable; sin persistencia no hay cifras que mostrar y cualquier cifra sería inventada. |
| Aviso por WhatsApp | Exige un proveedor externo, credenciales y un backend que lo invoque; además el PDF no lo pide para esta versión. |
| Avisos internos al equipo | Exigen correo saliente a destinatarios internos y una dirección responsable; no hay a quién notificar definido. |
| Autenticación, inicio de sesión y roles | No hay cuentas ni datos que proteger del lado del servidor; agregarlos sin backend daría una falsa sensación de control. |
| Administración de programas | La lista es fija de tres programas y el contenido se edita con el código; una pantalla de administración exigiría persistencia. |
| Exportación de datos | No hay datos que exportar: nada se conserva. |
| Publicación de precios, duración o fechas de cohorte no confirmadas | Publicar un dato no confirmado compromete a la institución; el contenido se limita a lo publicado oficialmente. |
| Estado de error de envío | No hay backend que pueda fallar; solo existe el fallo de validación y el fallo opcional del correo. |

**Mejoras futuras**

- Bandeja de asesoras con solicitudes guardadas, asignación y estado de atención.
- Métricas de captación en vivo sobre datos persistidos.
- Correo de confirmación obligatorio, con asunto y cuerpo definidos y seguimiento de entrega.
- Aviso interno al equipo cuando entra una solicitud.

## 6. Secciones o pantallas previstas

Son dos pantallas y ninguna más.

| Pantalla | Propósito | Actores | Información que muestra | Acciones | Casos y procesos relacionados |
|---|---|---|---|---|---|
| Pantalla 1 · Landing | Presentar la oferta de los tres programas e identificar a la institución. | Visitante | Nombre y logotipo, título, descripción de la formación, recurso visual, tres tarjetas —una por programa— con descripción general, qué aprenderás, módulos o tecnologías y habilidades, sección de beneficios institucionales, CTA final "¿Listo para impulsar tu futuro en tecnología?" y navegación hacia el formulario. | Desplazarse, leer, activar el CTA del hero, el botón de una tarjeta o el botón del CTA final. | `uc-landing-oferta-academica`; P-05 y P-06. |
| Pantalla 2 · Formulario de solicitud | Recoger la solicitud del interesado y confirmarle la recepción en la misma página. | Interesado | Cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje), casilla de consentimiento LOPDP sin marcar, botón de envío, mensajes de error junto a cada campo y aviso de confirmación. | Escribir, elegir programa, marcar el consentimiento, enviar, corregir y volver a enviar, volver a la landing. | `uc-solicitud-informacion-interesado`; P-01 a P-04; alimentada por P-06. |

No se eligen componentes, rutas técnicas ni estructura de archivos: eso pertenece a la fase técnica.

## 7. Casos de uso de la versión inicial

El catálogo vigente tiene dos casos aprobados.

| Identificador | Nombre | Estado | Archivo |
|---|---|---|---|
| `uc-landing-oferta-academica` | Visitante consulta la oferta académica y solicita información | `approved` | `docs/use-cases/uc-landing-oferta-academica.md` |
| `uc-solicitud-informacion-interesado` | Interesado envía una solicitud de información y recibe confirmación | `approved` | `docs/use-cases/uc-solicitud-informacion-interesado.md` |

### 7.1 `uc-landing-oferta-academica`

| Campo | Contenido |
|---|---|
| Identificador | `uc-landing-oferta-academica` |
| Actor | Visitante del sitio, que llega sin autenticarse. |
| Objetivo | Conocer la oferta de los tres bootcamps y llegar al formulario de solicitud de información. |
| Inicio | El visitante abre el sitio. |
| Condiciones previas | El sitio está publicado y accesible desde un navegador; la lista de programas es fija de tres, sin pantalla de administración; el contenido académico proviene del sitio oficial y no se inventa. |
| Pasos | 1. Abre la landing y ve el hero con nombre y logotipo, título, descripción de la formación en tecnología, recurso visual y CTA "Solicita información". 2. Recorre la sección de programas, con una tarjeta por programa, cada una con descripción general, qué aprenderás, módulos o tecnologías, habilidades y el botón "Solicitar información". 3. Lee la sección de beneficios institucionales. 4. Llega al CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información". 5. Al activar cualquiera de los cinco puntos de entrada —el CTA del hero, los tres botones de las tarjetas de programa y el CTA final—, navega a la página del formulario. 6. Si entró por el botón de una tarjeta, el programa de esa tarjeta llega preseleccionado. |
| Alternativas | Llega directo al formulario sin pasar por una tarjeta: el selector queda vacío y debe elegir un programa. Un contenido de programa no está publicado: la tarjeta no lo inventa y lo declara pendiente. El recurso visual del hero no carga: el texto y el CTA siguen visibles. |
| Restricciones | Lista fija de tres programas; el contenido académico proviene del sitio oficial; la landing no promete resultados ni condiciones de admisión; no tiene autenticación ni administración; el CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página; la navegación entre las dos páginas es explícita y siempre está disponible; el envío del formulario no pertenece a este caso. |
| Resultado | El visitante puede recorrer la oferta completa en una sola página; cualquiera de los cinco puntos de entrada lo lleva al formulario; si vino de una tarjeta, el programa llega preseleccionado. |
| Criterios observables | 1. Hero con nombre y logotipo, título, descripción, recurso visual y CTA "Solicita información". 2. Exactamente tres tarjetas, una por programa. 3. Cada tarjeta con descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información". 4. Sección de beneficios institucionales. 5. CTA final con su texto y el botón "Quiero más información". 6. El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario. 7. Al entrar desde una tarjeta, el selector llega preseleccionado. 8. Al entrar directo, el selector llega vacío. 9. La navegación entre ambas páginas es explícita y está disponible en las dos. 10. No hay autenticación ni opciones de administración de programas. |

### 7.2 `uc-solicitud-informacion-interesado`

| Campo | Contenido |
|---|---|
| Identificador | `uc-solicitud-informacion-interesado` |
| Actor | Interesado: persona que quiere información sobre uno de los programas. |
| Objetivo | Enviar su solicitud de información y recibir una confirmación inmediata en pantalla. |
| Inicio | El interesado decide pedir información sobre uno de los tres programas. |
| Condiciones previas | Llega a la página del formulario desde el CTA de la landing o desde el botón de una tarjeta; los programas son una lista fija de tres; dispone de correo electrónico y número de teléfono; el producto es un frontend sin backend ni base de datos y el envío es simulado en el navegador. |
| Pasos | 1. Abre la página del formulario; si llegó desde una tarjeta, el programa llega preseleccionado. 2. Ve los cinco campos y la casilla de consentimiento LOPDP no premarcada. 3. Completa los campos y envía. 4. El producto valida obligatorios, formato del correo, formato del teléfono y consentimiento. 5. Si la validación pasa, muestra carga y bloquea el botón durante una simulación fija de aproximadamente 1,5 s. 6. Al terminar, muestra el aviso "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo". 7. Limpia los cinco campos y la casilla. 8. Si Resend está configurado, además se envía un correo de confirmación; si no hay clave o el envío falla, el flujo continúa igual. |
| Alternativas | Campo obligatorio vacío, correo con formato inválido, teléfono con caracteres no permitidos o cantidad de dígitos fuera de rango, consentimiento sin marcar: mensaje junto al campo y no se envía. Doble clic: el botón permanece bloqueado y se produce un solo envío. Resend sin clave o con fallo: el aviso y la limpieza ocurren igual. |
| Restricciones | Cuatro campos obligatorios y el mensaje opcional; consentimiento obligatorio y nunca premarcado; una solicitud corresponde a un solo programa; el envío es simulado, sin persistencia, backend ni base de datos; la confirmación es un aviso en la misma página, no una pantalla aparte; no existe estado de error de envío; bandeja, métricas y avisos internos quedan fuera. |
| Resultado | El interesado ve el aviso de confirmación en la misma página, los cinco campos y la casilla quedan limpios y no queda ningún registro persistido. |
| Criterios observables | 1. Exactamente cinco campos más la casilla de consentimiento no premarcada. 2. Con los obligatorios completos, formatos válidos y consentimiento marcado, aparece la carga y el botón queda bloqueado. 3. Tras la simulación aparece el aviso con su texto. 4. Los cinco campos quedan vacíos y la casilla desmarcada. 5. Un obligatorio vacío o un correo o teléfono inválido produce mensaje junto al campo y no llega al envío. 6. Consentimiento sin marcar: error y no llega al envío. 7. Un doble clic no produce más de un envío. 8. Si llega desde una tarjeta, el selector aparece preseleccionado. 9. Con Resend sin clave o con fallo, el aviso y la limpieza ocurren igual. |

**Nota sobre los casos retirados.** Los casos `uc-atencion-solicitud-nueva-asesora` y `uc-metricas-captacion-vivo` están en estado `superseded`. Se conservan como referencia de mejoras futuras —bandeja de asesoras y métricas en vivo— y no forman parte del alcance de la v1: exigían backend, roles y datos persistidos. No se eliminan ni se reescriben, para no ocultar la evolución de la definición.

## 8. Decisiones y preguntas pendientes

**Decisiones confirmadas**

| Fecha | Decisión |
|---|---|
| 2026-11-12 | El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto. |
| 2026-11-12 | El producto son dos páginas: landing y página de formulario. |
| 2026-11-12 | El formulario tiene cinco campos más el consentimiento LOPDP; el envío es simulado, sin backend ni base de datos. |
| 2026-11-12 | Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera de la v1 y pasan a mejoras futuras. |
| 2026-11-12 | Resend es la vía del correo de confirmación, como PLUS opcional: sin clave o con fallo, el flujo continúa igual. |
| 2026-11-12 | Campos: nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje. Obligatorios los cuatro primeros; el mensaje es opcional. |
| 2026-11-12 | El consentimiento LOPDP es obligatorio y la casilla nunca está premarcada. |
| 2026-11-12 | Estados: con datos, en validación, enviando (botón bloqueado) y luego error de validación o envío exitoso; simulación de aproximadamente 1,5 s; aviso y limpieza tras el éxito; no existe estado de error de envío. |
| 2026-11-12 | Lista fija de tres programas con las etiquetas del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence"; sin pantalla de administración. |
| 2026-11-12 | El sitio oficial de contenido es `https://bootcamps.espol.edu.ec/`; los nombres oficiales reales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools". |
| 2026-11-12 | El teléfono acepta solo dígitos y exactamente 9 o 10 dígitos; cualquier otro carácter o longitud produce error junto al campo. |
| 2026-11-12 | Aprobados `uc-solicitud-informacion-interesado` y `uc-landing-oferta-academica`, y aprobadas `spec-formulario-solicitud-informacion` y `spec-landing-oferta-academica`. |

**Supuestos por validar**

| Supuesto | Documento afectado |
|---|---|
| Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio dentro del contenido de cada tarjeta. | Ambas especificaciones |
| La literalidad de los mensajes de validación es una propuesta de redacción. | `spec-formulario-solicitud-informacion` |
| El aviso de confirmación permanece visible unos segundos y desaparece solo. | `spec-formulario-solicitud-informacion` |
| El correo de Resend usa el mismo texto del aviso; el asunto y el cuerpo no están definidos. | `spec-formulario-solicitud-informacion` |
| El programa preseleccionado puede cambiarse libremente. | Ambas especificaciones |
| El recurso visual del hero puede ser una imagen del sitio oficial o una pieza propia. | `spec-landing-oferta-academica` |
| La landing es una sola página con secciones y no una página por programa. | `spec-landing-oferta-academica` |

**Preguntas abiertas**

| Pregunta | Documento afectado | ¿Bloquea el cierre? |
|---|---|---|
| ¿Cuál es el texto legal definitivo del consentimiento LOPDP? `[COMPLETAR: texto legal revisado del consentimiento LOPDP]` | Ambas especificaciones | No. La regla ya está definida: casilla obligatoria, nunca premarcada. Cambia la redacción, no el proceso; bloquea la publicación en producción. |
| ¿Cuál es el correo de contacto para ejercer los derechos LOPDP? `[COMPLETAR: correo de contacto para derechos LOPDP]` | Ambas especificaciones | No. El texto lo referencia sin fijarlo; bloquea la publicación en producción. |
| ¿Se publican en la landing el precio, la duración y las fechas de cohorte? `[COMPLETAR: decisión sobre publicar precio, duración y fechas]` | `spec-landing-oferta-academica` | No. Hoy se excluye publicar datos no confirmados; la landing funciona sin ellos. |
| ¿Se enlaza la Política de Privacidad desde el formulario y desde la landing? `[COMPLETAR: URL de la Política de Privacidad]` | Ambas especificaciones | No. El consentimiento ya exige que la persona la haya leído; falta el enlace. |
| ¿El campo mensaje tiene límite de longitud? `[COMPLETAR: límite de longitud del mensaje]` | `spec-formulario-solicitud-informacion` | No. Hoy no se valida por contenido ni longitud; un límite sería una validación adicional. |
| ¿Cuánto tiempo permanece visible el aviso de confirmación? `[COMPLETAR: duración del toast en segundos]` | `spec-formulario-solicitud-informacion` | No. Afecta la presentación, no el resultado del envío. |

Ninguna de estas preguntas bloquea el cierre documental porque ninguna altera el recorrido, las reglas ni los criterios de aceptación ya definidos. Las dos primeras —texto legal y correo de contacto— sí deben resolverse antes de publicar el sitio, porque afectan el consentimiento informado.

## 9. Decisiones propias y uso de IA

Esta sección se escribe solo con las decisiones registradas en `docs/proceso.md`. No se añade nada que no conste allí, ni desacuerdos ni conversaciones que no estén registrados.

**(a) Agente, herramientas y comprobación de AHK 3.0.0**

Trabajé con el agente opencode sobre el harness AHK 3.0.0 instalado en la carpeta del proyecto, con las herramientas de línea de comandos `ahk`, `node` y `pnpm`, y con las herramientas documentales del servidor MCP del harness (`specs.list`, `specs.validate`, `specs.transition`). Comprobé la versión con `ahk --version`, que devolvió `3.0.0`, y revisé el estado de los agentes y las skills con `ahk doctor`. El harness quedó en `execution_mode: blocked` por un fallo de health de la propia versión, no por el proyecto: lo documenté y no declaré un pase que no ocurrió.

**(b) La regla que precisé: Resend no puede romper el recorrido**

Elegí explicar las tres reglas del correo de confirmación: RN-11, RN-12 y RN-13. En los dos casos problemáticos —sin clave configurada y con fallo del envío— decidí **silencio total para el usuario**: ve el mismo aviso y el formulario limpio, y el fallo se registra internamente. El límite que fijé es doble: **nunca hay un error de envío ni un bloqueo por culpa del correo, y el fallo nunca se pierde en silencio**. La razón es **no depender de un servicio externo**: una cuota agotada, una clave vencida o un correo mal configurado no pueden tumbar el recorrido de una persona que solo quiere pedir información.

**(c) La alternativa que evalué y rechacé**

Evalué y descarté mantener los casos B —bandeja de asesoras— y C —métricas en vivo— junto al PDF, porque exigían backend, roles y datos persistidos, es decir, un producto distinto del que el PDF define y del que puede sostenerse sin servidor.

**(d) El recorrido principal que definí**

El interesado entra por el CTA del hero, recorre las tres tarjetas, baja al CTA final, llega al formulario vacío, elige programa, llena los cinco campos, acepta el consentimiento, envía, ve el aviso y el formulario queda limpio.

**(e) La situación alternativa que definí**

Envía sin aceptar el consentimiento: el producto no envía, **señala la casilla con el mensaje de error** y conserva lo escrito. El interesado corrige sin volver a empezar.

**(f) Qué cambió desde la Fase 1**

Pasamos de tres casos y ocho campos a dos casos y cinco campos; y de correo real y aviso por WhatsApp a envío simulado con Resend opcional. La bandeja y las métricas quedaron como mejoras futuras.

**(g) Qué sigue sin validar y qué ayuda recibí de la IA**

Quedan tres frentes abiertos: el texto legal del consentimiento LOPDP y el correo de contacto; el contenido publicado de la landing —precio, duración y fechas—; y la literalidad de los mensajes y la duración del aviso de confirmación. La IA me ayudó a ordenar los procesos y las reglas en una sola tabla, a detectar que la especificación del formulario y la de la landing se referenciaban sin contradecirse, a redactar las fichas y la matriz de trazabilidad, y a dejar constancia de los límites de health en lugar de maquillarlos. Las decisiones de producto, en cambio, las tomé yo y están registradas con fecha.

## 10. Fuentes y comprobaciones de esta fase

**Fuentes documentales**

| Fuente | Estado o resultado | Límite |
|---|---|---|
| `uc-solicitud-informacion-interesado` | `approved` el 2026-11-06 y reaprobado en su versión vigente el 2026-11-12 | Caso vigente del formulario |
| `uc-landing-oferta-academica` | `approved` desde el 2026-11-12 | Caso vigente de la landing |
| `uc-atencion-solicitud-nueva-asesora` | `superseded` | Fuera de la v1; mejora futura |
| `uc-metricas-captacion-vivo` | `superseded` | Fuera de la v1; mejora futura |
| `spec-formulario-solicitud-informacion` | `approved` desde el 2026-11-12 | Depende de la especificación de la landing |
| `spec-landing-oferta-academica` | `approved` desde el 2026-11-12 | Es requerida por la del formulario |
| `docs/proceso.md` | Bitácora de decisiones y comprobaciones del 2026-11-05, 2026-11-06 y 2026-11-12 | Registro de trabajo, no fuente externa |
| `docs/entregas/fase-01.md` | Reconstrucción del 2026-11-12 del estado al 2026-11-06 | El archivo original de la Fase 1 no existió; no sustituye a este documento |

**Comprobaciones**

| Comprobación | Resultado | Límite |
|---|---|---|
| `ahk --version` | `3.0.0` | Confirma la versión del CLI; no valida el producto |
| `node --version` | `v22.22.0` | Toolchain aislado del proyecto; la instalación global del equipo es otra |
| `pnpm --version` | `11.17.0` | Coincide con la versión exigida |
| `ahk doctor` | Agentes y skills presentes y actualizados, incluida la skill de especificaciones con sus recursos | No prueba las decisiones del producto |
| `specs.list` por MCP | Devuelve los seis documentos: dos casos aprobados, dos casos `superseded` y dos especificaciones `approved` | Lista y estados; no valida el contenido |
| `specs.validate` | `valid: true` | Comprueba estructura, enlaces y referencias; no la calidad de las decisiones |
| `tasks.claim(1)` | `health failed` y `execution_mode: blocked` | Bloquea la implementación; el trabajo documental continuó en una acción de rol lead |
| Causa raíz del bloqueo | `agent-harness-kit@3.0.0`, `dist/cli.js:4408`: `spawn(cmd.exe, ["/d","/s","/c", 'call "<path>"'])`; libuv escapa las comillas internas y `cmd.exe` recibe `call \"...\health.bat\"` | No depende de la ruta ni del proyecto: con AHK 3.0.0 en Windows el health no puede pasar |
| Log de health | `C:\Users\aleja\AppData\Local\Temp\ahk-health-7Aro0C\health.bat.log`, con el error de comando no reconocido | Evidencia del fallo, no del producto |
| `actions.start(1,'builder')` | Rechazado: no se puede iniciar trabajo de builder con el modo en `blocked` | Confirma el bloqueo; tampoco se autorizó `custom:documentation` |
| Build de la plantilla | Registrado el 2026-11-05; **no se re-ejecutó en esta fase** | Comprueba el build de la plantilla, no funcionalidades del producto |

**Declaración de límites.** No se declara un pase de health que no ocurrió. El build real no se re-ejecutó en esta fase y el producto no está implementado: `src/` sigue siendo la plantilla de Vite. Las comprobaciones anteriores verifican entorno, documentación y estructura, no comportamiento del producto.

**Fuentes externas**

| Fuente | Fecha de consulta | Uso |
|---|---|---|
| `https://bootcamps.espol.edu.ec/` | 2026-11-12 | Contenido académico, cifras institucionales y observación del proceso público de solicitud |
| `https://bootcamps.espol.edu.ec/solicita-informacion.html` | 2026-11-12 | Observación del formulario de terceros embebido y de la redirección posterior al envío |

**Revisión propia.** La lectura crítica de este documento por parte de la estudiante queda pendiente.

## 11. Procesos detallados

Hay seis procesos: cuatro del formulario y dos de la landing. Cada regla se escribe una sola vez en el apartado 12 y se referencia aquí por identificador.

### P-01 · Enviar una solicitud de información

| Campo | Contenido |
|---|---|
| Identificador | P-01 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Interesado; el producto ejecuta la simulación |
| Inicio | El interesado activa el botón de envío |
| Condiciones previas | Está en la página del formulario; se ven los cinco campos y la casilla sin premarcar; si llegó de una tarjeta, el programa viene preseleccionado; la lista es fija de tres |
| Datos de entrada | Nombre completo, correo electrónico, número de teléfono, programa de interés, mensaje opcional y consentimiento LOPDP |
| Pasos | 1. Revisa o cambia el programa preseleccionado (usuario). 2. Completa nombre, correo, teléfono y, si quiere, mensaje (usuario). 3. Elige programa si no venía preseleccionado (usuario). 4. Marca el consentimiento (usuario). 5. Activa enviar (usuario). 6. El producto valida (producto, P-02). 7. Si la validación pasa, entra en "enviando": señal de carga y botón bloqueado unos 1,5 s (producto). 8. De forma opcional y no bloqueante, pide el correo a Resend si hay clave (producto, P-04). 9. Al terminar, confirma y limpia (producto, P-03). |
| Decisiones | Si la validación falla, no se llega a "enviando" y se deriva a P-02. El correo no condiciona el resultado del envío. El interesado puede abandonar en cualquier momento y no se guarda nada. |
| Reglas aplicables | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-C01 |
| Éxito | Aviso de confirmación y formulario vacío con la casilla desmarcada |
| Cancelación | Abandona antes de enviar: no hay registro y al volver el formulario aparece vacío |
| Fallo | No existe fallo de envío. Solo hay fallo de validación, que no envía y conserva lo escrito |

### P-02 · Validar el formulario

| Campo | Contenido |
|---|---|
| Identificador | P-02 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Producto; el interesado corrige |
| Inicio | El interesado activa el botón de envío |
| Condiciones previas | El formulario está visible con los cinco campos y la casilla |
| Datos de entrada | Contenido actual de los cinco campos y estado de la casilla |
| Pasos | 1. Comprueba que nombre, correo, teléfono y programa no estén vacíos (producto). 2. Comprueba el correo: una sola "@" y dominio con punto (producto). 3. Comprueba el teléfono: solo dígitos y exactamente 9 o 10 (producto). 4. Comprueba que el programa pertenezca a la lista de tres (producto). 5. Comprueba que el consentimiento esté marcado (producto). 6. Si hay errores, muestra el mensaje junto a cada campo afectado y no envía (producto). 7. El interesado corrige y vuelve a enviar (usuario). 8. Si todo es correcto, continúa en P-01, paso 7 (producto). |
| Decisiones | Los errores de varios campos se muestran a la vez, cada uno junto a su campo. La validación es inmediata y en el navegador. El mensaje no se valida por contenido ni longitud. |
| Reglas aplicables | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-C01 |
| Éxito | El envío continúa hacia P-01 |
| Cancelación | Deja de corregir y abandona: no se envía nada y no queda registro |
| Fallo | Error de validación: mensajes junto a los campos y lo escrito se conserva |

### P-03 · Confirmar y limpiar el formulario

| Campo | Contenido |
|---|---|
| Identificador | P-03 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Producto; el interesado observa |
| Inicio | Fin de la simulación posterior a una validación correcta |
| Condiciones previas | El formulario pasó la validación y el estado "enviando" está activo |
| Datos de entrada | Ninguno nuevo; se usa el resultado de la simulación |
| Pasos | 1. Muestra el aviso "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" (producto). 2. Limpia los cinco campos (producto). 3. Desmarca el consentimiento (producto). 4. Habilita de nuevo el botón (producto). 5. El interesado puede iniciar otra solicitud desde cero (usuario). |
| Decisiones | El aviso aparece en la misma página; no se navega a una pantalla de agradecimiento. La limpieza es total: no se conserva ni el programa preseleccionado. |
| Reglas aplicables | RN-08, RN-09, RN-10 |
| Éxito | Aviso visible y formulario vacío, casilla incluida |
| Cancelación | No aplica: el proceso es automático una vez iniciado |
| Fallo | Si se cierra la página durante la simulación no se ve el aviso y no queda registro |

### P-04 · Enviar correo de confirmación (PLUS opcional)

| Campo | Contenido |
|---|---|
| Identificador | P-04 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Producto, con Resend; el interesado es el destinatario |
| Inicio | Una solicitud superó la validación y entró en "enviando" |
| Condiciones previas | El correo del interesado es válido según RN-02 |
| Datos de entrada | Correo electrónico, nombre completo y programa elegido |
| Pasos | 1. Comprueba si hay clave de Resend configurada (producto). 2. Sin clave, omite el correo y deja continuar el flujo (producto). 3. Con clave, solicita el envío al interesado (producto). 4. Si se completa, el interesado recibe el correo además del aviso (producto). 5. Si falla, registra el fallo en la consola del navegador y deja continuar el flujo (producto). |
| Decisiones | Resend es opcional: nunca es requisito para el aviso ni para la limpieza. El resultado del correo no se comunica como error al interesado. |
| Reglas aplicables | RN-02, RN-10, RN-11, RN-12, RN-13 |
| Éxito | Con clave y envío correcto, el interesado recibe el correo y ve el aviso |
| Cancelación | No aplica: el correo no se puede cancelar desde la interfaz |
| Fallo | Sin clave o con fallo del servicio: aviso, limpieza y ningún bloqueo |

### P-05 · Recorrer la oferta académica

| Campo | Contenido |
|---|---|
| Identificador | P-05 |
| Caso relacionado | `uc-landing-oferta-academica` |
| Actor | Visitante |
| Inicio | El visitante abre la landing |
| Condiciones previas | El sitio está publicado y accesible; lista fija de tres programas; el contenido académico proviene del sitio oficial |
| Datos de entrada | Ninguno aportado por el visitante |
| Pasos | 1. Ve el hero con nombre y logotipo, título, descripción, recurso visual y CTA "Solicita información" (producto). 2. Se desplaza a la sección de programas (usuario). 3. Lee en cada tarjeta descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información" (usuario). 4. Lee los beneficios institucionales (usuario). 5. Llega al CTA final con "Quiero más información" (producto). 6. Decide si navega al formulario o sigue leyendo (usuario). |
| Decisiones | Se puede recorrer en cualquier orden; no hay pasos obligatorios. Si falta un contenido, no se inventa y se declara pendiente. No exige autenticación ni dato alguno. |
| Reglas aplicables | RN-C01, RN-C02, RN-C03, RN-C04, RN-L01, RN-L02, RN-L03, RN-L04, RN-L05, RN-L07, RN-L08 |
| Éxito | El visitante ve la oferta completa de los tres programas en una sola página |
| Cancelación | Puede abandonar en cualquier momento sin dejar datos |
| Fallo | Si el recurso visual no carga, el texto y el CTA siguen visibles y utilizables; si un contenido no está publicado, se declara pendiente |

### P-06 · Llegar al formulario desde la landing

| Campo | Contenido |
|---|---|
| Identificador | P-06 |
| Caso relacionado | `uc-landing-oferta-academica`; el envío posterior es de `uc-solicitud-informacion-interesado` |
| Actor | Visitante |
| Inicio | El visitante activa cualquiera de los cinco puntos de entrada: el CTA del hero, los tres botones de las tarjetas de programa o el CTA final |
| Condiciones previas | La landing muestra el CTA del hero, los botones de las tres tarjetas de programa y el botón del cierre; existe una página de formulario publicada |
| Datos de entrada | El programa de la tarjeta de origen, cuando se navega desde su botón |
| Pasos | 1. Activa un CTA (usuario). 2. El producto navega a la página del formulario; los cinco puntos de entrada llevan a la misma (producto). 3. Si el origen es una tarjeta, abre el selector con ese programa preseleccionado (producto). 4. Si el origen es el hero o el cierre, abre el selector vacío (producto). 5. Continúa en el formulario, regido por P-01 a P-04 (usuario). |
| Decisiones | El programa preseleccionado es un valor inicial, no fijo, y puede cambiarse. La navegación de vuelta está disponible desde el formulario. |
| Reglas aplicables | RN-C03, RN-L03, RN-L04, RN-L06, RN-14 |
| Éxito | El visitante está en el formulario, con el programa preseleccionado o el selector vacío según el origen |
| Cancelación | Si abandona la navegación, permanece donde estaba y no se envía nada |
| Fallo | No existe estado de error de navegación propio de la landing |

## 12. Reglas del negocio

Cada regla se escribe una sola vez en esta tabla y se referencia desde los procesos. Las reglas RN pertenecen al formulario; las RN-C son compartidas entre landing y formulario; las RN-L son propias de la landing.

**Reglas del formulario**

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-01 | Envía con nombre completo vacío o solo espacios | Mensaje claro junto al campo y no envía | Sin nombre no se puede contactar | P-01, P-02 |
| RN-02 | Envía con correo vacío o formato inválido | Exige una sola "@" y dominio con punto; si no, mensaje junto al campo y no envía | El correo es la vía de confirmación y contacto | P-01, P-02, P-04 |
| RN-03 | Envía con teléfono vacío o formato inválido | Acepta solo dígitos y exactamente 9 o 10; otro carácter o longitud produce mensaje y no envía | El PDF pide caracteres permitidos y cantidad razonable; 9 y 10 cubren fijo y celular de Ecuador y dan un criterio comprobable | P-01, P-02 |
| RN-04 | Envía sin programa o con valor fuera de la lista | Exige un programa de la lista de tres; con selector vacío o valor ajeno no envía | La solicitud debe indicar de qué programa se pide información | P-01, P-02 |
| RN-05 | Deja el mensaje vacío | Acepta el envío sin mensaje y no muestra error | El mensaje es opcional por decisión de la estudiante | P-01, P-02 |
| RN-06 | Elige un programa | Admite un solo programa por solicitud; el selector es de selección única | Una solicitud corresponde a un programa | P-01, P-02 |
| RN-07 | Envía con el consentimiento sin marcar | Muestra el error junto a la casilla y no envía; la casilla nunca está premarcada | El tratamiento de datos exige consentimiento explícito y no inducido | P-01, P-02 |
| RN-08 | Doble clic o clic repetido durante la simulación | Bloquea el botón mientras dura "enviando" y produce un solo envío | Evita confirmaciones y correos duplicados | P-01, P-03 |
| RN-09 | Una solicitud termina con éxito | Limpia los cinco campos, desmarca la casilla y habilita el botón | Deja el formulario listo sin datos residuales | P-01, P-03 |
| RN-10 | En cualquier momento del recorrido | No persiste ningún dato: sin backend, base de datos, almacenamiento local ni registro histórico | El alcance es un frontend con envío simulado | P-01, P-02, P-03, P-04 |
| RN-11 | Hay clave de Resend y el envío se completa | Envía el correo y el flujo continúa igual: aviso y limpieza | El correo es un PLUS de valor para el interesado | P-01, P-04 |
| RN-12 | No hay clave de Resend | Omite el correo, no muestra error y el flujo continúa igual: aviso y limpieza | El PLUS opcional no puede impedir el uso del formulario | P-01, P-04 |
| RN-13 | Hay clave y el envío falla | Registra el fallo, no muestra error al interesado y el flujo continúa igual: aviso y limpieza | Un fallo de un servicio externo no debe romper el recorrido | P-01, P-04 |
| RN-14 | Llega al formulario desde el botón de una tarjeta | Abre el selector con ese programa preseleccionado y permite cambiarlo | Ahorra un paso y mantiene el contexto | P-01, P-02, P-06 |

**Reglas compartidas**

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-C01 | Se define la oferta en landing y selector | Lista fija de exactamente tres programas con las etiquetas del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence"; sin pantalla de administración | La v1 no incluye administración y las etiquetas del PDF son el texto visible acordado | P-01, P-02, P-05 |
| RN-C02 | Se redacta el contenido académico | Todo proviene del sitio oficial `https://bootcamps.espol.edu.ec/` y no se inventa; lo no publicado se declara pendiente | Evita afirmar datos falsos sobre la oferta | P-05 |
| RN-C03 | Se activa un punto de entrada de la landing | El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario; el enlace explícito de vuelta a la landing lo fija RN-L06 | Un solo destino mantiene el recorrido simple | P-05, P-06 |
| RN-C04 | Se redactan beneficios o resultados | No se prometen resultados, empleabilidad ni condiciones de admisión; las cifras institucionales se citan como declaración de la institución y con su fuente | Protege a la institución y al visitante de expectativas no comprometidas | P-05 |

**Reglas propias de la landing**

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-L01 | Se maqueta la sección de programas | Exactamente una tarjeta por programa: tres en total | Cada programa debe compararse de forma aislada | P-05 |
| RN-L02 | Se compone cada tarjeta | Incluye descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información" | El PDF exige esos cinco elementos por programa | P-05 |
| RN-L03 | Se preselecciona el programa al llegar desde una tarjeta | Remite a RN-14 de `spec-formulario-solicitud-informacion`: el selector llega preseleccionado cuando el visitante entra desde la tarjeta de un programa; la regla canónica es RN-14 | Cada regla se escribe una sola vez en esta tabla | P-05, P-06 |
| RN-L04 | Entra directo al formulario | El selector aparece vacío y debe elegir antes de enviar | Evita enviar una solicitud con un programa supuesto | P-05, P-06 |
| RN-L05 | Un contenido no está publicado oficialmente | La tarjeta no lo inventa y lo declara pendiente | Coherencia con RN-C02 | P-05 |
| RN-L06 | Está en la página del formulario | Existe un enlace explícito de vuelta a la landing, siempre disponible | La navegación entre las dos páginas debe ser explícita | P-06 |
| RN-L07 | Se compone el hero | Muestra nombre y logotipo, título, descripción de la formación, recurso visual y CTA "Solicita información" | Es el primer punto de contacto y debe identificar a la institución | P-05 |
| RN-L08 | Se compone el cierre | El CTA final muestra "¿Listo para impulsar tu futuro en tecnología?" y el botón "Quiero más información" | Cierra el recorrido con una última oportunidad de conversión | P-05 |

**Límite numérico del alcance.** El único valor numérico con regla propia es la cantidad de dígitos del teléfono: exactamente 9 o 10, solo dígitos. No hay importes, tasas ni agregados.

## 13. Datos necesarios y su significado

| Dato | Significado | Origen | Obligatoriedad | Valores permitidos | Quién puede verlo o modificarlo | Qué ocurre si falta |
|---|---|---|---|---|---|---|
| Nombre completo | Identificación de la persona que pide información; es con lo que se la nombraría al contactarla | Usuario, al escribir | Obligatorio | Texto libre no vacío | Solo el interesado en el navegador; no se conserva. Con Resend configurado se envía al servicio para componer el correo | Mensaje junto al campo; el envío no continúa |
| Correo electrónico | Vía de confirmación y de contacto | Usuario, al escribir | Obligatorio | Formato con una sola "@" y dominio con punto | Solo el interesado; además es el destinatario del correo opcional | Mensaje junto al campo; el envío no continúa |
| Número de teléfono | Vía de contacto directo | Usuario, al escribir | Obligatorio | Solo dígitos; exactamente 9 o 10 | Solo el interesado en el navegador; no se envía a ningún servicio | Mensaje junto al campo; el envío no continúa |
| Programa de interés | Indica de qué programa se pide información | Usuario al elegir, o producto al preseleccionar desde una tarjeta | Obligatorio | Uno de los tres valores de la lista fija | Solo el interesado; con Resend configurado se envía al servicio junto al correo | Mensaje junto al selector; el envío no continúa |
| Mensaje | Texto libre que la persona quiere añadir | Usuario, al escribir | Opcional | Texto libre, incluido vacío | Solo el interesado | No ocurre nada; el envío continúa |
| Consentimiento LOPDP | Manifestación explícita de aceptación del tratamiento de datos | Usuario, al marcar | Obligatorio | Marcado o desmarcado; nunca premarcado | Solo el interesado; no se conserva ni se envía | Mensaje junto a la casilla; el envío no continúa |

**Aclaración sobre conservación.** Los seis datos existen únicamente en la memoria del navegador durante la sesión de la página. Nada se conserva: no hay almacenamiento, ni archivo, ni base de datos, ni historial. Al limpiar el formulario o cerrar la página desaparecen. La única salida de datos del navegador es el correo opcional de Resend, que usa nombre, correo y programa cuando hay clave configurada.

## 14. Validaciones, permisos y restricciones

**Validaciones por campo y mensaje propuesto**

| Campo | Qué se comprueba | Mensaje propuesto | Puede corregir |
|---|---|---|---|
| Nombre completo | Que no esté vacío ni contenga solo espacios | "Ingresa tu nombre completo." | Sí |
| Correo electrónico | Que no esté vacío y cumpla el formato de una sola "@" y dominio con punto | "Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com." | Sí |
| Número de teléfono | Solo dígitos y exactamente 9 o 10 | "El teléfono debe tener solo números, con 9 o 10 dígitos." | Sí |
| Programa de interés | Que haya un programa de la lista de tres | "Selecciona el programa que te interesa." | Sí |
| Mensaje | Ninguna: es opcional | No muestra mensaje | No aplica |
| Consentimiento LOPDP | Que la casilla esté marcada | "Debes aceptar el tratamiento de tus datos personales para enviar la solicitud." | Sí |

Los mensajes se muestran en español, junto al campo afectado, y todos los errores de una misma validación aparecen a la vez. La literalidad es una propuesta de redacción pendiente de confirmación.

**Permisos: lo que la v1 no tiene**

No hay autenticación ni roles. No existe inicio de sesión, ni cuentas, ni perfiles, ni permisos diferenciados. El único actor que actúa es el visitante o interesado, y actúa solo sobre su propia sesión del navegador. Nadie más puede ver ni modificar lo que escribió, porque nada se guarda y no hay a quién dárselo.

Esto tiene una consecuencia que conviene decir sin adornos: ocultar una opción en la interfaz no equivale a definir un permiso. En la v1 no hay opciones que ocultar —no hay bandeja, ni panel, ni administración—, y por eso no hay permisos que definir. Cuando se incorporen la bandeja o las métricas, los permisos serán un requisito nuevo, no una ampliación de algo ya existente.

**Restricción de tratamiento de datos**

El consentimiento LOPDP es una restricción, no un campo decorativo: sin casilla marcada no hay envío. El texto vigente propuesto menciona nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje, la finalidad de gestionar la solicitud y contactar, la lectura de la Política de Privacidad y la posibilidad de ejercer los derechos de acceso, rectificación, eliminación y oposición. Está pendiente de revisión legal y no fija el correo de contacto.

## 15. Estados y cambios permitidos

**Estados del formulario**

| Estado | Cómo se entra | Qué ve el usuario | Qué cambia | Cómo se sale |
|---|---|---|---|---|
| Vacío o con datos | Al abrir la página o mientras escribe | Los cinco campos vacíos o con lo escrito, la casilla desmarcada y el botón habilitado | Nada: es el estado de reposo | Al enviar pasa a "en validación"; al abandonar la página desaparece |
| En validación | Al activar el botón de envío | El formulario tal como está; la comprobación es inmediata | Nada visible de forma relevante | Pasa a "error de validación" o a "enviando" |
| Enviando | Cuando la validación fue correcta | Señal de carga y botón bloqueado, sin posibilidad de un segundo clic | El botón queda deshabilitado unos 1,5 s | Al terminar la simulación pasa a "envío exitoso" |
| Error de validación | Cuando al menos una comprobación falla | Mensajes junto a los campos afectados y el botón habilitado | Se conserva lo escrito; no se limpia nada | Al corregir y enviar de nuevo, o al abandonar |
| Envío exitoso | Al terminar la simulación con validación correcta | El aviso "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" | Se limpian los cinco campos, se desmarca la casilla y se habilita el botón | Cuando el aviso se cierra —duración pendiente de decidir, ver §8— el formulario queda en el estado "vacío o con datos", listo para una nueva solicitud |

**Estados temporales frente a estados del producto.** "Enviando" es un estado temporal de la interfaz: dura lo que dura la simulación y no representa una situación del negocio. "En validación" también es momentáneo. Los estados con significado para el producto son tres: el formulario en reposo —vacío o con datos—, el formulario con errores de validación y el formulario tras un envío exitoso. No hay estados de negocio como "solicitud recibida", "en atención" o "atendida", porque no hay solicitud guardada.

**Por qué la landing no necesita ciclo de estados.** La landing solo presenta contenido: no recibe datos, no valida y no envía. Su recorrido es de lectura y navegación; lo único que puede cambiar es el contenido pendiente de una tarjeta, que es una condición editorial y no un estado del usuario. Por eso no se le define una máquina de estados.

**No existe estado de error de envío.** El envío es simulado y no hay backend que pueda fallar. El único fallo posible —el del correo de Resend— no se refleja en la interfaz por decisión explícita: se registra internamente y el usuario ve el mismo resultado.

## 16. Cálculos y ejemplos

**No aplica.** En este alcance no hay importes, tasas, impuestos, descuentos, promedios ni agregados que calcular. El único tratamiento numérico es la cantidad de dígitos del teléfono, que es una validación de formato y no un cálculo de negocio. Tampoco hay contadores ni métricas: no se acumulan solicitudes porque nada se conserva.

**Ejemplo de límite del teléfono** (ilustrativo, sin código)

| Valor introducido | Dígitos | Resultado |
|---|---|---|
| `12345678` | 8 | Inválido: mensaje de longitud |
| `123456789` | 9 | Válido |
| `1234567890` | 10 | Válido |
| `12345678901` | 11 | Inválido: mensaje de longitud |
| `12345678A` | 9 caracteres, uno no numérico | Inválido: mensaje de solo dígitos |

Este ejemplo describe el criterio, no una implementación. No se escribe código en este documento.

## 17. Alternativas, errores y recuperación

| Situación | Qué ve el usuario | Qué cambia o permanece | Cómo continúa |
|---|---|---|---|
| Campo obligatorio vacío | Mensaje junto al campo vacío | Lo escrito se conserva; no se envía | Corrige y vuelve a enviar |
| Correo inválido: sin "@", con dos "@" o dominio sin punto | Mensaje de correo inválido junto al campo | Lo demás se conserva; no se envía | Corrige el correo y reintenta |
| Teléfono inválido por caracteres —letras, símbolos, espacios, guiones o "+"— o por longitud —8 u 11 dígitos— | Mensaje de solo dígitos o de longitud junto al campo | Lo demás se conserva; no se envía | Corrige el teléfono y reintenta |
| Programa sin elegir | Mensaje junto al selector | Los demás campos se conservan | Elige uno de los tres y reintenta |
| Consentimiento sin marcar | Mensaje junto a la casilla | Todo lo escrito se conserva; no se envía | Marca la casilla y reintenta sin perder nada |
| Doble clic o clic repetido en enviar | Un solo aviso y una sola limpieza; el botón se ve bloqueado | No se duplica el envío | Espera el fin de la simulación |
| Resend sin clave configurada | El aviso de confirmación, sin ningún error | El formulario se limpia igual | Puede iniciar otra solicitud |
| Resend con fallo del servicio | El mismo aviso, sin ningún error | El fallo se registra internamente y el formulario se limpia igual | Puede iniciar otra solicitud |
| Abandona la página antes de enviar | Nada: no hay aviso | No se envía ni se conserva nada | Al volver encuentra el formulario vacío |
| Regresa tras un envío exitoso | El formulario vacío | No queda rastro del envío anterior; sin programa preseleccionado si entró directo | Puede enviar una nueva solicitud desde cero |
| Llega al formulario sin pasar por una tarjeta | El selector de programa vacío | Nada más cambia | Debe elegir un programa antes de enviar |

## 18. Criterios de aceptación y ejemplos comprobables

Los criterios describen comportamiento esperado, no resultados de pruebas. **No se ejecutaron pruebas** de estos criterios: el producto no está implementado y `src/` sigue siendo la plantilla de Vite.

| ID | Condición inicial | Acción | Resultado esperado | Proceso | Reglas |
|---|---|---|---|---|---|
| CA-01 | Página del formulario abierta | Observar el formulario | Exactamente cinco campos y una casilla de consentimiento desmarcada | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-07 |
| CA-02 | Formulario vacío | Observar el desplegable | Tres opciones: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence" | P-01 | RN-04, RN-C01 |
| CA-03 | Formulario válido con teléfono de 9 dígitos | Activar enviar | Pasa a "enviando": señal de carga y botón bloqueado | P-01 | RN-08 |
| CA-04 | Formulario válido en "enviando" | Esperar aproximadamente 1,5 s | Aparece el aviso "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" | P-03 | RN-09 |
| CA-05 | Envío exitoso | Observar el formulario tras el aviso | Cinco campos vacíos, casilla desmarcada y botón habilitado | P-03 | RN-09 |
| CA-06 | Formulario válido con teléfono de 9 dígitos | Enviar | La validación del teléfono pasa y el flujo continúa | P-02 | RN-03 |
| CA-07 | Formulario válido con teléfono de 10 dígitos | Enviar | La validación del teléfono pasa y el flujo continúa | P-02 | RN-03 |
| CA-08 | Teléfono de 8 dígitos, resto válido | Enviar | Mensaje de longitud junto al teléfono; no llega a "enviando" | P-02 | RN-03 |
| CA-09 | Teléfono de 11 dígitos, resto válido | Enviar | Mensaje de longitud junto al teléfono; no llega a "enviando" | P-02 | RN-03 |
| CA-10 | Teléfono con una letra intercalada, resto válido | Enviar | Mensaje de solo dígitos; no llega a "enviando" | P-02 | RN-03 |
| CA-11 | Teléfono con "+", espacio o guion, resto válido | Enviar | Mensaje de solo dígitos; no llega a "enviando" | P-02 | RN-03 |
| CA-12 | Correo sin "@", con dos "@" o dominio sin punto | Enviar | Mensaje de correo inválido; no llega a "enviando" | P-02 | RN-02 |
| CA-13 | Formulario completo y válido, consentimiento sin marcar | Enviar | Error junto a la casilla; no llega a "enviando" | P-02 | RN-07 |
| CA-14 | Formulario válido | Doble clic rápido en enviar | Un solo envío: un aviso y una limpieza; el botón sigue bloqueado durante la simulación | P-01, P-03 | RN-08 |
| CA-15 | Clave de Resend configurada y envío correcto | Enviar un formulario válido | El interesado recibe el correo y además ve el aviso y el formulario limpio | P-04 | RN-11 |
| CA-16 | Sin clave de Resend | Enviar un formulario válido | No se envía correo, no aparece error, ve el aviso y el formulario limpio | P-04 | RN-12 |
| CA-17 | Clave configurada y servicio devolviendo error | Enviar un formulario válido | El fallo se registra; no ve error y ve el aviso y el formulario limpio | P-04 | RN-13 |
| CA-18 | Un campo obligatorio vacío, resto válido | Enviar | Mensaje junto al campo vacío, lo escrito se conserva; no llega a "enviando" | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-19 | Llega desde el botón de la tarjeta "Data Science" | Observar el selector | Aparece preseleccionado "Data Science" y puede cambiarlo | P-01 | RN-14, RN-C01 |
| CA-20 | Landing abierta | Observar el hero | Nombre y logotipo, título, descripción de la formación, recurso visual y CTA "Solicita información" | P-05 | RN-L07 |
| CA-21 | Landing abierta | Observar la sección de programas | Exactamente tres tarjetas con las etiquetas acordadas | P-05 | RN-C01, RN-L01 |
| CA-22 | Landing abierta | Revisar cada tarjeta | Cada una con descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información" | P-05 | RN-L02 |
| CA-23 | Landing abierta | Observar los beneficios | Sección de beneficios institucionales con información del sitio oficial y cifras citadas con su fuente | P-05 | RN-C02, RN-C04 |
| CA-24 | Landing abierta | Observar el final | CTA final "¿Listo para impulsar tu futuro en tecnología?" con "Quiero más información" | P-05 | RN-L08 |
| CA-25 | Landing abierta | Activar "Solicita información" del hero | Navega al formulario con el selector vacío | P-06 | RN-C03, RN-L04 |
| CA-26 | Landing abierta | Activar "Solicitar información" de "Data Science" | Navega al formulario con "Data Science" preseleccionado | P-06 | RN-C03, RN-14, RN-L03 |
| CA-27 | Landing abierta | Activar "Quiero más información" | Navega a la misma página de formulario que los demás puntos de entrada | P-06 | RN-C03 |
| CA-28 | Página del formulario abierta | Activar el enlace de vuelta | Regresa a la landing sin perder el contenido de la oferta | P-06 | RN-L06 |
| CA-29 | Un contenido académico no está publicado | Revisar la tarjeta | Muestra una nota de contenido pendiente y no contiene texto inventado | P-05 | RN-C02, RN-L05 |
| CA-30 | Landing abierta | Buscar autenticación, administración o enlaces a precios y fechas | No hay inicio de sesión, ni administración, ni publicación de precios o fechas no confirmadas | P-05 | RN-C01, RN-C04 |
| CA-31 | Landing abierta | Revisar textos de beneficios y programas | No hay promesas de resultados, empleabilidad ni condiciones de admisión; las cifras se atribuyen a la institución | P-05 | RN-C04 |

**Límites numéricos y escenarios de Resend en los criterios.** Los criterios CA-06 a CA-11 cubren el límite del teléfono: 9 y 10 válidos; 8 y 11 inválidos; caracteres no numéricos inválidos. Los criterios CA-15, CA-16 y CA-17 cubren los tres escenarios de Resend: envío correcto, sin clave y fallo del servicio.

**Nota sobre CA-15.** CA-15 depende de un efecto externo al navegador: su evidencia es la recepción del correo, no una comprobación en pantalla. Por eso el correo es un PLUS opcional y no un criterio bloqueante del recorrido.

## 19. Relación entre casos, procesos, reglas y criterios

Esta matriz usa solo identificadores definidos en los apartados 11, 12 y 18.

| caso de uso | proceso | reglas | datos o estados relevantes | criterios de aceptación | especificación fuente |
|---|---|---|---|---|---|
| `uc-solicitud-informacion-interesado` | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-C01 | Los cinco campos, consentimiento, programa preseleccionado, estado "enviando" | CA-01, CA-02, CA-03, CA-14, CA-19 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-02 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-C01 | Campos completos, formato de correo, 9 o 10 dígitos, programa de la lista, casilla marcada; estado "error de validación" | CA-06, CA-07, CA-08, CA-09, CA-10, CA-11, CA-12, CA-13, CA-18 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-03 | RN-08, RN-09, RN-10 | Estado "envío exitoso"; campos y consentimiento limpiados | CA-04, CA-05, CA-14 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-04 | RN-02, RN-10, RN-11, RN-12, RN-13 | Clave de Resend presente o ausente; correo, nombre y programa como datos de entrada | CA-15, CA-16, CA-17 | `spec-formulario-solicitud-informacion` |
| `uc-landing-oferta-academica` | P-05 | RN-C01, RN-C02, RN-C03, RN-C04, RN-L01, RN-L02, RN-L03, RN-L04, RN-L05, RN-L07, RN-L08 | Hero, tres tarjetas, beneficios, CTA final; contenido publicado o pendiente | CA-20, CA-21, CA-22, CA-23, CA-24, CA-29, CA-30, CA-31 | `spec-landing-oferta-academica` |
| `uc-landing-oferta-academica` | P-06 | RN-C03, RN-14, RN-L03, RN-L04, RN-L06 | Programa de origen; selector preseleccionado o vacío | CA-25, CA-26, CA-27, CA-28 | `spec-landing-oferta-academica` |
| `uc-atencion-solicitud-nueva-asesora` y `uc-metricas-captacion-vivo` — **fuera de alcance de la v1** | No tienen proceso en la v1 | No tienen reglas en la v1 | Requerirían solicitudes persistidas, roles y estados de atención | Sin criterios evaluables en la v1 | Sin especificación vigente: ambos casos están `superseded` |

La última fila se incluye solo para dejar explícito el límite: esos dos casos no tienen procesos, reglas ni criterios evaluables en esta versión.

## 20. Cambios respecto de la primera entrega

| Qué cambió | Cómo se describía antes | Decisión actual | Por qué cambió | Documentos afectados |
|---|---|---|---|---|
| Número de casos | Tres casos: A, B y C | Dos casos: landing y formulario; B y C en `superseded` | B y C exigían backend, roles y persistencia | `uc-atencion-solicitud-nueva-asesora`, `uc-metricas-captacion-vivo`, ambas especificaciones |
| Campos del formulario | Ocho campos: nombre, correo, WhatsApp, programa, comentario, ciudad, nivel educativo y "cómo nos conociste" | Cinco campos: nombre completo, correo, teléfono, programa y mensaje; más consentimiento | El PDF define cinco campos y el resto no aportaba a la v1 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Confirmación al interesado | Correo real de confirmación más WhatsApp al interesado | Envío simulado con aviso en pantalla y Resend PLUS opcional | Sin backend no hay correo propio garantizable; Resend no puede condicionar el recorrido | Ambas especificaciones |
| Aviso al equipo | Aviso por correo y WhatsApp al equipo de ventas al entrar una solicitud | Sin aviso interno | Sin backend ni destinatario definido no hay aviso posible | Caso B, ambas especificaciones |
| Registro de la solicitud | Sistema propio con registro y estado "nueva" | Sin persistencia: nada se guarda | La v1 es un frontend con envío simulado | Caso B, caso C, ambas especificaciones |
| Confirmación en pantalla | Pantalla de confirmación aparte | Aviso breve en la misma página y limpieza del formulario | Mantiene el recorrido en un solo lugar y permite repetir el envío | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Texto de consentimiento LOPDP | Mencionaba WhatsApp, ciudad, nivel educativo y "cómo nos conociste" | Menciona nombre, correo, teléfono, programa y mensaje | Regularización a los cinco campos reales; el texto anterior describía datos que ya no se piden | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Pantallas del producto | Tres: formulario, bandeja y panel de métricas | Dos: landing y formulario | Consecuencia de retirar B y C | Este documento, ambas especificaciones |
| Precio, duración y fechas | No se publicaban en la v1 | Se mantiene la exclusión y la pregunta abierta | Siguen sin confirmación para publicación | `spec-landing-oferta-academica` |
| Existencia del entregable de la Fase 1 | Los apartados de estado anunciaban `docs/entregas/fase-01.md` como entregado | El archivo no existía; se reconstruyó el 2026-11-12 | La carpeta `entregas/` no existía y el documento nunca se redactó | `docs/entregas/fase-01.md`, `docs/proceso.md` |

**Naturaleza de los cambios.** Son correcciones de redacción la regularización del texto de consentimiento y el registro de que la Fase 1 no existía; son precisiones de reglas el límite de 9 o 10 dígitos del teléfono, la definición de los tres escenarios de Resend y la distinción entre estados temporales y estados del producto; son modificaciones de alcance el paso de tres casos a dos, el paso de ocho campos a cinco, el envío simulado en lugar de correo real y WhatsApp, la desaparición del aviso interno, la ausencia de persistencia y el aviso en la misma página en lugar de una pantalla aparte.

<!-- AHK-LEARNING-CHECKPOINT: F2-SINTESIS documento acumulativo preparado el 2026-11-12; revisión de la estudiante pendiente -->
