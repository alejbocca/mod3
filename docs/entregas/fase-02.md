# Fase 2 · Procesos y reglas del negocio — Coding Bootcamps ESPOL

Este documento integra y actualiza la definición de la Fase 1. Se puede leer de forma autónoma: contiene el problema, los usuarios, el alcance, las pantallas, los casos de uso, los procesos, las reglas del negocio, los datos, las validaciones, los estados, las alternativas, los criterios de aceptación y la trazabilidad entre todo lo anterior.

## 1. Identificación del proyecto

| Campo | Valor |
|---|---|
| Nombre del producto | Coding Bootcamps ESPOL — plataforma de promoción y solicitud de información |
| Autoría | Alejandra Bocca (trabajo individual) |
| Cohorte | CB PFSD4 VI Cohorte Frontend React |
| Fecha del documento | 2026-12-04 (actualizado 2026-12-04, tercera ronda) |
| Versión | 3.2 |
| Identificación | Fase 2 · Procesos y reglas del negocio |
| Modalidad | Individual |

Este documento integra y actualiza la definición de la Fase 1: conserva el problema y el contexto, reemplaza el alcance por el de tres pantallas con backend, persistencia y acceso de ventas (decisiones D1 a D6 del 2026-12-04 y las 11 decisiones de la segunda ronda y las 4 de la tercera ronda del mismo día) y reorganiza los procesos y las reglas en una sola versión vigente. Es un documento de definición funcional: lo que no decidió la estudiante figura como «por definir» o como pregunta abierta, no como decisión (la versión 3.1 resuelve 11 de las 12 preguntas abiertas de la 3.0 y la 3.2 resuelve los cuatro detalles de ventas que la 3.1 dejó por definir); el caso y la especificación del formulario, y después el caso y la especificación de ventas, fueron aprobados por la estudiante el 2026-12-04.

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

En `https://bootcamps.espol.edu.ec/` la solicitud se atiende en una página propia del sitio, `https://bootcamps.espol.edu.ec/solicita-informacion.html`, que no contiene un formulario construido por el sitio: embebe un formulario de un tercero en un marco del servicio Tally (`https://tally.so/embed/RWx06v`). Al enviarse, ese formulario avisa a la página mediante un mensaje del navegador y la página redirige a `gracias.html`; en el código observado no aparece un backend propio del bootcamp que reciba, guarde o consulte las solicitudes. Esa observación describe cómo funciona hoy el sitio público; no justifica que el producto prescinda de un servidor propio: desde D1 (2026-12-04) el producto guarda las solicitudes y las consulta el equipo de ventas, y el formulario se define como una pieza propia del producto. La observación se limita a lo publicado en esa página en la fecha indicada; no describe procesos internos del bootcamp. La página oficial no muestra un backend propio que reciba la solicitud; sí se observa que el envío se apoya en un servicio externo y que la página posterior registra eventos de analítica de terceros.

## 3. Usuarios y objetivos

En la versión 1 hay tres actores vigentes.

| Actor | Quién es | Objetivo en la v1 |
|---|---|---|
| Visitante de la landing | Persona que llega al sitio sin autenticarse, por redes sociales, un evento, una recomendación o un buscador. | Conocer la oferta de los tres programas y decidir si solicita información. |
| Interesado que envía la solicitud | Visitante que ya decidió pedir información y completa el formulario. | Enviar su solicitud y recibir una confirmación inmediata de que fue recibida. |
| Asesora de ventas | Persona del equipo de ventas con una cuenta de rol «ventas» (D2, 2026-12-04). | Ver la lista de solicitudes guardadas y marcar cada una como «nueva» o «atendida» (D3), sin asignación ni notas. |

**Actor retirado del alcance**

- **Supervisor.** Su objetivo era medir la captación y la atención con datos agregados en vivo. Sigue fuera de la v1: las métricas no se pidieron en D1 a D6, aunque ahora existan datos guardados.

**Efecto sobre el alcance**

El producto cubre la captación y una atención mínima: presentar la oferta, permitir que una persona manifieste su interés, guardar su solicitud y permitir que ventas la vea y marque si ya la atendió. Recibir y atender (marcar) entran en la v1; asignar, anotar y medir siguen fuera y se conservan como mejora futura. La v1 resuelve la ausencia de confirmación al interesado, deja de depender de un archivo descargado y centraliza las solicitudes en una lista de ventas. Además, como PLUS opcional, prevé un correo de aviso al equipo de ventas tras guardar la solicitud; si ese aviso falla, la solicitud sigue guardada y visible en la lista. La v1 no resuelve la asignación ni la medición.

## 4. Descripción general de la solución

En lenguaje natural, el recorrido completo es el siguiente. Una persona llega a la landing y ve el hero con el nombre y el logotipo de Coding Bootcamps ESPOL, un título, una descripción de la formación en tecnología, un recurso visual y el botón "Solicita información". Se desplaza y encuentra exactamente tres tarjetas, una por programa, cada una con su descripción general, qué aprenderá, los módulos o tecnologías, las habilidades y un botón "Solicitar información". Puede seguir hasta la sección de beneficios institucionales y hasta el cierre, donde el botón "Quiero más información" ofrece una última entrada al formulario.

Cualquiera de esos botones lleva a la misma página de formulario. Si vino del botón de una tarjeta, el selector de programa llega con ese programa ya elegido y puede cambiarlo; si vino del hero o del cierre, el selector llega vacío.

En el formulario la persona encuentra cinco campos —nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje— y una casilla de consentimiento LOPDP que nunca aparece marcada. Completa lo que corresponde, marca la casilla y envía. El producto revisa en el navegador que los cuatro primeros campos estén completos, que el correo tenga forma de correo, que el teléfono tenga solo dígitos y exactamente 9 o 10, que el programa sea uno de los tres y que el consentimiento esté marcado, y que el mensaje, si existe, no supere 500 palabras (con 500 es válido, con 501 no; vacío es válido). El límite de palabras se comprueba solo al enviar y no hay contador visible mientras se escribe. El formulario muestra además un enlace a la Política de Privacidad, cuyo destino está pendiente y que no crea una tercera página. Si algo falla, muestra todos los errores a la vez, cada uno junto a su campo, conserva lo escrito y lleva el foco al primer campo con error, en el orden del formulario (a la casilla de consentimiento si ese es el único error). El mensaje de error de un campo desaparece en cuanto la persona empieza a corregirlo.

El servidor valida de nuevo con las mismas reglas (RN-01 a RN-07 y RN-15); si rechaza la solicitud, el interesado ve el mismo error de guardado. Si todo está correcto, el formulario sigue visible, aparece una señal de carga y quedan bloqueados el botón de envío, los cinco campos y la casilla de consentimiento mientras el producto guarda la solicitud con estado inicial «nueva». Solo cuando el servidor confirma el guardado se muestra un aviso breve (toast) en la misma página, que permanece visible 2 segundos y luego desaparece: «¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo». En ese momento los cinco campos se vacían, la casilla se desmarca y el formulario vuelve a estar disponible. Si el guardado falla o el servidor no confirma en 10 segundos, se muestra junto al botón de envío el error «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», el formulario conserva lo escrito y no aparece el toast (D4). Se guarda también la constancia del consentimiento con su fecha. Si la persona reenvía, los duplicados se aceptan como filas separadas (limitación declarada). No se navega a otra pantalla.

De forma opcional, si existe una clave de Resend configurada y la solicitud quedó guardada, el servidor pide a ese servicio el envío de dos correos: uno de confirmación al interesado y otro, aparte, de aviso al equipo de ventas con los datos de la solicitud (nombre completo, correo electrónico, teléfono, programa de interés y mensaje). Los dos correos son independientes y su fallo es silencioso (D5): la persona ve exactamente el mismo aviso y el equipo de ventas igual ve la solicitud en su lista. Cada correo se reintenta una sola vez; si falla tras el reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible. Si falla el guardado, no se envía ningún correo.

Por el lado de ventas, la asesora abre la tercera pantalla por una dirección propia (no hay enlace desde la landing), inicia sesión con una cuenta de rol «ventas» creada por la estudiante, ve la lista de solicitudes guardadas (fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba; filtro por estado) y marca como «atendida» la que ya atendió, con posibilidad de devolverla a «nueva». Sin sesión no se muestra ningún dato de solicitudes. La sesión vence y pide iniciar sesión de nuevo. Las solicitudes se conservan solo el tiempo necesario para atenderlas y luego se eliminan o anonimizan; en la v1 solo hay datos de prueba (D6). Si un titular pide eliminar sus datos, escribe al correo de contacto LOPDP y la estudiante elimina o anonimiza el registro a mano, fuera del producto.

Esta descripción es funcional. No define componentes, librerías, endpoints ni tecnología de almacenamiento, y no afirma que el producto exista o funcione: describe lo que se definió.

## 5. Alcance inicial y exclusiones

**Capacidades comprometidas en la versión 1**

1. El visitante recorre la landing y ve la oferta de los tres programas con el contenido publicado en el sitio oficial.
2. El visitante llega al formulario desde cualquiera de los cinco puntos de entrada —el CTA del hero, los tres botones de las tarjetas de programa y el CTA final—, con el programa preseleccionado si vino de una tarjeta y vacío si vino del hero o del cierre.
3. El interesado envía una solicitud con cinco campos más el consentimiento LOPDP; el producto la guarda con estado «nueva» y, solo con la confirmación del servidor, muestra el toast y limpia el formulario; si el guardado falla, muestra un error visible y conserva lo escrito. El servidor valida con las mismas reglas y se guarda la constancia del consentimiento con fecha.
4. Como PLUS opcional, cuando Resend está configurado y la solicitud quedó guardada, el servidor envía al interesado un correo de confirmación y, aparte, al equipo de ventas un correo de aviso con los datos de la solicitud; su fallo es silencioso y ninguno retrasa ni condiciona lo que ve el interesado.
5. El formulario valida el mensaje con un límite de 500 palabras, muestra todos los errores a la vez con el foco en el primero, bloquea el botón, los cinco campos y la casilla durante el guardado, y enlaza la Política de Privacidad (destino pendiente).
6. La asesora de ventas entra por una dirección propia, inicia sesión con una cuenta de rol «ventas», ve la lista de solicitudes guardadas con filtro por estado y marca cada una como «atendida» o la devuelve a «nueva» (D2, D3, ronda 2).
7. Las solicitudes se conservan solo el tiempo necesario para atenderlas y luego se eliminan o anonimizan, con revisión periódica; en la v1 solo hay datos de prueba y el plazo está pendiente de validación legal (D6).

**Exclusiones explícitas y su justificación**

| Exclusión | Por qué queda fuera |
|---|---|
| Tecnología y arquitectura de backend y de almacenamiento | Este documento es funcional: no define servidor, base de datos, librerías ni endpoints. Que el producto guarde las solicitudes (D1) sí es parte del alcance. |
| Asignación, notas y recordatorios de solicitudes | D3 limita la atención a ver la lista y marcar «nueva» o «atendida»; la asignación, las notas y los recordatorios siguen fuera y pasan a mejoras futuras. |
| Métricas de captación | Ahora hay datos guardados, pero la estudiante no pidió métricas en D1 a D6; el caso `uc-metricas-captacion-vivo` sigue `superseded`. |
| Aviso por WhatsApp, al interesado o al equipo | Exige un proveedor externo nuevo y credenciales; además el PDF no lo pide para esta versión. |
| Avisos internos distintos del correo de aviso al equipo de ventas | El único aviso interno de la v1 es el correo de aviso al equipo de ventas, como PLUS opcional con fallo silencioso, enviado por el servidor tras guardar. Cualquier otro aviso queda fuera. La dirección que lo recibe es hoy un valor de prueba, no la definitiva. |
| Contador de palabras visible y normalización del teléfono | El límite de 500 palabras se comprueba solo al enviar, sin contador visible; el producto rechaza un teléfono con caracteres que no sean dígitos y no lo limpia ni lo corrige. |
| Registro propio de cuentas, administración de cuentas, recuperación automática de contraseña y roles distintos de «ventas» | Entra el inicio de sesión con cuentas de rol «ventas» (D2) creadas por la estudiante. No hay autoservicio ni gestión de usuarios, y la contraseña la restablece la estudiante a mano; son mejoras futuras. Cualquier otro rol no existe. |
| Administración de programas | La lista es fija de tres programas y el contenido se edita con el código; una pantalla de administración exigiría persistencia. |
| Exportación de datos | No se pidió exportar la lista; la asesora la consulta en pantalla. |
| Publicación de precios, duración o fechas de cohorte no confirmadas | Publicar un dato no confirmado compromete a la institución; el contenido se limita a lo publicado oficialmente. |
| Filtro por programa, filtros avanzados, búsqueda e historial de quién y cuándo marcó | Ronda 2: la lista solo se filtra por estado y el estado es reversible sin historial; lo demás queda fuera. |
| Detección de duplicados y eliminación por titular dentro del producto | Ronda 2: los duplicados se aceptan como limitación declarada y la eliminación por titular es un procedimiento manual fuera del producto; ambas funciones son mejoras futuras. |
| Enlace al acceso de ventas desde la landing | Ronda 2: el acceso es por una dirección propia y la landing no cambia. |

**Mejoras futuras**

- Asignación de solicitudes a asesoras, notas y recordatorios.
- Métricas de captación en vivo sobre datos persistidos.
- Filtro por programa, búsqueda y filtros avanzados en la lista de ventas, y historial de quién y cuándo marcó.
- Autoservicio de cuentas, gestión de usuarios y recuperación automática de contraseña.
- Detección de solicitudes duplicadas y función de eliminación por titular dentro del producto.
- Correos de confirmación y de aviso obligatorios y no opcionales, con asunto y cuerpo definidos y seguimiento de entrega.

## 6. Secciones o pantallas previstas

Son tres pantallas y ninguna más.

| Pantalla | Propósito | Actores | Información que muestra | Acciones | Casos y procesos relacionados |
|---|---|---|---|---|---|
| Pantalla 1 · Landing | Presentar la oferta de los tres programas e identificar a la institución. | Visitante | Nombre y logotipo, título, descripción de la formación, recurso visual, tres tarjetas —una por programa— con descripción general, qué aprenderás, módulos o tecnologías y habilidades, sección de beneficios institucionales, CTA final "¿Listo para impulsar tu futuro en tecnología?" y navegación hacia el formulario. | Desplazarse, leer, activar el CTA del hero, el botón de una tarjeta o el botón del CTA final. | `uc-landing-oferta-academica`; P-05 y P-06. |
| Pantalla 2 · Formulario de solicitud | Recoger la solicitud del interesado, guardarla y confirmarle la recepción en la misma página. | Interesado | Cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje), casilla de consentimiento LOPDP sin marcar, enlace a la Política de Privacidad (destino pendiente), botón de envío, mensajes de error junto a cada campo, todos a la vez y con el foco en el primer campo con error, error visible de guardado junto al botón («No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo») y aviso de confirmación (toast) que permanece visible 2 segundos y solo aparece con la confirmación del servidor. | Escribir, elegir programa, marcar el consentimiento, enviar, corregir y volver a enviar, volver a la landing; durante el guardado el botón, los cinco campos y la casilla quedan bloqueados. | `uc-solicitud-informacion-interesado`; P-01 a P-04; alimentada por P-06. |
| Pantalla 3 · Acceso y lista de ventas | Permitir a la asesora iniciar sesión, ver las solicitudes guardadas y marcarlas como atendidas. Se abre por una dirección propia, sin enlace desde la landing. | Asesora de ventas | Acceso con credenciales; con sesión de rol «ventas», lista con fecha, nombre, correo, teléfono, programa, mensaje completo y estado («nueva» o «atendida»); nuevas primero y más recientes arriba; filtro por estado (todas, nuevas, atendidas). | Iniciar sesión, ver la lista, filtrar por estado, marcar «atendida» o devolver a «nueva», cerrar sesión; la sesión vence y pide iniciar de nuevo. | `uc-asesora-atiende-solicitud-lista`; P-07 a P-10. |

No se eligen componentes, rutas técnicas ni estructura de archivos: eso pertenece a la fase técnica.

## 7. Casos de uso de la versión inicial

El catálogo vigente tiene tres casos. `uc-landing-oferta-academica` conserva su aprobación y `uc-solicitud-informacion-interesado` fue aprobado de nuevo por la estudiante el 2026-12-04; `uc-asesora-atiende-solicitud-lista` fue aprobado por la estudiante el 2026-12-04.

| Identificador | Nombre | Estado | Archivo |
|---|---|---|---|
| `uc-landing-oferta-academica` | Visitante consulta la oferta académica y solicita información | `approved` | `docs/use-cases/uc-landing-oferta-academica.md` |
| `uc-solicitud-informacion-interesado` | Interesado envía una solicitud de información y recibe confirmación | `approved` (reeditado y aprobado de nuevo el 2026-12-04; revisión 2026-12-04T21:26:05.640Z) | `docs/use-cases/uc-solicitud-informacion-interesado.md` |
| `uc-asesora-atiende-solicitud-lista` | Asesora de ventas consulta la lista de solicitudes y marca las atendidas | `approved` (creado y aprobado el 2026-12-04; revisión 2026-12-04T21:34:05.018Z) | `docs/use-cases/2026-12-04-uc-asesora-atiende-solicitud-lista.md` |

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
| Restricciones | Lista fija de tres programas; el contenido académico proviene del sitio oficial; la landing no promete resultados ni condiciones de admisión; no tiene autenticación ni administración; el CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página; la navegación entre la landing y el formulario es explícita y siempre está disponible; el envío del formulario no pertenece a este caso. Desde 2026-12-04 existe además la pantalla de acceso de ventas; la landing no enlaza a ella (se abre por una dirección propia). |
| Resultado | El visitante puede recorrer la oferta completa en una sola página; cualquiera de los cinco puntos de entrada lo lleva al formulario; si vino de una tarjeta, el programa llega preseleccionado. |
| Criterios observables | 1. Hero con nombre y logotipo, título, descripción, recurso visual y CTA "Solicita información". 2. Exactamente tres tarjetas, una por programa. 3. Cada tarjeta con descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información". 4. Sección de beneficios institucionales. 5. CTA final con su texto y el botón "Quiero más información". 6. El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario. 7. Al entrar desde una tarjeta, el selector llega preseleccionado. 8. Al entrar directo, el selector llega vacío. 9. La navegación entre ambas páginas es explícita y está disponible en las dos. 10. No hay autenticación ni opciones de administración de programas. |

### 7.2 `uc-solicitud-informacion-interesado`

| Campo | Contenido |
|---|---|
| Identificador | `uc-solicitud-informacion-interesado` |
| Actor | Interesado: persona que quiere información sobre uno de los programas. |
| Objetivo | Enviar su solicitud de información y recibir una confirmación inmediata en pantalla. |
| Inicio | El interesado decide pedir información sobre uno de los tres programas. |
| Condiciones previas | Llega a la página del formulario desde el CTA de la landing o desde el botón de una tarjeta; los programas son una lista fija de tres; dispone de correo electrónico y número de teléfono; el producto guarda cada solicitud enviada para que ventas la consulte (D1). |
| Pasos | 1. Abre la página del formulario; si llegó desde el botón de una tarjeta de programa, el programa llega preseleccionado. 2. Ve los cinco campos (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje), la casilla de consentimiento LOPDP no premarcada y un enlace a la Política de Privacidad (destino pendiente). 3. Completa los campos y envía. 4. El producto valida los campos obligatorios, el formato del correo, el formato del teléfono y que el consentimiento esté marcado, y comprueba que el mensaje, si existe, no supere 500 palabras; el límite se comprueba solo al enviar. Si la validación falla, se muestran todos los errores a la vez y el foco salta al primer campo con error (en el orden del formulario; si el único error es el consentimiento, a la casilla). 5. Si la validación pasa, guarda la solicitud con estado «nueva» y muestra un estado de carga; el formulario sigue visible y se bloquean el botón de envío, los cinco campos y la casilla. 6. Solo cuando el servidor confirma el guardado, muestra el toast «¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo», visible 2 segundos y luego desaparece. 7. Limpia los cinco campos y la casilla. 8. Si Resend está configurado, tras guardar el servidor envía dos correos (PLUS opcional): uno de confirmación al interesado y otro, aparte, de aviso al equipo de ventas con nombre completo, correo electrónico, teléfono, programa de interés y mensaje. Si no hay clave, el flujo continúa igual. Su fallo es silencioso y la solicitud sigue guardada y visible para ventas. Los correos no retrasan el toast ni la limpieza. |
| Alternativas | Campo obligatorio vacío: mensaje específico junto al campo («Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» o «Selecciona un programa») y no se envía. Correo con formato inválido: «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com». Teléfono con caracteres no permitidos o con una longitud distinta de 9 o 10 dígitos: «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones»; el producto no lo limpia ni normaliza. Consentimiento sin marcar: «Debes aceptar la Política de Privacidad para continuar». Mensaje con más de 500 palabras: «El mensaje no puede superar las 500 palabras»; se conserva lo escrito y no se envía; con 500 es válido y vacío es válido. Varios errores a la vez: se muestran todos y el foco va al primer campo con error. El interesado empieza a corregir un campo con error: el mensaje de ese campo desaparece. Doble clic: durante el guardado el botón, los cinco campos y la casilla permanecen bloqueados y se produce un solo envío. Falla el guardado (D4), el servidor no confirma en 10 segundos o rechaza la solicitud por las reglas de validación: junto al botón aparece «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», el formulario conserva lo escrito, sin toast y sin correos. Reenvío tras un fallo de red: los duplicados se aceptan como filas separadas. Resend sin clave: se omiten ambos correos y el toast y la limpieza ocurren igual. Falla la confirmación o el aviso al equipo de ventas: el interesado no ve error y el flujo no se bloquea; la solicitud ya está guardada y ventas la ve en su lista. |
| Restricciones | Cuatro campos obligatorios y el mensaje opcional, con hasta 500 palabras; consentimiento obligatorio y nunca premarcado; una solicitud corresponde a un solo programa; el producto guarda la solicitud con estado inicial «nueva»; la confirmación es un toast en la misma página, no una pantalla aparte, y solo con la confirmación del servidor; existe un estado de error de guardado; los dos correos son independientes, se envían tras guardar y no esperan al toast; el mensaje de error de un campo desaparece al empezar a corregirlo; el producto no limpia ni normaliza el teléfono; el formulario enlaza la Política de Privacidad sin crear una página adicional; las métricas, la asignación y las notas quedan fuera. |
| Resultado | La solicitud queda guardada con estado «nueva» y visible para ventas; el interesado ve el toast de confirmación en la misma página y los cinco campos y la casilla quedan limpios. Si el guardado falla, ve un error y el formulario conserva lo escrito. Si Resend está configurado y los envíos se completan, el interesado recibe el correo de confirmación y el equipo de ventas recibe el correo de aviso. |
| Criterios observables | 1. Exactamente cinco campos más la casilla de consentimiento LOPDP no premarcada. 2. Con los obligatorios completos, formatos válidos y consentimiento marcado, se muestra el estado de carga, el formulario sigue visible y quedan bloqueados el botón, los cinco campos y la casilla. 3. Con la confirmación del guardado aparece el toast con su texto; sin ella no aparece. 4. Los cinco campos quedan vacíos y la casilla desmarcada. 5. Un obligatorio vacío, o un correo o teléfono inválido, produce el mensaje junto al campo y no llega al estado de guardado. 6. Consentimiento sin marcar: error y no llega al estado de guardado. 7. Un doble clic no produce más de un envío; permanecen bloqueados el botón, los cinco campos y la casilla. 8. Si llega desde la tarjeta de un programa, el selector aparece preseleccionado. 9. PLUS opcional: con Resend sin clave, o con fallo del correo de confirmación o del aviso, el toast y la limpieza ocurren igual y el interesado no ve error. 10. Con Resend configurado y una solicitud guardada, el equipo de ventas recibe un correo de aviso aparte con nombre completo, correo, teléfono, programa de interés y mensaje. 11. Si el aviso al equipo de ventas falla, el interesado ve el toast y el formulario limpio, no aparece ningún error y la solicitud sigue guardada y visible en la lista de ventas. 12. Si falla el correo de confirmación, el interesado ve el toast y el formulario limpio y no aparece ningún error. 13. Si falla uno de los dos correos, el otro se envía igual. 14. Aunque los correos tarden o fallen, el toast y la limpieza aparecen con la confirmación del guardado, sin esperarlos. 15. Con exactamente 500 palabras y el resto válido, la validación pasa. 16. Con más de 500 palabras, se muestra el error junto al campo, no se llega al estado de guardado y se conserva lo escrito. 17. El toast permanece visible 2 segundos y luego desaparece. 18. El formulario muestra un enlace a la Política de Privacidad. 19. El mensaje de error de un campo desaparece en cuanto el interesado empieza a corregirlo. 20. Si la validación falla, se muestran todos los errores a la vez y el foco salta al primer campo con error, en el orden del formulario; si el único error es el consentimiento, a la casilla. 21. Un campo obligatorio vacío muestra su mensaje específico: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» o «Selecciona un programa». 22. Un teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza y no se limpia ni normaliza. 23. Un correo con formato inválido muestra «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» y un teléfono con formato inválido muestra «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones»; un campo vacío muestra el mensaje del criterio 21. 24. Con el consentimiento sin marcar se muestra junto a la casilla «Debes aceptar la Política de Privacidad para continuar». 25. Con un mensaje de más de 500 palabras se muestra «El mensaje no puede superar las 500 palabras»; no hay contador de palabras visible y el límite se comprueba solo al enviar. 26. Si el guardado falla, se muestra un error visible, el formulario conserva lo escrito, no aparece el toast y no se envía ningún correo. 27. Tras un envío exitoso, la solicitud existe con estado «nueva» y es visible para ventas, también tras recargar. 28. El error de guardado dice «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», junto al botón, y el formulario conserva lo escrito. 29. Si el guardado no se confirma en 10 segundos, se muestra el error y no el toast. 30. Si el servidor rechaza la solicitud por las reglas de validación, se ve el mismo error. 31. Queda guardada la constancia del consentimiento con su fecha. 32. Dos envíos iguales quedan como dos filas separadas. 33. Si el guardado falla no se envía ningún correo; si un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue visible. |

*Numeración.* Los 33 criterios de esta ficha siguen la numeración del caso de uso. Los criterios CA del apartado 18 siguen la numeración de la especificación funcional y son otra serie.

### 7.3 `uc-asesora-atiende-solicitud-lista`

Caso nuevo, aprobado el 2026-12-04 (revisión 2026-12-04T21:34:05.018Z). Reemplaza de forma reducida al caso retirado `uc-atencion-solicitud-nueva-asesora`, que se conserva `superseded` y no se reabre.

| Campo | Contenido |
|---|---|
| Identificador | `uc-asesora-atiende-solicitud-lista` |
| Actor | Asesora de ventas con una cuenta de rol «ventas» (D2). |
| Objetivo | Ver las solicitudes guardadas por el formulario y marcar cuáles ya atendió. |
| Inicio | La asesora abre la dirección propia del acceso de ventas; no hay enlace desde la landing. |
| Condiciones previas | Tiene una cuenta creada por la estudiante (sin autoservicio ni gestión de usuarios); existen solicitudes guardadas, en la v1 solo datos de prueba (D6). |
| Pasos | 1. Abre el acceso de ventas. 2. Inicia sesión. 3. Ve la lista (fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba) y puede filtrar por estado. 4. Atiende a la persona por sus propios medios y marca la solicitud como «atendida»; si se equivoca, la devuelve a «nueva». 5. El estado se conserva tras recargar. 6. Cierra sesión o la sesión vence a las 8 horas y se pide iniciar de nuevo, volviendo a la página en la que estaba. La lista se carga al abrir y se actualiza con el botón «Actualizar». |
| Alternativas | Credenciales inválidas: sin acceso y con el mensaje único «Correo o contraseña incorrectos»; sin bloqueo por intentos en la v1. Sin sesión: no se muestra ningún dato. Sesión vencida: se pide iniciar sesión. Lista vacía: se informa. Falla la carga de la lista: error visible. Falla el marcado: la solicitud conserva su estado anterior y se avisa. Contraseña olvidada: la estudiante la restablece a mano. Dos asesoras marcan la misma solicitud: cualquier cuenta de ventas puede marcar, no hay historial y gana el último cambio, sin aviso de conflicto ni bloqueo. |
| Restricciones | Solo rol «ventas»; sin asignación, notas ni historial de quién o cuándo marcó (D3, ronda 2); retención solo el tiempo necesario para atender y luego eliminar o anonimizar, con plazo pendiente de validación legal (D6); sin supervisor, métricas, recordatorios ni WhatsApp. |
| Resultado | La asesora ve la lista solo con sesión de rol «ventas» y el estado marcado persiste. |
| Criterios observables | 1. Sin sesión de rol «ventas» no se muestra ninguna solicitud. 2. Con credenciales válidas se muestra la lista. 3. Una solicitud recién guardada aparece como «nueva». 4. La asesora puede marcarla «atendida» y el estado se mantiene tras recargar. 5. Si falla el marcado, conserva el estado anterior y hay error. 6. Si falla la carga, hay error visible. 7. No hay asignación, notas ni métricas. 8. Puede devolver «atendida» a «nueva» sin historial de quién ni cuándo. 9. Cada fila muestra fecha, nombre, correo, teléfono, programa, mensaje completo y estado. 10. Nuevas primero y más recientes arriba dentro de cada estado. 11. Filtro por estado (todas, nuevas, atendidas) y sin filtro por programa. 12. La sesión vence a las 8 horas y pide iniciar de nuevo. 13. Sin enlace desde la landing ni pantalla de gestión de cuentas. 14. Mensaje único «Correo o contraseña incorrectos» ante cualquier fallo de inicio de sesión. 15. La lista se actualiza solo con el botón «Actualizar». 16. En un marcado simultáneo gana el último cambio. |

**Nota sobre los casos retirados.** El caso `uc-atencion-solicitud-nueva-asesora` sigue en estado `superseded`: no se reabre ni se reescribe y queda como historial; lo reemplaza de forma reducida `uc-asesora-atiende-solicitud-lista` (D3). El caso `uc-metricas-captacion-vivo` sigue `superseded` y fuera de la v1. No se eliminan ni se reescriben, para no ocultar la evolución de la definición.

## 8. Decisiones y preguntas pendientes

**Decisiones confirmadas**

| Fecha | Decisión |
|---|---|
| 2026-11-12 | El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto. |
| 2026-11-12 | El producto son dos páginas: landing y página de formulario. *Superada por 2026-12-04: son tres pantallas.* |
| 2026-11-12 | El formulario tiene cinco campos más el consentimiento LOPDP; el envío es simulado, sin backend ni base de datos. *Parcialmente superada por 2026-12-04 (D1): los cinco campos siguen; el envío se guarda.* |
| 2026-11-12 | Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera de la v1 y pasan a mejoras futuras. *Superada en parte por 2026-12-04 (D3): B vuelve de forma reducida; C sigue fuera.* |
| 2026-11-12 | Resend es la vía del correo de confirmación, como PLUS opcional: sin clave o con fallo, el flujo continúa igual. |
| 2026-11-12 | Campos: nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje. Obligatorios los cuatro primeros; el mensaje es opcional. |
| 2026-11-12 | El consentimiento LOPDP es obligatorio y la casilla nunca está premarcada. |
| 2026-11-12 | Estados: con datos, en validación, enviando y luego error de validación o envío exitoso; simulación de aproximadamente 1,5 s; aviso y limpieza tras el éxito; no existe estado de error de envío. En "enviando" se bloqueaba el botón; el 2026-12-03 se amplió a los cinco campos y la casilla. *Superada por 2026-12-04 (D4): existe el estado de error de guardado y no hay simulación.* |
| 2026-11-12 | Lista fija de tres programas con las etiquetas del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence"; sin pantalla de administración. |
| 2026-11-12 | El sitio oficial de contenido es `https://bootcamps.espol.edu.ec/`; los nombres oficiales reales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools". |
| 2026-11-12 | El teléfono acepta solo dígitos y exactamente 9 o 10 dígitos; cualquier otro carácter o longitud produce error junto al campo. |
| 2026-11-12 | Aprobados `uc-solicitud-informacion-interesado` y `uc-landing-oferta-academica`, y aprobadas `spec-formulario-solicitud-informacion` y `spec-landing-oferta-academica`. |
| 2026-12-02 | Además del correo de confirmación al interesado, el producto envía un correo de aviso aparte al equipo de ventas con nombre completo, correo, teléfono, programa de interés y mensaje. Reemplaza la exclusión anterior de cualquier aviso interno. Es un PLUS opcional con fallo silencioso. WhatsApp sigue fuera. *Vigente; ver D5 (2026-12-04): se envía tras guardar.* |
| 2026-12-02 | La dirección del equipo de ventas es, para efectos de test, `alejandrabocca@gmail.com`: valor de prueba, no definitivo de producción. |
| 2026-12-02 | Si falla el envío de cualquiera de los dos correos, el producto lo reintenta una sola vez, de inmediato; si el reintento también falla, registra el fallo en la consola del navegador (no se persiste nada). Los dos correos son independientes. Si el aviso falla, el equipo de ventas no recibe esa solicitud. *Superada en parte por 2026-12-04 (D5 y ronda 2): el envío es del servidor, el aviso no se pierde porque la solicitud queda guardada, el reintento de una vez sigue vigente y el rastro del fallo queda en el registro del servidor, no en la consola del navegador; sigue vigente que los dos correos son independientes.* |
| 2026-12-02 | El toast y la limpieza no esperan a los correos ni a sus reintentos. El toast permanece visible 2 segundos y luego desaparece. *Vigente en lo que respecta a los correos y a los 2 segundos; D4 (2026-12-04): el toast depende de la confirmación del guardado.* |
| 2026-12-02 | El registro de solicitudes en una base de datos no entra en la v1 y pasa a mejoras futuras. *Superada por 2026-12-04 (D1): la v1 guarda las solicitudes.* |
| 2026-12-02 | El texto de consentimiento LOPDP no cambia por el aviso al equipo de ventas; no tendrá revisión legal («no es necesario») *(superada por 2026-12-04, ronda 2: la revisión legal es requisito antes de datos reales)*; y el correo de contacto para ejercer los derechos LOPDP es, para efectos de pruebas, `alejandrabocca@gmail.com` (valor de prueba). |
| 2026-12-02 | La Política de Privacidad se enlaza desde el formulario; su destino queda pendiente. No se crea una página adicional para ella. *La frase «el producto sigue siendo dos páginas» queda superada por 2026-12-04.* |
| 2026-12-02 | El mensaje tiene un límite de 500 palabras: con 500 es válido, con 501 es inválido y vacío sigue siendo válido; si lo supera se muestra un error junto al campo, no se envía y se conserva lo escrito. |
| 2026-12-03 | Estado "enviando": el formulario sigue visible y se bloquean el botón de envío, los cinco campos y la casilla de consentimiento durante la simulación de aproximadamente 1,5 s.. *Se lee como «durante el guardado» desde 2026-12-04.* |
| 2026-12-03 | El mensaje de error de un campo desaparece en cuanto la persona empieza a corregirlo. Si la validación falla, todos los errores se muestran a la vez y el foco salta al primer campo con error, en el orden del formulario (a la casilla si es el único error). |
| 2026-12-03 | Mensajes de campo vacío específicos por campo: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» y «Selecciona un programa». |
| 2026-12-03 | Un teléfono con espacios, guiones, `+` u otro carácter que no sea dígito se rechaza; el producto no lo limpia ni normaliza. |
| 2026-12-03 | Textos aprobados: correo inválido «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com»; teléfono inválido «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones»; consentimiento sin marcar «Debes aceptar la Política de Privacidad para continuar»; mensaje de más de 500 palabras «El mensaje no puede superar las 500 palabras». No hay contador de palabras visible; el límite se comprueba solo al enviar. |
| 2026-12-03 | Aprobados de nuevo `uc-solicitud-informacion-interesado` (revisión 2026-12-03T14:02:36.972Z) y `spec-formulario-solicitud-informacion` (revisión 2026-12-03T14:36:53.723Z). *Aprobaciones reemplazadas por la reedición del 2026-12-04: ambos documentos pasaron a `needs-decision` y fueron aprobados de nuevo el 2026-12-04 (ver la fila siguiente).* |
| 2026-12-04 | Aprobados de nuevo por la estudiante, que escribió «Apruebo el caso y la especificación del formulario»: `uc-solicitud-informacion-interesado` (revisión 2026-12-04T21:26:05.640Z) y después `spec-formulario-solicitud-informacion` (revisión 2026-12-04T21:26:07.269Z). Las advertencias le fueron comunicadas antes de aprobar y aprobó sin pedir cambios; el detalle consta en `docs/proceso.md`. |
| 2026-12-04 | Aprobados por la estudiante, que escribió «Apruebo el caso y la especificación de ventas»: `uc-asesora-atiende-solicitud-lista` (revisión 2026-12-04T21:34:05.018Z) y después `spec-ventas-lista-solicitudes` (revisión 2026-12-04T21:34:06.863Z). Las advertencias le fueron comunicadas antes de aprobar y aprobó sin pedir cambios; la numeración propuesta (P-07 a P-10, RN-V01 a RN-V12, CA-V01 a CA-V21) quedó aprobada con el documento y no consta que la confirmara por separado; el detalle consta en `docs/proceso.md`. |
| 2026-12-04 | **D1:** la v1 guarda las solicitudes y el equipo de ventas las lista. |
| 2026-12-04 | **D2:** el acceso de ventas es con login y cuentas de rol «ventas». |
| 2026-12-04 | **D3:** la asesora ve la lista y marca cada solicitud como «nueva» o «atendida», sin asignación ni notas. |
| 2026-12-04 | **D4:** si falla el guardado, error visible; el formulario conserva lo escrito; el toast solo aparece con la confirmación del servidor. |
| 2026-12-04 | **D5:** los dos correos siguen como PLUS opcional con fallo silencioso, enviados por el servidor tras guardar; el aviso ya no se pierde porque la solicitud queda guardada. |
| 2026-12-04 | **D6:** solo datos de prueba; el plazo de retención está pendiente de validación legal y es obligatorio antes de datos reales; se conserva solo el tiempo necesario para atender y luego se elimina o anonimiza, con revisión periódica; se atienden los pedidos de eliminación de titulares. |
| 2026-12-04 | Son tres pantallas: landing, formulario y acceso/lista de ventas. |
| 2026-12-04 (ronda 2) | **R1:** acceso de ventas por una dirección propia, sin enlace en la landing; RN-C03, CA-42 y la landing no cambian. |
| 2026-12-04 (ronda 2) | **R2:** las cuentas de ventas las crea la estudiante, sin autoservicio ni gestión de usuarios (mejora futura). |
| 2026-12-04 (ronda 2) | **R3:** sin recuperación automática de contraseña (la estudiante la restablece a mano); la sesión vence y pide iniciar sesión de nuevo; ~~tiempo de vencimiento por definir~~ (superado: lo fija R12). |
| 2026-12-04 (ronda 2) | **R4:** estado reversible: cualquier cuenta de ventas marca «atendida» y puede volver a «nueva»; sin historial de quién ni cuándo. |
| 2026-12-04 (ronda 2) | **R5:** lista con fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado (todas, nuevas, atendidas); sin filtro por programa. |
| 2026-12-04 (ronda 2) | **R6:** error de guardado «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», junto al botón, sin borrar lo escrito; espera máxima de 10 segundos. |
| 2026-12-04 (ronda 2) | **R7:** si falla el guardado no se envía ningún correo (deja de ser supuesto); si el guardado funciona y un correo falla tras su reintento, el fallo queda en el registro del servidor y la solicitud sigue guardada y visible. |
| 2026-12-04 (ronda 2) | **R8:** duplicados aceptados en la v1, en filas separadas; limitación declarada; la detección es mejora futura. |
| 2026-12-04 (ronda 2) | **R9:** el servidor valida con las mismas reglas RN-01 a RN-07 y RN-15; si rechaza, el interesado ve el mismo error de guardado. |
| 2026-12-04 (ronda 2) | **R10:** se guarda la constancia del consentimiento con fecha; el texto de consentimiento se amplía para avisar del almacenamiento (propuesta por confirmar, no texto aprobado); su revisión legal es requisito antes de datos reales. |
| 2026-12-04 (ronda 2) | **R11:** eliminación a pedido del titular: procedimiento manual fuera del producto (el titular escribe al correo LOPDP y la estudiante elimina o anonimiza); la función en el producto es mejora futura. Confirma la propuesta de D6. |
| 2026-12-04 (ronda 3) | **R12:** la sesión de ventas vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales); al vencer, la asesora vuelve al inicio de sesión sin perder la página. |
| 2026-12-04 (ronda 3) | **R13:** inicio de sesión fallido: mensaje único «Correo o contraseña incorrectos» para cualquier fallo, sin revelar si el correo existe; sin bloqueo por intentos en la v1; el bloqueo por intentos es requisito antes de usar datos reales. |
| 2026-12-04 (ronda 3) | **R14:** la lista se carga al abrir la pantalla y se actualiza de forma manual con el botón «Actualizar»; no se actualiza sola ni en vivo. |
| 2026-12-04 (ronda 3) | **R15:** marcado simultáneo: gana el último cambio, sin aviso de conflicto ni bloqueo; tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar. |

**Supuestos por validar**

| Supuesto | Documento afectado |
|---|---|
| Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio dentro del contenido de cada tarjeta. | Ambas especificaciones |
| Los correos de Resend (confirmación al interesado y aviso al equipo de ventas): la confirmación usa el mismo texto del toast; el asunto y el cuerpo de ambos no están definidos. | `spec-formulario-solicitud-informacion` |
| Una palabra es una secuencia de caracteres separada por espacios; la forma de contarlas no está confirmada. | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Los números CA-44 a CA-54, P-07 a P-10, RN-19 a RN-22, RN-V01 a RN-V12 y CA-V01 a CA-V21 fueron propuestos por el builder para no renumerar los criterios de la landing; quedaron aprobados con el documento que los contiene y no consta que la estudiante los confirmara por separado. | `spec-formulario-solicitud-informacion`, `spec-ventas-lista-solicitudes` |
| La ampliación del texto de consentimiento (avisar que los datos se guardan para gestionar la solicitud) es una propuesta de redacción **por confirmar por la estudiante**; el texto aprobado vigente no se modifica hasta entonces. | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| El programa preseleccionado puede cambiarse libremente. | Ambas especificaciones |
| El recurso visual del hero puede ser una imagen del sitio oficial o una pieza propia. | `spec-landing-oferta-academica` |
| La landing es una sola página con secciones y no una página por programa. | `spec-landing-oferta-academica` |

**Preguntas abiertas**

| Pregunta | Documento afectado | ¿Bloquea el cierre? |
|---|---|---|
| ¿Cuál es el correo de contacto definitivo para ejercer los derechos LOPDP? Hoy se usa el valor de prueba `alejandrabocca@gmail.com`. | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` | No. El texto lo referencia sin fijarlo; hoy se usa un valor de prueba. |
| ¿Cuál es la dirección definitiva del equipo de ventas que recibe el aviso? Hoy se usa el valor de prueba `alejandrabocca@gmail.com`. | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` | No. El aviso es un PLUS opcional; hoy se usa un valor de prueba. |
| ¿Cuáles son el asunto y el cuerpo de los dos correos (confirmación al interesado y aviso al equipo de ventas)? | `spec-formulario-solicitud-informacion` | No. Los correos son un PLUS opcional; se confirmaron solo los datos que lleva el aviso. |
| ¿Se publican en la landing el precio, la duración y las fechas de cohorte? `[COMPLETAR: decisión sobre publicar precio, duración y fechas]` | `spec-landing-oferta-academica` | No. Hoy se excluye publicar datos no confirmados; la landing funciona sin ellos. |
| ¿A qué dirección o página apunta el enlace a la Política de Privacidad, que el formulario ya muestra? | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` | No. El enlace está decidido y no se crea una tercera página; solo falta su destino. |
| ¿Se confirma con el docente que el backend entra en la consigna? | Todo el documento | Sí, de forma condicional: si el docente no lo confirma, D1 a D6 y R1 a R15 deben revisarse. |
| **Texto de consentimiento ampliado:** ¿cuál es la redacción final y su revisión legal? (decisión R10) | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` | Bloquea la publicación con datos reales; no la v1 con datos de prueba. |
| **Retención:** ¿cuál es el plazo de conservación, se elimina o se anonimiza, y qué pasa con las solicitudes «nuevas» nunca atendidas? (validación legal) | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` | No bloquea el cierre documental ni la v1 con datos de prueba; **es obligatorio y bloquea la publicación con datos reales** (D6). |
| **Plazo de respuesta al titular:** ¿en cuánto tiempo se responde a quien pide eliminar sus datos? | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` | Pregunta abierta, sin respuesta; no se inventa un plazo. |
| **Correos ya enviados:** ¿qué efecto tiene la eliminación sobre los correos ya enviados, que no se pueden retirar? | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` | Pregunta abierta, sin respuesta; no se inventa un efecto. |

Quedaron resueltas y salieron de esta lista: la literalidad de los mensajes (confirmada el 2026-12-03), la duración del aviso (2 segundos), el límite del mensaje (500 palabras) y si la Política de Privacidad se enlaza (se enlaza; solo falta el destino). Con la ronda 2 (2026-12-04) se resolvieron además: el acceso desde la landing (R1), las cuentas y la sesión (R2, R3), la reversibilidad (R4), la lista (R5), el error de guardado (R6), los correos si falla el guardado y el rastro del fallo (R7), los duplicados (R8), la validación en el servidor (R9), la prueba de consentimiento (R10) y la eliminación por titular (R11). Con la ronda 3 (2026-12-04) se resolvieron los cuatro detalles de ventas que la ronda 2 dejó por definir: el vencimiento de la sesión (R12), el mensaje de inicio de sesión fallido y el bloqueo por intentos (R13), la actualización de la lista (R14) y el marcado simultáneo (R15). La decisión de 2026-12-02 de que el texto de consentimiento no tendría revisión legal queda superada por R10.

Ninguna de las preguntas abiertas bloquea el cierre documental por sí sola, pero no todas son equivalentes: el plazo de retención, la revisión legal del texto de consentimiento ampliado y el bloqueo por intentos fallidos de inicio de sesión son obligatorios antes de publicar con datos reales (D6, R10, R13), y debe revisarse el valor de prueba de 8 horas de la sesión (R12), y la confirmación del docente condiciona el alcance completo. Mientras tanto, la v1 solo usa datos de prueba. Las direcciones de prueba del equipo de ventas y del contacto LOPDP, y el destino de la Política de Privacidad, deben definirse antes de publicar el sitio. El asunto y el cuerpo de los correos siguen sin definir; los correos son un PLUS opcional. Ninguna decisión de la ronda 2 ni de la ronda 3 aprobó por sí sola casos ni especificaciones: las aprobaciones del 2026-12-04 las dio la estudiante después, con su propia frase, para el formulario y para ventas (apartado 10 y `docs/proceso.md`).

## 9. Decisiones propias y uso de IA

Esta sección se escribe solo con las decisiones registradas en `docs/proceso.md`. No se añade nada que no conste allí, ni desacuerdos ni conversaciones que no estén registrados.

**(a) Agente, herramientas y comprobación de AHK 3.0.0**

Hasta el 2026-11-13 trabajé con el agente opencode sobre el harness AHK 3.0.0 instalado en la carpeta del proyecto, con las herramientas de línea de comandos `ahk`, `node` y `pnpm`, y con las herramientas documentales del servidor MCP del harness (`specs.list`, `specs.validate`, `specs.transition`). Con esa versión, `ahk --version` devolvió `3.0.0` y el harness quedó en `execution_mode: blocked` por un fallo de health de la propia versión, no por el proyecto: lo documenté y no declaré un pase que no ocurrió. El 2026-12-02 informé que el docente autorizó trabajar con AHK 3.7.0; la sesión actual usa Claude Code, con la configuración local en `provider: claude-code` y las skills en `.claude/skills/`, y `ahk doctor` por MCP confirmó la versión 3.7.0 con agentes y skills presentes. Con 3.7.0, el health de la tarea 2 pasó el 2026-12-02 (build de la plantilla); el estado de health de la tarea 1 estaba registrado como `failed`, en modo `repair`, y hasta entonces no se declaraba ningún pase. Actualización 2026-12-03: la tarea 1 cerró con una comprobación de salud final aprobada (corrida ae38d561-71e4-4d8f-9e2c-51ff93af2cfd, 2026-12-03T15:12:19Z; el build de health.bat terminó correctamente).

**(b) La regla que precisé: Resend no puede romper el recorrido**

Elegí explicar las tres reglas de Resend: RN-11, RN-12 y RN-13. En los dos casos problemáticos —sin clave configurada y con fallo del envío— decidí **silencio total para el usuario**: ve el mismo aviso y el formulario limpio, y el fallo se registra internamente. El límite que fijé es doble: **nunca hay un error de envío ni un bloqueo por culpa del correo, y el fallo nunca se pierde en silencio**. La razón es **no depender de un servicio externo**: una cuota agotada, una clave vencida o un correo mal configurado no pueden tumbar el recorrido de una persona que solo quiere pedir información.

El 2026-12-02 reabrí el caso del formulario y decidí que, además de la confirmación, se envíe un correo de aviso aparte al equipo de ventas, como PLUS opcional con fallo silencioso, y que el envío falle con **un solo reintento inmediato** (D4 de esa fecha). La bitácora registra ese reintento para el aviso y, con la corrección anotada el 2026-12-03, también para la confirmación al interesado, con el fallo registrado en la consola del navegador si el reintento falla; esas decisiones constan además en el caso y la especificación aprobados. Descarté el reintento pasadas unas horas porque exigiría persistir datos. *Actualización 2026-12-04 (D5): el envío pasa al servidor tras guardar, el fallo sigue siendo silencioso y el reintento y el rastro del fallo quedan por definir; la mención de la consola del navegador queda superada.*

**(c) La alternativa que evalué y rechacé**

Evalué y descarté mantener los casos B —bandeja de asesoras— y C —métricas en vivo— junto al PDF, porque exigían backend, roles y datos persistidos. *Actualización 2026-12-04: con D1 a D3 el backend y la persistencia entran en la v1; B vuelve de forma reducida (lista y marcar «nueva» o «atendida») y C sigue fuera.*

**(d) El recorrido principal que definí**

El interesado entra por el CTA del hero, recorre las tres tarjetas, baja al CTA final, llega al formulario vacío, elige programa, llena los cinco campos, acepta el consentimiento, envía, ve el aviso y el formulario queda limpio.

**(e) La situación alternativa que definí**

Envía sin aceptar el consentimiento: el producto no envía, **señala la casilla con el mensaje de error** y conserva lo escrito. El interesado corrige sin volver a empezar.

**(f) Qué cambió desde la Fase 1**

Pasamos de tres casos y ocho campos a tres casos y cinco campos: landing, formulario y, desde el 2026-12-04, el caso reducido de la asesora de ventas. El envío pasó de simulado a guardado (D1) y, de correo real y aviso por WhatsApp, a Resend opcional: un correo de confirmación al interesado y un aviso aparte al equipo de ventas, sin WhatsApp. Las métricas, la asignación y las notas quedaron como mejoras futuras.

**(h) Replanteo del 2026-12-04 y segunda ronda**

Según `docs/proceso.md` (2026-12-04), la estudiante confirmó D1 a D6: la v1 guarda las solicitudes y ventas las lista, el acceso es con cuentas de rol «ventas», la asesora marca «nueva» o «atendida», el error de guardado es visible, los correos siguen como PLUS opcional enviado tras guardar y solo se usan datos de prueba con retención pendiente de validación legal. La eliminación manual de titulares quedó confirmada en la segunda ronda del mismo día junto con otras diez decisiones (acceso por dirección propia, cuentas, contraseña y sesión, estado reversible, lista, texto y tiempo del error de guardado, correos si falla el guardado, duplicados, validación en el servidor y constancia del consentimiento; apartado 8, R1 a R15). La confirmación del docente sobre el backend sigue siendo una pregunta abierta. Los apartados (b) y (c) conservan lo que se decidió antes; donde D1 a D6 o R1 a R15 lo superan, está anotado.

**(g) Qué sigue sin validar y qué ayuda recibí de la IA**


Según `docs/proceso.md`, sigue sin validar el contenido publicado de la landing —precio, duración y fechas de cohorte— y la lista definitiva de programas. Los textos exactos de los mensajes de error quedaron aprobados el 2026-12-03 y ya no están pendientes. Los demás puntos abiertos del producto —destino de la Política de Privacidad, asunto y cuerpo de los correos y direcciones definitivas— constan en el apartado 8 y en el caso y la especificación aprobados. La bitácora registra que el destino de la Política de Privacidad sigue pendiente y que las direcciones de contacto y de ventas son valores de prueba, no definitivos; el asunto y el cuerpo de los correos no figuran en la bitácora. La IA me ayudó a ordenar los procesos y las reglas en una sola tabla, a detectar que la especificación del formulario y la de la landing se referenciaban sin contradecirse, a redactar las fichas y la matriz de trazabilidad, a auditar este documento frente al caso y la especificación aprobados (69 hallazgos, registrados el 2026-12-03) y a dejar constancia de los límites de health en lugar de maquillarlos. Las decisiones de producto, en cambio, las tomé yo y están registradas con fecha.

## 10. Fuentes y comprobaciones de esta fase

**Fuentes documentales**

| Fuente | Estado o resultado | Límite |
|---|---|---|
| `uc-solicitud-informacion-interesado` | `approved`; reeditado el 2026-12-04 por D1 a D6 y por la segunda ronda R1 a R11 y aprobado de nuevo ese día (revisión 2026-12-04T21:26:05.640Z). La aprobación anterior (2026-12-03, revisión 2026-12-03T14:02:36.972Z) quedó reemplazada | Caso vigente del formulario; esta versión del documento se alinea con la reedición aprobada |
| `uc-asesora-atiende-solicitud-lista` | `approved`; creado el 2026-12-04, actualizado con la segunda y la tercera ronda y aprobado ese día (revisión 2026-12-04T21:34:05.018Z) | Caso nuevo de la asesora de ventas, aprobado por la estudiante |
| `uc-landing-oferta-academica` | `approved` desde el 2026-11-12 (última modificación registrada 2026-11-13T18:57:09.556Z) | Caso vigente de la landing |
| `uc-atencion-solicitud-nueva-asesora` | `superseded` | Reemplazado de forma reducida por `uc-asesora-atiende-solicitud-lista`; no se reabre |
| `uc-metricas-captacion-vivo` | `superseded` | Sigue fuera de la v1; mejora futura |
| `spec-formulario-solicitud-informacion` | `approved`; reeditada el 2026-12-04 y aprobada de nuevo ese día (revisión 2026-12-04T21:26:07.269Z). La aprobación anterior (2026-12-03, revisión 2026-12-03T14:36:53.723Z) quedó reemplazada | Depende de la especificación de la landing; define solo la creación de la solicitud con estado inicial «nueva» |
| `spec-ventas-lista-solicitudes` | `approved`; creada el 2026-12-04 y aprobada ese día después del caso (revisión 2026-12-04T21:34:06.863Z) | Acceso, lista, estado y retención; depende de la especificación del formulario |
| `spec-landing-oferta-academica` | `approved` desde el 2026-11-12 (última modificación registrada 2026-11-13T18:57:04.176Z); el 2026-12-04 solo se anotó el marco superado (tres pantallas, acceso de ventas) sin cambiar su contenido; el estado no cambió y la estudiante puede decidir si la revisa de nuevo | Es requerida por la del formulario |
| `spec-tech-formulario-solicitud-informacion` | `needs-reconciliation` | Especificación técnica; no se toca en esta fase y no es fuente de este documento; sigue describiendo un envío simulado y deberá reconciliarse con el backend y la persistencia (Fase 3) |
| `spec-tech-landing-oferta-academica` | `approved` (última modificación registrada 2026-11-13T21:20:02.405Z) | Especificación técnica; no es fuente de este documento |
| `docs/proceso.md` | Bitácora de decisiones y comprobaciones del 2026-11-05, 2026-11-06, 2026-11-12, 2026-11-13, 2026-12-02, 2026-12-03 y 2026-12-04 | Registro de trabajo, no fuente externa |
| `docs/entregas/fase-01.md` | Reconstrucción del 2026-11-12 del estado al 2026-11-06; identificación y apartados 9 y 10 completados el 2026-12-02 y PDF exportado ese día | El archivo original de la Fase 1 no existió; no sustituye a este documento |

**Comprobaciones**

Las comprobaciones describen el entorno de trabajo y el estado de la documentación; no describen el producto.

| Comprobación | Resultado | Límite |
|---|---|---|
| `ahk doctor` por MCP (2026-12-03) | Biblioteca `3.7.0`, al día respecto de la última (`3.7.0`); agentes lead, explorer, consultant, builder y reviewer presentes; skills presentes y al día | Entorno: no prueba las decisiones del producto |
| Versión de AHK a lo largo del trabajo | `3.0.0` el 2026-11-12 (`ahk --version`); el 2026-12-02 la estudiante informó que el docente autorizó `3.7.0`, y `ahk --version` devolvió `3.7.0` ese día según la bitácora | Entorno: confirma la versión del CLI |
| `node --version` | `v22.22.0` del toolchain aislado (registro del 2026-11-05); `v24.16.0` en el shell global del equipo el 2026-12-02 | Entorno: el toolchain aislado no se volvió a comprobar el 2026-12-02 |
| `pnpm --version` | `11.17.0` (2026-11-12 y 2026-12-02) | Entorno: coincide con la versión exigida |
| `specs.list` por MCP (2026-12-04, tarea #3) | Devuelve diez documentos, sin diagnósticos: el caso del formulario y su especificación en `needs-decision`, el caso y la especificación nuevos de ventas en `draft`, el caso y la especificación de la landing `approved`, dos casos `superseded`, la especificación técnica del formulario en `needs-reconciliation` y la de la landing `approved` | Lista y estados; no valida el contenido |
| `specs.list` y `specs.validate` por MCP (2026-12-04, tarea #9, tras las aprobaciones) | El caso y la especificación del formulario figuran `approved` (revisiones 2026-12-04T21:26:05.640Z y 2026-12-04T21:26:07.269Z); ventas siguen en `draft`; la landing, `approved`; `specs.validate` válido | Lista y estados; no valida el contenido |
| `specs.list` y `specs.validate` por MCP (2026-12-04, tarea #11, tras las aprobaciones de ventas) | El caso y la especificación de ventas figuran `approved` (revisiones 2026-12-04T21:34:05.018Z y 2026-12-04T21:34:06.863Z); el caso y la especificación del formulario, `approved`; la landing, `approved`; la especificación técnica del formulario, `needs-reconciliation`; `specs.validate` válido | Lista y estados; no valida el contenido |
| `specs.validate` (2026-12-04, tarea #3) | `valid: true` tras crear el caso y la especificación de ventas y enlazarlas | Comprueba estructura, enlaces y referencias; no la calidad de las decisiones |
| Estado de la tarea 1 en el harness (`tasks.get`, 2026-12-03) | `health_status: failed`, `execution_mode: repair`; último health registrado el 2026-11-13T19:11:42Z | Era el estado registrado en el momento de esa lectura, no una comprobación nueva: el health no se había re-ejecutado y hasta entonces no se declaraba ningún pase. Actualización 2026-12-03: la tarea 1 cerró con una comprobación de salud final aprobada (corrida ae38d561-71e4-4d8f-9e2c-51ff93af2cfd, 2026-12-03T15:12:19Z; el build de health.bat terminó correctamente) |
| Fallo registrado en 2026-11-12 | Con `agent-harness-kit@3.0.0`, `dist/cli.js:4408`: `spawn(cmd.exe, ["/d","/s","/c", 'call "<path>"'])`; libuv escapa las comillas internas y `cmd.exe` recibe `call \"...\health.bat\"` | Entorno: con AHK 3.0.0 en Windows el health no puede pasar; no se verificó que esa sea la causa del estado `failed` que tenía la tarea 1 (no se verificó la causa ni una corrección) |
| Log de health de 2026-11-12 | `C:\Users\aleja\AppData\Local\Temp\ahk-health-7Aro0C\health.bat.log`, con el error de comando no reconocido | Evidencia del fallo de entorno, no del producto |
| `health.run(2)` con AHK 3.7.0 | Pasó el 2026-12-02 (`state: passed`; `tsc -b` y `vite build` completan), según la bitácora | Corresponde a la tarea 2 y comprueba el build de la plantilla, no funcionalidades del producto |
| `actions.start(1,'builder')` | Rechazado el 2026-11-12 con el modo en `blocked`; con el modo en `repair` se inició el 2026-12-03 una acción de builder para actualizar este documento | Es consecuencia del modo de la tarea, no una prueba de health |
| Build de la plantilla | Registrado el 2026-11-05 y el 2026-12-02; **no se re-ejecutó en esta actualización** | Comprueba el build de la plantilla, no funcionalidades del producto |

**Declaración de límites.** No se declara un pase de health que no ocurrió: hasta la lectura del 2026-12-03 el estado registrado de la tarea 1 era `failed`, en modo `repair`, historial que se conserva (último health fallido registrado el 2026-11-13T19:11:42Z). Actualización 2026-12-03: la tarea 1 cerró con una comprobación de salud final aprobada (corrida ae38d561-71e4-4d8f-9e2c-51ff93af2cfd, 2026-12-03T15:12:19Z; el build de health.bat terminó correctamente); no se verificó la causa del fallo anterior ni que se haya corregido. Ese pase comprueba el build de la plantilla, no el producto: el producto no está implementado: `src/` sigue siendo la plantilla de Vite. Las comprobaciones anteriores verifican entorno, documentación y estructura, no comportamiento del producto.

**Fuentes externas**

| Fuente | Fecha de consulta | Uso |
|---|---|---|
| `https://bootcamps.espol.edu.ec/` | 2026-11-12 | Contenido académico, cifras institucionales y observación del proceso público de solicitud |
| `https://bootcamps.espol.edu.ec/solicita-informacion.html` | 2026-11-12 | Observación del formulario de terceros embebido y de la redirección posterior al envío |

**Revisión propia.** La lectura crítica de este documento por parte de la estudiante queda pendiente. No se ejecutaron pruebas y no se declara ninguna aprobación que no ocurrió.

## 11. Procesos detallados

Hay diez procesos: cuatro del formulario (P-01 a P-04), dos de la landing (P-05 y P-06) y cuatro de ventas (P-07 a P-10). Cada regla se escribe una sola vez en el apartado 12 y se referencia aquí por identificador.

### P-01 · Enviar una solicitud de información

| Campo | Contenido |
|---|---|
| Identificador | P-01 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Interesado; el producto guarda la solicitud |
| Inicio | El interesado activa el botón de envío |
| Condiciones previas | Está en la página del formulario; se ven los cinco campos y la casilla sin premarcar; si llegó de una tarjeta, el programa viene preseleccionado; la lista es fija de tres |
| Datos de entrada | Nombre completo, correo electrónico, número de teléfono, programa de interés, mensaje opcional y consentimiento LOPDP |
| Pasos | 1. Revisa o cambia el programa preseleccionado (usuario). 2. Completa nombre, correo, teléfono y, si quiere, mensaje (usuario). 3. Elige programa si no venía preseleccionado (usuario). 4. Marca el consentimiento (usuario). 5. Activa enviar (usuario). 6. El producto valida (producto, P-02). 7. Si la validación pasa, entra en "guardando": muestra la señal de carga, mantiene el formulario visible, bloquea el botón de envío, los cinco campos y la casilla de consentimiento y guarda la solicitud con estado «nueva» (producto). 8. Si el servidor confirma el guardado, muestra el toast y limpia el formulario (producto, P-03), sin esperar a los correos. 9. De forma opcional y aparte, tras guardar, el servidor inicia los dos correos de Resend si hay clave: la confirmación al interesado y el aviso al equipo de ventas (producto, P-04). 10. Si el guardado falla, muestra un error visible, conserva lo escrito, no muestra el toast y no envía correos (producto, P-03). |
| Decisiones | Si la validación falla, no se llega a "guardando" y se deriva a P-02. Los correos ocurren tras guardar y no condicionan lo que ve el interesado. El interesado puede abandonar antes de enviar sin que quede registro; si cierra la página durante el guardado, el resultado es incierto y un reenvío puede producir un duplicado, que se acepta como fila separada (RN-21). |
| Reglas aplicables | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-15, RN-16, RN-17, RN-18, RN-19, RN-C01 |
| Éxito | Solicitud guardada con estado «nueva»; toast de confirmación y formulario vacío con la casilla desmarcada |
| Cancelación | Abandona antes de enviar: no se guarda nada y al volver el formulario aparece vacío |
| Fallo | Fallo de validación, que no envía y conserva lo escrito; y fallo de guardado (D4): error visible, formulario con lo escrito, sin toast y sin correos |

### P-02 · Validar el formulario

| Campo | Contenido |
|---|---|
| Identificador | P-02 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Producto; el interesado corrige |
| Inicio | El interesado activa el botón de envío |
| Condiciones previas | El formulario está visible con los cinco campos y la casilla |
| Datos de entrada | Contenido actual de los cinco campos y estado de la casilla |
| Pasos | 1. Comprueba que nombre, correo, teléfono y programa no estén vacíos (producto). 2. Comprueba el correo: una sola "@" y dominio con punto (producto). 3. Comprueba el teléfono: solo dígitos y exactamente 9 o 10; no lo limpia ni normaliza (producto). 4. Comprueba que el programa pertenezca a la lista de tres (producto). 5. Comprueba que el consentimiento esté marcado (producto). 6. Comprueba que el mensaje, si existe, no supere 500 palabras; el límite se comprueba solo al enviar (producto). 7. Si hay errores, muestra el mensaje junto a cada campo afectado, mueve el foco al primer campo con error —en el orden del formulario; a la casilla si ese es el único error— y no envía (producto). 8. El interesado corrige lo indicado; el mensaje de error de cada campo desaparece en cuanto empieza a corregir ese campo; luego vuelve a enviar (usuario). 9. Si todo es correcto, continúa en P-01, paso 7 (producto). |
| Decisiones | Los errores de varios campos se muestran a la vez, cada uno junto a su campo. La validación en el navegador es inmediata; el servidor valida de nuevo con las mismas reglas RN-01 a RN-07 y RN-15 (RN-20) y, si rechaza, el interesado ve el error de guardado. El mensaje, que es opcional, no se valida por contenido: se acepta vacío o con hasta 500 palabras (con 500 es válido, con 501 es inválido). Un campo vacío muestra su mensaje de campo obligatorio específico, no el de formato. |
| Reglas aplicables | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-15, RN-16, RN-17, RN-18, RN-C01 |
| Éxito | El envío continúa hacia P-01 |
| Cancelación | Deja de corregir y abandona: no se envía ni se guarda nada |
| Fallo | Error de validación: mensajes junto a los campos, foco en el primero y lo escrito se conserva |

### P-03 · Confirmar el guardado y limpiar el formulario

| Campo | Contenido |
|---|---|
| Identificador | P-03 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Producto; el interesado observa |
| Inicio | El servidor responde al guardado posterior a una validación correcta |
| Condiciones previas | El formulario pasó la validación y el estado "guardando" está activo |
| Datos de entrada | Ninguno nuevo; se usa el resultado del guardado (confirmado o fallido) |
| Pasos | 1. Si el servidor confirma el guardado, muestra el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo", que permanece visible 2 segundos y luego desaparece (producto). 2. Limpia los cinco campos (producto). 3. Desmarca el consentimiento (producto). 4. Habilita de nuevo el botón, los cinco campos y la casilla (producto). 5. El interesado puede iniciar otra solicitud desde cero (usuario). 6. Rama de error: si el guardado falla, muestra un error visible, conserva lo escrito, habilita de nuevo el botón, los campos y la casilla, no muestra el toast y no envía correos (producto). |
| Decisiones | El toast aparece en la misma página; no se navega a una pantalla de agradecimiento. La limpieza es total: no se conserva ni el programa preseleccionado. El toast y la limpieza ocurren solo con la confirmación del servidor y no esperan a los correos de P-04. El error de guardado dice «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», aparece junto al botón y se muestra si el servidor no confirma en 10 segundos o rechaza la solicitud (RN-19, RN-20). |
| Reglas aplicables | RN-08, RN-09, RN-10, RN-11, RN-19 |
| Éxito | Con guardado confirmado, toast visible y formulario vacío, casilla incluida; con guardado fallido, error visible y formulario con lo escrito |
| Cancelación | No aplica: el proceso es automático una vez iniciado |
| Fallo | Si se cierra la página durante el guardado no se ve el toast y el resultado es incierto; un reenvío puede duplicar la solicitud, lo que se acepta (RN-21) |

### P-04 · Enviar correos de confirmación y de aviso (PLUS opcional)

| Campo | Contenido |
|---|---|
| Identificador | P-04 |
| Caso relacionado | `uc-solicitud-informacion-interesado` |
| Actor | Servidor del producto, con Resend; el interesado recibe la confirmación y el equipo de ventas recibe el aviso |
| Inicio | La solicitud quedó guardada |
| Condiciones previas | El correo del interesado es válido según RN-02 |
| Datos de entrada | Para la confirmación: correo electrónico, nombre completo y programa elegido. Para el aviso: nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje |
| Pasos | 1. Comprueba si hay clave de Resend configurada (producto). 2. Sin clave, omite ambos correos y deja continuar el flujo (producto). 3. Con clave, solicita el envío del correo de confirmación al interesado y, de forma independiente, el envío del aviso al equipo de ventas (producto). 4. Si un envío se completa, el interesado recibe la confirmación además del toast y el equipo de ventas recibe el aviso con los datos de la solicitud (producto). 5. Si el envío de cualquiera de los dos correos falla, el fallo es silencioso: el interesado no ve error, el otro correo se envía igual y la solicitud sigue guardada y visible para ventas (producto). Cada correo se reintenta una sola vez; si falla tras el reintento, el fallo queda en el registro del servidor. |
| Decisiones | Resend es opcional: nunca es requisito para el toast ni para la limpieza. Los dos correos son independientes. Los correos corren aparte y nunca retrasan el toast ni la limpieza. El resultado de los correos no se comunica como error al interesado. Si el aviso falla, el equipo de ventas igual ve la solicitud en su lista. Si el guardado falla, no se envía ningún correo (decisión R7). La dirección del equipo de ventas es hoy un valor de prueba, no la definitiva |
| Reglas aplicables | RN-02, RN-10, RN-11, RN-12, RN-13, RN-19 |
| Éxito | Con clave y envíos correctos, el interesado recibe la confirmación y el equipo de ventas recibe el aviso; el interesado ve además el toast |
| Cancelación | No aplica: los correos no se pueden cancelar desde la interfaz |
| Fallo | Sin clave o con fallo de un envío: toast, limpieza y ningún bloqueo; la solicitud sigue guardada y el fallo tras el reintento queda en el registro del servidor |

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

### P-07 a P-10 · Acceso, lista, estado y retención de ventas

Se describen en `spec-ventas-lista-solicitudes` (aprobada el 2026-12-04) y aquí se resumen sin duplicar reglas; las reglas están en el apartado 12 (RN-V01 a RN-V12).

| Proceso | Qué ocurre | Reglas | Detalle resuelto en la ronda 3 |
|---|---|---|---|
| P-07 Acceder a la lista de ventas | La asesora abre el acceso e inicia sesión; con credenciales válidas y rol «ventas» ve la lista; si no, error y sin datos | RN-V01, RN-V02, RN-V08 | Sesión de 8 horas; mensaje único de error sin bloqueo por intentos en la v1 (R12, R13) |
| P-08 Ver la lista de solicitudes | El producto muestra las solicitudes guardadas con su estado; si falla la carga, error visible; si no hay solicitudes, se informa | RN-V02, RN-V03, RN-V09, RN-V10, RN-V11 | Carga al abrir y actualización manual con «Actualizar» (R14) |
| P-09 Marcar una solicitud como atendida o devolverla a nueva | La asesora marca «atendida» o la devuelve a «nueva»; cualquier cuenta de ventas puede marcar, sin historial de quién ni cuándo; el estado se conserva y se ve tras recargar; si falla, conserva el estado anterior y hay error | RN-V03, RN-V04, RN-V12 | Gana el último cambio, sin aviso ni bloqueo (R15) |
| P-10 Conservar y eliminar solicitudes | Se conservan solo el tiempo necesario para atender y luego se eliminan o anonimizan, con revisión periódica; los pedidos de titulares se atienden con un procedimiento manual fuera del producto: el titular escribe al correo LOPDP y la estudiante elimina o anonimiza | RN-V05, RN-V06, RN-V07, RN-V10 | Plazo de retención (validación legal), eliminar o anonimizar y solicitudes «nuevas» nunca atendidas |

## 12. Reglas del negocio

Cada regla se escribe una sola vez en esta tabla y se referencia desde los procesos. Las reglas RN pertenecen al formulario y siguen la numeración de `spec-formulario-solicitud-informacion`; las RN-C son compartidas entre landing y formulario; las RN-L son propias de la landing; las RN-V son de ventas.

**Reglas del formulario**

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-01 | Envía con nombre completo vacío o solo espacios | Muestra «Ingresa tu nombre completo» junto al campo y no envía | Sin nombre no se puede contactar | P-01, P-02 |
| RN-02 | Envía con correo vacío o formato inválido | Exige una sola "@" y dominio con punto; si está vacío muestra «Ingresa tu correo electrónico» y si el formato es inválido muestra «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com», siempre junto al campo, y no envía | El correo es la vía de confirmación y contacto | P-01, P-02, P-04 |
| RN-03 | Envía con teléfono vacío o formato inválido | Acepta solo dígitos y exactamente 9 o 10; si está vacío muestra «Ingresa tu número de teléfono» y cualquier otro carácter (espacios, guiones, `+`, letras u otro que no sea dígito) o longitud produce «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones», junto al campo, y no envía. No limpia ni normaliza el teléfono | El PDF pide caracteres permitidos y cantidad razonable; 9 y 10 cubren fijo y celular de Ecuador y dan un criterio comprobable | P-01, P-02 |
| RN-04 | Envía sin programa o con valor fuera de la lista | Muestra «Selecciona un programa» junto al selector, exige un programa de la lista de tres y no envía con selector vacío o valor ajeno | La solicitud debe indicar de qué programa se pide información | P-01, P-02 |
| RN-05 | Deja el mensaje vacío | Acepta el envío sin mensaje y no muestra error. El mensaje es válido vacío o con hasta 500 palabras (RN-15) | El mensaje es opcional por decisión de la estudiante | P-01, P-02 |
| RN-06 | Elige un programa | Admite un solo programa por solicitud; el selector es de selección única | Una solicitud corresponde a un programa | P-01, P-02 |
| RN-07 | Envía con el consentimiento sin marcar | Muestra el error «Debes aceptar la Política de Privacidad para continuar» junto a la casilla y no envía; la casilla nunca está premarcada | El tratamiento de datos exige consentimiento explícito y no inducido | P-01, P-02 |
| RN-08 | Doble clic o clic repetido durante el guardado | Mantiene el formulario visible y bloquea el botón de envío, los cinco campos y la casilla mientras dura "guardando"; produce un solo envío | Evita confirmaciones y correos duplicados y que los datos cambien durante el guardado | P-01, P-03 |
| RN-09 | El servidor confirma el guardado | Muestra el toast, limpia los cinco campos, desmarca la casilla y habilita de nuevo el botón, los campos y la casilla; nada de esto ocurre sin la confirmación del servidor | Deja el formulario listo sin datos residuales y no confirma lo que no quedó guardado | P-01, P-03 |
| RN-10 | Una solicitud supera la validación y se envía | Guarda la solicitud con estado inicial «nueva» (D1) y la constancia del consentimiento con su fecha (RN-22). Antes del envío, o si el interesado abandona la página, no se guarda nada. En la v1 solo hay datos de prueba (D6); la retención y la eliminación se rigen por RN-V05 y RN-V06 | Las solicitudes deben quedar disponibles para ventas aunque falle el aviso por correo | P-01, P-02, P-03, P-04 |
| RN-11 | Hay clave de Resend, la solicitud quedó guardada y los envíos se completan | El servidor envía dos correos: la confirmación al interesado y, aparte, el aviso al equipo de ventas con nombre completo, correo electrónico, teléfono, programa de interés y mensaje. Los correos corren aparte: el toast y la limpieza ocurren con la confirmación del guardado y nunca esperan a los correos | La confirmación es un PLUS de valor para el interesado y el aviso permite al equipo de ventas conocer la solicitud; lo que ve el interesado no debe depender de ellos | P-01, P-03, P-04 |
| RN-12 | No hay clave de Resend | Omite ambos correos (confirmación y aviso), no muestra error y el flujo continúa igual: toast y limpieza | El PLUS opcional no puede impedir el uso del formulario | P-01, P-04 |
| RN-13 | Hay clave y el envío de cualquiera de los dos correos falla | El fallo es silencioso: no muestra error al interesado y el flujo continúa igual: toast y limpieza. Los dos correos son independientes: el fallo de uno no impide el envío del otro. Si el aviso falla, el equipo de ventas igual ve la solicitud en su lista, porque quedó guardada. Cada correo se reintenta una sola vez; si falla tras el reintento, el fallo queda en el registro del servidor | Un fallo de un servicio externo no debe romper el recorrido ni perder la solicitud | P-01, P-04 |
| RN-14 | Llega al formulario desde el botón de una tarjeta | Abre el selector con ese programa preseleccionado y permite cambiarlo | Ahorra un paso y mantiene el contexto | P-01, P-02, P-06 |
| RN-15 | Envía con un mensaje de más de 500 palabras | Muestra «El mensaje no puede superar las 500 palabras» junto al campo, no envía y conserva lo escrito; el error aparece a la vez que los demás y el interesado puede corregir y reintentar. Con exactamente 500 palabras es válido; con 501 es inválido; vacío sigue siendo válido (RN-05). No hay contador de palabras visible; el límite se comprueba solo al enviar | Acota el tamaño del mensaje (decisión de la estudiante) | P-01, P-02 |
| RN-16 | Empieza a corregir un campo que muestra un error | El mensaje de error de ese campo desaparece en cuanto empieza a corregirlo | Evita que quede visible un error que ya está atendiendo (decisión de la estudiante, 2026-12-03) | P-01, P-02 |
| RN-17 | La validación falla al enviar | Muestra todos los errores a la vez y mueve el foco al primer campo con error, en el orden del formulario; si el único error es el consentimiento, el foco va a la casilla | Lleva al interesado directamente a lo que debe corregir (decisión de la estudiante, 2026-12-03) | P-01, P-02 |
| RN-18 | Escribe en el teléfono espacios, guiones, `+` u otro carácter que no sea dígito | Rechaza el valor con el mensaje de error del teléfono (RN-03) y el interesado lo corrige; el producto no lo limpia ni normaliza | Decisión de la estudiante (2026-12-03): el producto no modifica lo que escribe el interesado | P-01, P-02 |
| RN-19 | Falla el guardado de la solicitud (D4), el servidor no confirma en 10 segundos o rechaza la solicitud | Muestra junto al botón «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo», conserva lo que el interesado escribió, habilita de nuevo el botón, los campos y la casilla, no muestra el toast y no envía ningún correo. Es un solo mensaje: no distingue falta de conexión de error del servidor | El interesado no debe creer que su solicitud llegó si no quedó guardada, ni perder lo escrito | P-01, P-03, P-04 |
| RN-20 | La solicitud llega al servidor | El servidor valida con las mismas reglas RN-01 a RN-07 y RN-15; si rechaza, el interesado ve el mismo error de guardado (RN-19) y no se guarda nada ni se envían correos | El navegador no es garantía suficiente (R9) | P-02, P-03 |
| RN-21 | Una misma persona envía más de una vez | Cada envío queda como fila separada; no se detectan duplicados; limitación declarada de la v1 | Decisión R8 | P-01, P-03 |
| RN-22 | Se guarda una solicitud con el consentimiento marcado | Se guarda la constancia del consentimiento con su fecha | Respaldo del consentimiento explícito (R10) | P-01, P-03 |

**Reglas compartidas**

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-C01 | Se define la oferta en landing y selector | Lista fija de exactamente tres programas con las etiquetas del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence"; sin pantalla de administración | La v1 no incluye administración y las etiquetas del PDF son el texto visible acordado | P-01, P-02, P-05 |
| RN-C02 | Se redacta el contenido académico | Todo proviene del sitio oficial `https://bootcamps.espol.edu.ec/` y no se inventa; lo no publicado se declara pendiente | Evita afirmar datos falsos sobre la oferta | P-05 |
| RN-C03 | Se activa un punto de entrada de la landing | El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario; el enlace explícito de vuelta a la landing lo fija RN-L06 | Un solo destino mantiene el recorrido simple | P-05, P-06 |
| RN-C04 | Se redactan beneficios o resultados | No se prometen resultados, empleabilidad ni condiciones de admisión; las cifras institucionales se citan como declaración de la institución y con su fuente | Protege a la institución y al visitante de expectativas no comprometidas | P-05 |

**Reglas de ventas** (propuestas desde `spec-ventas-lista-solicitudes`, aprobada el 2026-12-04; RN-V08 a RN-V10 son nuevas de la ronda 2 y RN-V11 y RN-V12 de la ronda 3)

| Identificador | Condición | Comportamiento exigido | Motivo | Procesos afectados |
|---|---|---|---|---|
| RN-V01 | Alguien intenta acceder con credenciales inválidas o sin rol «ventas» | No se abre la lista y se muestra siempre el mismo mensaje, «Correo o contraseña incorrectos», sin revelar si el correo existe; no hay bloqueo por intentos en la v1 (es requisito antes de usar datos reales) | Solo el equipo de ventas debe ver las solicitudes (D2) | P-07 |
| RN-V02 | No hay sesión de rol «ventas» | No se muestra ningún dato de solicitudes; ocultar elementos en pantalla no cuenta como permiso | Protege los datos personales guardados | P-07, P-08 |
| RN-V03 | Una solicitud se guarda desde el formulario | Aparece en la lista con estado «nueva» hasta que se marque | Ventas distingue lo pendiente de lo atendido (D3) | P-08, P-09 |
| RN-V04 | La asesora marca una solicitud | Puede marcarla «atendida» o devolverla a «nueva»; el estado se conserva y se ve tras recargar; cualquier cuenta de ventas puede marcar; no hay asignación, notas ni historial de quién ni cuándo | D3 y R4 | P-09 |
| RN-V05 | La solicitud se conserva | Solo el tiempo necesario para atenderla; luego se elimina o anonimiza, con revisión periódica. El plazo está pendiente de validación legal y es obligatorio antes de usar datos reales | D6 | P-10 |
| RN-V06 | Un titular pide eliminar sus datos | Se atiende con un procedimiento manual fuera del producto: el titular escribe al correo LOPDP y la estudiante elimina o anonimiza el registro; la función en el producto es mejora futura | D6 y R11 | P-10 |
| RN-V07 | Se usa la v1 | Solo con datos de prueba; no se publica para datos reales sin la retención validada ni la revisión legal del texto de consentimiento ampliado | D6 y R10 | P-10 |
| RN-V08 | Se necesita una cuenta de ventas o recuperar una contraseña | La estudiante crea las cuentas y restablece las contraseñas a mano; no hay autoservicio, recuperación automática ni gestión de usuarios; la sesión vence a las 8 horas desde el inicio de sesión (valor de prueba) y, al vencer, vuelve al inicio de sesión sin perder la página | R2, R3 y R12 | P-07 |
| RN-V09 | Se muestra la lista | Fecha, nombre, correo, teléfono, programa, mensaje completo y estado; nuevas primero y más recientes arriba dentro de cada estado; filtro por estado (todas, nuevas, atendidas); sin filtro por programa | R5 | P-08 |
| RN-V10 | Una misma persona envía más de una vez | Cada envío es una fila separada; no se detectan duplicados | R8 | P-08, P-10 |
| RN-V11 | La asesora abre la pantalla de la lista o quiere ver solicitudes recién llegadas | La lista se carga al abrir la pantalla y se actualiza de forma manual con el botón «Actualizar»; no se actualiza sola ni en vivo | R14 | P-08 |
| RN-V12 | Dos asesoras marcan la misma solicitud a la vez | Gana el último cambio; sin aviso de conflicto ni bloqueo; tras marcar, la fila muestra el estado guardado por el servidor y la lista refleja el estado real al actualizar | R15 | P-09 |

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

**Límites numéricos del alcance.** Los valores numéricos con regla propia son la cantidad de dígitos del teléfono (exactamente 9 o 10, solo dígitos), el límite de 500 palabras del mensaje y el toast de 2 segundos. El plazo de retención y el tiempo máximo de espera del guardado no están definidos. No hay importes, tasas ni agregados.

## 13. Datos necesarios y su significado

| Dato | Significado | Origen | Obligatoriedad | Valores permitidos | Quién puede verlo o modificarlo | Qué ocurre si falta |
|---|---|---|---|---|---|---|
| Nombre completo | Identificación de la persona que pide información; es con lo que se la nombraría al contactarla | Usuario, al escribir | Obligatorio | Texto libre no vacío | El interesado lo escribe; una vez guardada la solicitud, la ve el equipo de ventas con sesión; con Resend configurado se incluye además en la confirmación y en el aviso | Mensaje «Ingresa tu nombre completo» junto al campo; el envío no continúa |
| Correo electrónico | Vía de confirmación y de contacto | Usuario, al escribir | Obligatorio | Formato con una sola "@" y dominio con punto | El interesado lo escribe; una vez guardada, la ve ventas con sesión; además es el destinatario de la confirmación opcional y se incluye en el aviso | Mensaje «Ingresa tu correo electrónico» junto al campo; el envío no continúa |
| Número de teléfono | Vía de contacto directo | Usuario, al escribir | Obligatorio | Solo dígitos; exactamente 9 o 10; no se limpia ni normaliza | El interesado lo escribe; una vez guardada, la ve ventas con sesión; con Resend se incluye en el aviso | Mensaje «Ingresa tu número de teléfono» junto al campo; el envío no continúa |
| Programa de interés | Indica de qué programa se pide información | Usuario al elegir, o producto al preseleccionar desde una tarjeta | Obligatorio | Uno de los tres valores de la lista fija | El interesado lo elige; una vez guardada, la ve ventas con sesión; con Resend se incluye en la confirmación y en el aviso | Mensaje «Selecciona un programa» junto al selector; el envío no continúa |
| Mensaje | Texto libre que la persona quiere añadir | Usuario, al escribir | Opcional | Texto libre de hasta 500 palabras, incluido vacío | El interesado lo escribe; una vez guardada, la ve ventas con sesión (mensaje completo); con Resend se incluye en el aviso | No ocurre nada; el envío continúa |
| Consentimiento LOPDP | Manifestación explícita de aceptación del tratamiento de datos | Usuario, al marcar | Obligatorio | Marcado o desmarcado; nunca premarcado | Lo marca el interesado; se guarda la constancia del consentimiento con su fecha junto a la solicitud (RN-22) | Mensaje «Debes aceptar la Política de Privacidad para continuar» junto a la casilla; el envío no continúa |
| Estado de la solicitud | «Nueva» al guardarse; «atendida» cuando ventas la marca | Producto al guardar; asesora al marcar | Siempre presente | «nueva» o «atendida» | Lo ve y lo cambia la asesora con sesión de rol «ventas» | La solicitud se muestra como «nueva» |
| Fecha de recepción | Momento en que se guardó la solicitud | Producto | Siempre presente | Fecha y hora | Ventas con sesión | No aplica |
| Cuenta de ventas | Identidad de la asesora con rol «ventas» | La estudiante, que crea las cuentas | Necesaria para ver la lista | Rol «ventas» | La estudiante la crea y restablece la contraseña | Sin cuenta no se accede a la lista |
| Constancia del consentimiento | Prueba de que la persona aceptó, con su fecha | Producto, al guardar la solicitud | Siempre presente | Aceptado y fecha | La estudiante, para atender pedidos de titulares | No se guarda solicitud sin consentimiento marcado |

No se guarda quién ni cuándo marcó una solicitud (R4).

**Aclaración sobre conservación.** Desde D1 (2026-12-04) los cinco campos se guardan con la solicitud al enviar y el equipo de ventas los ve con sesión; antes del envío existen solo en el navegador. Las solicitudes se conservan solo el tiempo necesario para atenderlas y luego se eliminan o anonimizan, con revisión periódica; el plazo está pendiente de validación legal y es obligatorio antes de datos reales (D6). En la v1 solo hay datos de prueba. Salen además por los dos correos opcionales de Resend: la confirmación usa el correo, el nombre y el programa; el aviso lleva nombre completo, correo, teléfono, programa de interés y mensaje. Si se elimina a un titular, los correos ya enviados no pueden borrarse. La eliminación a pedido del titular es un procedimiento manual fuera del producto (R11); el efecto sobre correos ya enviados queda como aspecto a documentar en ese procedimiento. La constancia del consentimiento se guarda con su fecha (RN-22).

## 14. Validaciones, permisos y restricciones

**Validaciones por campo y mensajes aprobados**

| Campo | Qué se comprueba | Mensaje | Puede corregir |
|---|---|---|---|
| Nombre completo | Que no esté vacío ni contenga solo espacios | Vacío: «Ingresa tu nombre completo» | Sí |
| Correo electrónico | Que no esté vacío y cumpla el formato de una sola "@" y dominio con punto | Vacío: «Ingresa tu correo electrónico». Formato inválido: «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» | Sí |
| Número de teléfono | Que no esté vacío, tenga solo dígitos y exactamente 9 o 10; no se limpia ni normaliza | Vacío: «Ingresa tu número de teléfono». Formato inválido (otro carácter o longitud): «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones» | Sí |
| Programa de interés | Que haya un programa de la lista de tres | «Selecciona un programa» | Sí, eligiendo en el selector |
| Mensaje | Que, si no está vacío, no supere 500 palabras; se comprueba solo al enviar | «El mensaje no puede superar las 500 palabras» | Sí: lo acorta y vuelve a enviar |
| Consentimiento LOPDP | Que la casilla esté marcada | «Debes aceptar la Política de Privacidad para continuar» | Sí, marcando la casilla |

Los mensajes se muestran en español, junto al campo afectado, y todos los errores de una misma validación aparecen a la vez. Un campo vacío usa su mensaje de campo obligatorio, no el de formato. Tras una validación fallida, el foco va al primer campo con error, en el orden del formulario (a la casilla si ese es el único error). El mensaje de error de un campo desaparece en cuanto la persona empieza a corregirlo. No hay contador de palabras visible mientras se escribe el mensaje. Los textos fueron confirmados el 2026-12-03.

**Permisos**

Existe un rol, «ventas» (D2). La asesora inicia sesión con una cuenta de ese rol y solo con sesión ve la lista de solicitudes y puede marcarlas como «nueva» o «atendida». El visitante y el interesado no tienen cuenta y no ven datos de otras personas. Sin sesión no se muestra ningún dato de solicitudes (RN-V02). La estudiante crea las cuentas; no hay autoservicio ni gestión de usuarios ni recuperación automática de contraseña (R2, R3). La sesión vence a las 8 horas desde el inicio de sesión (valor de prueba, ajustable antes de usar datos reales) y vuelve al inicio de sesión sin perder la página (R12); el inicio de sesión fallido muestra un mensaje único y en la v1 no hay bloqueo por intentos, que es requisito antes de usar datos reales (R13). Cualquier otro rol no existe en la v1. El acceso se abre por una dirección propia, sin enlace desde la landing (R1); esto no es un permiso: sin sesión no hay datos.

Ocultar una opción en la interfaz no equivale a definir un permiso: la regla funcional es que quien no tiene sesión de rol «ventas» no puede ver los datos, aunque conozca la dirección de la pantalla. Cómo se logra es decisión técnica de la Fase 3 y no se define aquí. Cualquier rol nuevo (por ejemplo supervisor, para las métricas) sería un requisito nuevo.

**Restricción de tratamiento de datos**

El consentimiento LOPDP es una restricción, no un campo decorativo: sin casilla marcada no hay envío. El texto aprobado en el caso de uso es:

> "Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella."

El texto no cambia por el aviso al equipo de ventas: su finalidad ya cubre el envío de los datos a ese equipo. El 2026-12-02 la estudiante decidió que no tendría revisión legal («no es necesario»); *esa decisión queda superada por R10 (2026-12-04, ronda 2)*: el texto se amplía para avisar que los datos se guardan para gestionar la solicitud y su revisión legal es requisito antes de datos reales. La ampliación está **por confirmar por la estudiante** y no es texto aprobado: «… Entiendo que mis datos se guardan para gestionar mi solicitud. …» (el resto del texto aprobado se mantiene). El plazo de retención debe validarse legalmente antes de usar datos reales. El correo de contacto para ejercer los derechos LOPDP es, para efectos de pruebas, `alejandrabocca@gmail.com`: es un valor de prueba, no el definitivo, y el texto lo referencia sin escribirlo. Con persistencia, los derechos de eliminación que promete la casilla deben poder atenderse (RN-V06); el procedimiento es manual y fuera del producto (R11). El formulario enlaza la Política de Privacidad; el destino del enlace sigue pendiente y no se crea una página adicional. La v1 solo usa datos de prueba y no se publica para datos reales sin la retención validada ni la revisión legal del texto de consentimiento ampliado.

## 15. Estados y cambios permitidos

**Estados del formulario**

| Estado | Cómo se entra | Qué ve el usuario | Qué cambia | Cómo se sale |
|---|---|---|---|---|
| Vacío o con datos | Al abrir la página o mientras escribe | Los cinco campos vacíos o con lo escrito, la casilla desmarcada y el botón habilitado | Nada: es el estado de reposo | Al enviar pasa a "en validación"; al abandonar la página desaparece |
| En validación | Al activar el botón de envío | El formulario tal como está; la comprobación es inmediata | Nada visible de forma relevante | Pasa a "error de validación" o a "guardando" |
| Guardando | Cuando la validación fue correcta | El formulario sigue visible, con señal de carga y con el botón, los cinco campos y la casilla bloqueados, sin posibilidad de un segundo clic | El botón, los cinco campos y la casilla quedan deshabilitados mientras dura el guardado | Al confirmarse el guardado pasa a "envío exitoso"; si falla, a "error de guardado". Es un estado temporal |
| Error de validación | Cuando al menos una comprobación falla | Mensajes junto a los campos afectados, todos a la vez, el foco en el primer campo con error y el botón habilitado de nuevo | Se conserva lo escrito; no se limpia nada. El mensaje de un campo desaparece cuando la persona empieza a corregirlo | Al corregir y enviar de nuevo, o al abandonar |
| Error de guardado | Cuando el servidor no confirma el guardado, no responde en 10 segundos o rechaza la solicitud (D4) | «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» junto al botón, el formulario con lo escrito y el botón, los campos y la casilla habilitados; sin toast | Se conserva lo escrito; no se limpia nada y no se envían correos | Al corregir y enviar de nuevo, o al abandonar |
| Envío exitoso | Cuando el servidor confirma el guardado | El toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo" | Se limpian los cinco campos, se desmarca la casilla y se habilitan el botón, los campos y la casilla | El toast permanece visible 2 segundos y luego desaparece; el formulario queda en "vacío o con datos", listo para una nueva solicitud |

**Estados de la solicitud**

| Estado | Cómo se entra | Cómo se sale |
|---|---|---|
| nueva | Al guardarse la solicitud desde el formulario, o al devolverla desde «atendida» | La asesora la marca «atendida»; tras la retención se elimina o anonimiza |
| atendida | La asesora la marca | La asesora la devuelve a «nueva» (reversible, sin historial); tras la retención se elimina o anonimiza (por definir cuál) |

**Estados temporales frente a estados del producto.** "Guardando" es un estado temporal de la interfaz: dura lo que dura el guardado y no representa una situación del negocio. "En validación" también es momentáneo. Los estados del formulario con significado para el producto son cuatro: el formulario en reposo —vacío o con datos—, el formulario con errores de validación, el formulario con error de guardado y el formulario tras un envío exitoso. Los estados de negocio son los de la solicitud, «nueva» y «atendida»; no hay «en atención» porque no hay asignación.

**Por qué la landing no necesita ciclo de estados.** La landing solo presenta contenido: no recibe datos, no valida y no envía. Su recorrido es de lectura y navegación; lo único que puede cambiar es el contenido pendiente de una tarjeta, que es una condición editorial y no un estado del usuario. Por eso no se le define una máquina de estados.

**Estado de error de guardado y correos.** Existe el estado de error de guardado (D4). Los correos de Resend no añaden estados al formulario: ocurren aparte y no cambian lo que ve el interesado. Si el envío de un correo falla, es silencioso y la solicitud sigue guardada y visible para ventas; cada correo se reintenta una sola vez y, si falla tras el reintento, el fallo queda en el registro del servidor.

## 16. Cálculos y ejemplos

**No aplica el cálculo de negocio.** En este alcance no hay importes, tasas, impuestos, descuentos, promedios ni agregados que calcular. Los únicos tratamientos numéricos son comprobaciones de validación: la cantidad de dígitos del teléfono y la cantidad de palabras del mensaje. Para validar el mensaje el producto cuenta sus palabras en el momento del envío; no hay contador visible mientras se escribe ni se muestra ningún total. Tampoco hay métricas: no se pidieron en D1 a D6, aunque ahora haya solicitudes guardadas.

**Ejemplo de límite del teléfono** (ilustrativo, sin código)

| Valor introducido | Dígitos | Resultado |
|---|---|---|
| `12345678` | 8 | Inválido: «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones» |
| `123456789` | 9 | Válido |
| `1234567890` | 10 | Válido |
| `12345678901` | 11 | Inválido: mismo mensaje |
| `12345678A` | 9 caracteres, uno no numérico | Inválido: mismo mensaje |
| `123 456 789` | 9 dígitos con espacios | Inválido: el producto no limpia los espacios y muestra el mismo mensaje |
| `123-456-789` | 9 dígitos con guiones | Inválido: no se limpia; mismo mensaje |
| `+593987654321` | Empieza con `+` | Inválido: no se normaliza; mismo mensaje |

**Ejemplo de límite del mensaje** (ilustrativo, sin código)

| Mensaje | Palabras | Resultado |
|---|---|---|
| Vacío | 0 | Válido: el mensaje es opcional |
| Texto de 500 palabras | 500 | Válido |
| Texto de 501 palabras | 501 | Inválido: «El mensaje no puede superar las 500 palabras»; se conserva lo escrito |

Se asume, sin confirmación, que una palabra es una secuencia de caracteres separada por espacios (ver apartado 8). Estos ejemplos describen el criterio, no una implementación. No se escribe código en este documento.

## 17. Alternativas, errores y recuperación

| Situación | Qué ve el usuario | Qué cambia o permanece | Cómo continúa |
|---|---|---|---|
| Campo obligatorio vacío | Su mensaje específico junto al campo: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» o «Selecciona un programa» | Lo escrito se conserva; no se envía | Corrige y vuelve a enviar |
| Correo inválido: sin "@", con dos "@" o dominio sin punto | «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» junto al campo | Lo demás se conserva; no se envía | Corrige el correo y reintenta |
| Teléfono inválido por caracteres —letras, símbolos, espacios, guiones o "+"— o por longitud —8 u 11 dígitos— | «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones» junto al campo | El producto no limpia ni normaliza el valor; lo demás se conserva; no se envía | Corrige el teléfono y reintenta |
| Programa sin elegir | «Selecciona un programa» junto al selector | Los demás campos se conservan | Elige uno de los tres y reintenta |
| Consentimiento sin marcar | «Debes aceptar la Política de Privacidad para continuar» junto a la casilla | Todo lo escrito se conserva; no se envía | Marca la casilla y reintenta sin perder nada |
| Mensaje de más de 500 palabras | «El mensaje no puede superar las 500 palabras» junto al campo, con los demás errores si los hay | Se conserva lo escrito; no se envía. Con 500 palabras es válido y vacío es válido; no hay contador visible | Acorta el mensaje y reintenta |
| Varios errores a la vez | Todos los mensajes a la vez, cada uno junto a su campo; el foco salta al primer campo con error (a la casilla si es el único error) | Lo escrito se conserva; no se envía | Corrige y reintenta |
| Empieza a corregir un campo con error | El mensaje de error de ese campo desaparece | Los mensajes de los demás campos permanecen | Termina de corregir y vuelve a enviar |
| Doble clic o clic repetido en enviar | Un solo toast y una sola limpieza; el botón, los cinco campos y la casilla se ven bloqueados | No se duplica el envío | Espera la confirmación del guardado |
| Falla el guardado o no hay respuesta en 10 segundos | «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» junto al botón, sin toast | El formulario conserva lo escrito; no se envían correos | Vuelve a enviar |
| Sin conexión o error del servidor | Lo mismo que en el fallo de guardado; no se distinguen | Lo escrito se conserva | Vuelve a enviar |
| El servidor rechaza la solicitud por las reglas de validación | El mismo error de guardado | No se guarda nada; no se envían correos | Corrige y vuelve a enviar |
| Cierra la página o reenvía durante o tras un fallo de red | Nada, o el toast si llegó a confirmarse | El resultado es incierto y puede haber duplicados; se aceptan como filas separadas y no se avisa | Puede enviar otra solicitud |
| Falla un correo tras su reintento | Nada: el toast y el formulario limpio | La solicitud sigue guardada y visible; el fallo queda en el registro del servidor | Puede iniciar otra solicitud |
| Resend sin clave configurada | El toast de confirmación, sin ningún error | Se omiten ambos correos; el formulario se limpia igual | Puede iniciar otra solicitud |
| Falla el correo de confirmación | El mismo toast y el formulario limpio, sin ningún error | La solicitud ya está guardada; el aviso al equipo de ventas se envía igual | Puede iniciar otra solicitud |
| Falla el aviso al equipo de ventas | El mismo toast y el formulario limpio, sin ningún error | La solicitud ya está guardada y ventas la ve en su lista; la confirmación al interesado se envía igual | Puede iniciar otra solicitud |
| Los correos tardan | El toast y el formulario limpio con la confirmación del guardado | El toast y la limpieza no esperan a los correos | Puede iniciar otra solicitud |
| Abandona la página antes de enviar | Nada: no hay toast | No se envía ni se guarda nada | Al volver encuentra el formulario vacío |
| Regresa tras un envío exitoso | El formulario vacío | La solicitud sigue guardada; el formulario no conserva nada; sin programa preseleccionado si entró directo | Puede enviar una nueva solicitud desde cero |
| Ventas: credenciales inválidas o cuenta sin rol «ventas» | El mensaje único «Correo o contraseña incorrectos» y ninguna solicitud | No se abre la sesión | Reintenta con credenciales válidas; si olvidó la contraseña, la estudiante la restablece a mano |
| Ventas: sin sesión o sesión vencida (8 horas) | Solo el acceso; ningún dato de solicitudes | No se muestra la lista | Inicia sesión y vuelve a la página en la que estaba |
| Ventas: lista vacía | Un aviso de que no hay solicitudes | Nada cambia | Espera nuevas solicitudes |
| Ventas: falla la carga de la lista | Un error visible, sin lista parcial presentada como completa | Nada cambia | Reintenta |
| Ventas: falla al marcar «atendida» | Un error | La solicitud conserva su estado anterior | Reintenta |
| Ventas: dos asesoras marcan la misma solicitud | La fila muestra el estado guardado por el servidor; la lista refleja el estado real al actualizar | Gana el último cambio, sin aviso de conflicto ni bloqueo; no hay asignación ni historial | Pulsa «Actualizar» para ver el estado real |
| Ventas: llegan solicitudes nuevas mientras mira la lista | La lista no cambia sola | La lista se carga al abrir y solo se actualiza con el botón «Actualizar»; no hay actualización en vivo | Pulsa «Actualizar» |
| Un titular pide eliminar sus datos | No es un flujo de pantalla | Procedimiento manual fuera del producto: el titular escribe al correo LOPDP y la estudiante elimina o anonimiza; los correos ya enviados no pueden borrarse | La estudiante lo ejecuta |
| Llega al formulario sin pasar por una tarjeta | El selector de programa vacío | Nada más cambia | Debe elegir un programa antes de enviar |

## 18. Criterios de aceptación y ejemplos comprobables

Los criterios describen comportamiento esperado, no resultados de pruebas. **No se ejecutaron pruebas** de estos criterios: el producto no está implementado y `src/` sigue siendo la plantilla de Vite.

Los criterios del formulario, CA-01 a CA-31, siguen la numeración de `spec-formulario-solicitud-informacion`; los de la landing continúan la misma serie desde CA-32. Para no renumerar los de la landing, los criterios nuevos del formulario se agregan al final (CA-44 a CA-54) y los de ventas usan la serie CA-V01 a CA-V21 de `spec-ventas-lista-solicitudes`; esta numeración fue propuesta y quedó aprobada con los documentos, sin una confirmación separada de la estudiante.

| ID | Condición inicial | Acción | Resultado esperado | Proceso | Reglas |
|---|---|---|---|---|---|
| CA-01 | Página del formulario abierta | Observar el formulario | Exactamente cinco campos —nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje— y una casilla de consentimiento desmarcada; se ve además un enlace a la Política de Privacidad | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-07 |
| CA-02 | Formulario vacío | Observar el desplegable | Tres opciones: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence" | P-01 | RN-04, RN-C01 |
| CA-03 | Formulario con nombre, correo, programa y consentimiento válidos y teléfono de 9 dígitos | Activar enviar | Pasa a "guardando": el formulario sigue visible, aparece la señal de carga y quedan bloqueados el botón, los cinco campos y la casilla | P-01 | RN-08 |
| CA-04 | Formulario válido en "guardando" y el servidor confirma el guardado | Esperar la confirmación | Aparece el toast "¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo", visible 2 segundos y luego desaparece | P-03 | RN-09 |
| CA-05 | Guardado confirmado | Observar el formulario tras el toast | Cinco campos vacíos, casilla desmarcada y botón, campos y casilla habilitados | P-03 | RN-09 |
| CA-06 | Formulario válido y teléfono de 9 dígitos | Enviar | La validación del teléfono pasa y el flujo continúa | P-02 | RN-03 |
| CA-07 | Formulario válido y teléfono de 10 dígitos | Enviar | La validación del teléfono pasa y el flujo continúa | P-02 | RN-03 |
| CA-08 | Teléfono de 8 dígitos, resto válido | Enviar | Mensaje de teléfono inválido junto al teléfono; no llega a "guardando" | P-02 | RN-03 |
| CA-09 | Teléfono de 11 dígitos, resto válido | Enviar | Mensaje de teléfono inválido junto al teléfono; no llega a "guardando" | P-02 | RN-03 |
| CA-10 | Teléfono con una letra intercalada, resto válido | Enviar | Mensaje de solo dígitos junto al teléfono; no llega a "guardando" | P-02 | RN-03 |
| CA-11 | Teléfono con "+", espacio o guion, resto válido | Enviar | Mensaje de solo dígitos junto al teléfono, el producto no modifica el valor escrito y no llega a "guardando" | P-02 | RN-03, RN-18 |
| CA-12 | Correo sin "@", con dos "@" o dominio sin punto | Enviar | Mensaje de correo inválido junto al campo; no llega a "guardando" | P-02 | RN-02 |
| CA-13 | Formulario completo y válido, consentimiento sin marcar | Enviar | Error junto a la casilla; no llega a "guardando" | P-02 | RN-07 |
| CA-14 | Formulario válido | Doble clic rápido en enviar | Un solo envío: un toast y una limpieza; el botón, los campos y la casilla permanecen bloqueados durante el guardado | P-01, P-03 | RN-08 |
| CA-15 | Clave de Resend configurada y envíos de correo correctos | Enviar un formulario válido | El interesado recibe el correo de confirmación, el equipo de ventas recibe un correo de aviso aparte con nombre completo, correo, teléfono, programa de interés y mensaje, y el interesado además ve el toast y el formulario limpio | P-04 | RN-11 |
| CA-16 | Sin clave de Resend | Enviar un formulario válido | No se envía ningún correo (ni confirmación ni aviso), no aparece error y ve el toast y el formulario limpio | P-04 | RN-12 |
| CA-17 | Clave configurada y el servicio devolviendo error en el correo de confirmación | Enviar un formulario válido | El interesado no ve error y ve el toast y el formulario limpio | P-04 | RN-13 |
| CA-18 | Un campo obligatorio vacío, resto válido | Enviar | Mensaje específico del campo vacío junto a él, lo escrito se conserva; no llega a "guardando" | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-19 | Llega desde el botón de la tarjeta "Data Science" | Observar el selector | Aparece preseleccionado "Data Science" y puede cambiarlo | P-01 | RN-14, RN-C01 |
| CA-20 | Clave configurada y el servicio devolviendo error en el aviso al equipo de ventas | Enviar un formulario válido | El interesado no ve error, ve el toast y el formulario limpio, y la solicitud aparece guardada en la lista de ventas aunque no llegue el aviso | P-04 | RN-13 |
| CA-21 | Clave configurada y el envío de uno de los dos correos fallando | Enviar un formulario válido | El otro correo se envía igual: si falla la confirmación se envía el aviso, y si falla el aviso se envía la confirmación | P-04 | RN-13 |
| CA-22 | Clave configurada y los correos tardando | Enviar un formulario válido | El toast y la limpieza aparecen con la confirmación del guardado, sin esperar a los correos | P-01, P-03, P-04 | RN-11, RN-13 |
| CA-23 | Mensaje de exactamente 500 palabras, resto válido | Enviar | La validación del mensaje pasa y el flujo continúa | P-02 | RN-15 |
| CA-24 | Mensaje de 501 palabras, resto válido | Enviar | «El mensaje no puede superar las 500 palabras» junto al campo mensaje, no llega a "guardando" y se conserva lo escrito | P-02 | RN-15 |
| CA-25 | Un campo mostrando un error tras una validación fallida | Empezar a corregir ese campo | El mensaje de error de ese campo desaparece | P-02 | RN-16 |
| CA-26 | Formulario con errores en varios campos | Enviar | Se muestran todos los errores a la vez y el foco salta al primer campo con error, en el orden del formulario | P-02 | RN-17 |
| CA-27 | Consentimiento sin marcar como único error | Enviar | Error junto a la casilla y el foco va a la casilla | P-02 | RN-07, RN-17 |
| CA-28 | Todos los campos obligatorios vacíos | Enviar | Cada campo muestra su mensaje específico: «Ingresa tu nombre completo», «Ingresa tu correo electrónico», «Ingresa tu número de teléfono» y «Selecciona un programa» | P-02 | RN-01, RN-02, RN-03, RN-04 |
| CA-29 | Correo y teléfono con formato inválido (no vacíos) | Enviar | Se muestran «Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com» y «Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones», y no los mensajes de campo vacío | P-02 | RN-02, RN-03 |
| CA-30 | Consentimiento sin marcar | Enviar | Junto a la casilla se muestra «Debes aceptar la Política de Privacidad para continuar» | P-02 | RN-07 |
| CA-31 | Se escribe un mensaje largo en el campo mensaje | Observar el campo mientras se escribe | No hay contador de palabras visible; el límite se comprueba solo al enviar | P-02 | RN-15 |
| CA-32 | Landing abierta | Observar el hero | Nombre y logotipo, título, descripción de la formación, recurso visual y CTA "Solicita información" | P-05 | RN-L07 |
| CA-33 | Landing abierta | Observar la sección de programas | Exactamente tres tarjetas con las etiquetas acordadas | P-05 | RN-C01, RN-L01 |
| CA-34 | Landing abierta | Revisar cada tarjeta | Cada una con descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información" | P-05 | RN-L02 |
| CA-35 | Landing abierta | Observar los beneficios | Sección de beneficios institucionales con información del sitio oficial y cifras citadas con su fuente | P-05 | RN-C02, RN-C04 |
| CA-36 | Landing abierta | Observar el final | CTA final "¿Listo para impulsar tu futuro en tecnología?" con "Quiero más información" | P-05 | RN-L08 |
| CA-37 | Landing abierta | Activar "Solicita información" del hero | Navega al formulario con el selector vacío | P-06 | RN-C03, RN-L04 |
| CA-38 | Landing abierta | Activar "Solicitar información" de "Data Science" | Navega al formulario con "Data Science" preseleccionado | P-06 | RN-C03, RN-14, RN-L03 |
| CA-39 | Landing abierta | Activar "Quiero más información" | Navega a la misma página de formulario que los demás puntos de entrada | P-06 | RN-C03 |
| CA-40 | Página del formulario abierta | Activar el enlace de vuelta | Regresa a la landing sin perder el contenido de la oferta | P-06 | RN-L06 |
| CA-41 | Un contenido académico no está publicado | Revisar la tarjeta | Muestra una nota de contenido pendiente y no contiene texto inventado | P-05 | RN-C02, RN-L05 |
| CA-42 | Landing abierta | Buscar autenticación, administración o enlaces a precios y fechas | La landing no muestra inicio de sesión de interesados ni administración de programas, ni publicación de precios o fechas no confirmadas; no enlaza al acceso de ventas, que se abre por una dirección propia | P-05 | RN-C01, RN-C04 |
| CA-43 | Landing abierta | Revisar textos de beneficios y programas | No hay promesas de resultados, empleabilidad ni condiciones de admisión; las cifras se atribuyen a la institución | P-05 | RN-C04 |
| CA-44 | Formulario válido y el guardado fallando | Enviar | Error visible junto al botón, el formulario conserva lo escrito, no aparece el toast y no se envía ningún correo | P-01, P-03, P-04 | RN-19 |
| CA-45 | Formulario válido y guardado confirmado | Enviar y consultar la lista de ventas con sesión de rol «ventas» | La solicitud existe con estado «nueva» y los cinco campos enviados | P-01 | RN-10 |
| CA-46 | Formulario válido, guardado correcto y el servicio de correo con error | Enviar | La solicitud queda guardada y visible para ventas aunque ningún correo llegue | P-04 | RN-10, RN-13 |
| CA-47 | Formulario válido y el guardado todavía sin respuesta | Observar el toast | El toast no aparece hasta la confirmación del servidor | P-03 | RN-09 |
| CA-48 | Formulario válido y el guardado fallando | Enviar | Junto al botón aparece «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» y se conserva lo escrito | P-03 | RN-19 |
| CA-49 | Formulario válido y el servidor sin responder | Esperar 10 segundos | Se muestra el error de guardado y no el toast | P-03 | RN-19 |
| CA-50 | Solicitud que incumple RN-01 a RN-07 o RN-15 y llega al servidor | Enviar | El servidor la rechaza, no se guarda, no se envían correos y el interesado ve el mismo error de guardado | P-02, P-03 | RN-20 |
| CA-51 | Formulario válido y guardado confirmado | Consultar la solicitud guardada | Queda la constancia del consentimiento con su fecha | P-01 | RN-22 |
| CA-52 | Dos envíos con los mismos datos | Enviar dos veces y consultar la lista de ventas | Dos filas separadas; no se detectan duplicados | P-01 | RN-21 |
| CA-53 | Guardado correcto y un correo fallando tras su reintento | Enviar | La solicitud sigue guardada y visible, el fallo queda en el registro del servidor y el interesado no ve error | P-04 | RN-13 |
| CA-54 | Clave de Resend configurada, guardado correcto y el envío de un correo (confirmación o aviso) fallando en el primer intento. | Enviar un formulario válido. | El servidor reintenta ese correo exactamente una vez, de inmediato; si el reintento se completa, el correo se entrega; si también falla, el fallo queda en el registro del servidor y no hay un segundo reintento; el interesado no ve error, ve el toast y el formulario limpio, y la solicitud sigue guardada y visible para ventas. | P-04 | RN-13 |
| CA-V01 a CA-V21 | Acceso y lista de ventas | Ver `spec-ventas-lista-solicitudes` | Sin sesión no hay datos; credenciales inválidas con error; la lista muestra las solicitudes con fecha, nombre, correo, teléfono, programa, mensaje completo y estado; una recién guardada es «nueva»; marcar «atendida» y devolver a «nueva» persiste tras recargar; si falla marcar o cargar hay error; nuevas primero y filtro por estado; la sesión vence; sin enlace en la landing; duplicados en filas separadas; no hay asignación, notas ni métricas; la sesión vence a las 8 horas y vuelve a la página; mensaje único de inicio de sesión fallido sin bloqueo por intentos; la lista solo cambia con «Actualizar»; en un marcado simultáneo gana el último cambio; CA-V20: con sesión de rol «ventas» y ninguna solicitud guardada, o un filtro sin resultados, al abrir la lista o aplicar el filtro se informa que no hay solicitudes y se muestra una lista vacía, sin error; CA-V21: una cuenta válida que no tiene rol «ventas» no accede a la lista y ve el mismo mensaje, «Correo o contraseña incorrectos» | P-07, P-08, P-09, P-10 | RN-V01 a RN-V12 |

**Límites numéricos y escenarios de Resend en los criterios.** Los criterios CA-06 a CA-11 cubren el límite del teléfono: 9 y 10 válidos; 8 y 11 inválidos; caracteres no numéricos inválidos y sin normalizar. Los criterios CA-23 y CA-24 cubren el límite de 500 palabras del mensaje. Los criterios CA-15, CA-16, CA-17, CA-20, CA-21, CA-22 y CA-46 cubren los escenarios de Resend: envío correcto de los dos correos, sin clave, fallo de la confirmación, fallo del aviso, independencia entre ambos correos y que el toast y la limpieza no esperen a los correos. Los criterios de retención no se redactan hasta que la estudiante decida el plazo; el procedimiento manual de eliminación ocurre fuera del producto y no tiene criterio en pantalla.

**Nota sobre CA-15.** CA-15 depende de un efecto externo al navegador: su evidencia es la recepción de los dos correos —la confirmación por el interesado y el aviso por el equipo de ventas—, no una comprobación en pantalla. Por eso los correos son un PLUS opcional y no un criterio bloqueante del recorrido.

**Nota sobre CA-01 y CA-04.** Su resultado incluye el enlace a la Política de Privacidad y la duración de 2 segundos del toast, que el caso de uso aprobado fija como criterios observables (17 y 18) y que la especificación no recoge como criterio propio.

## 19. Relación entre casos, procesos, reglas y criterios

Esta matriz usa solo identificadores definidos en los apartados 11, 12 y 18.

| caso de uso | proceso | reglas | datos o estados relevantes | criterios de aceptación | especificación fuente |
|---|---|---|---|---|---|
| `uc-solicitud-informacion-interesado` | P-01 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09, RN-10, RN-11, RN-12, RN-13, RN-14, RN-15, RN-16, RN-17, RN-18, RN-19, RN-21, RN-22, RN-C01 | Los cinco campos, consentimiento y su constancia, programa preseleccionado, estado "guardando" con botón, campos y casilla bloqueados, estado de la solicitud «nueva» | CA-01, CA-02, CA-03, CA-14, CA-19, CA-22, CA-44, CA-45, CA-51, CA-52 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-02 | RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-10, RN-14, RN-15, RN-16, RN-17, RN-18, RN-20, RN-C01 | Campos completos, formato de correo, 9 o 10 dígitos, programa de la lista, casilla marcada, mensaje de hasta 500 palabras; estado "error de validación" con foco y desaparición del error | CA-06, CA-07, CA-08, CA-09, CA-10, CA-11, CA-12, CA-13, CA-18, CA-23, CA-24, CA-25, CA-26, CA-27, CA-28, CA-29, CA-30, CA-31 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-03 | RN-08, RN-09, RN-10, RN-11, RN-19, RN-20 | Estados "envío exitoso" y "error de guardado"; toast de 2 segundos; campos y consentimiento limpiados; validación en el servidor | CA-04, CA-05, CA-14, CA-22, CA-44, CA-47, CA-48, CA-49, CA-50 | `spec-formulario-solicitud-informacion` |
| `uc-solicitud-informacion-interesado` | P-04 | RN-02, RN-10, RN-11, RN-12, RN-13, RN-19 | Clave de Resend presente o ausente; dos correos independientes enviados tras guardar con fallo silencioso | CA-15, CA-16, CA-17, CA-20, CA-21, CA-22, CA-44, CA-46, CA-53, CA-54 | `spec-formulario-solicitud-informacion` |
| `uc-landing-oferta-academica` | P-05 | RN-C01, RN-C02, RN-C03, RN-C04, RN-L01, RN-L02, RN-L03, RN-L04, RN-L05, RN-L07, RN-L08 | Hero, tres tarjetas, beneficios, CTA final; contenido publicado o pendiente | CA-32, CA-33, CA-34, CA-35, CA-36, CA-41, CA-42, CA-43 | `spec-landing-oferta-academica` |
| `uc-landing-oferta-academica` | P-06 | RN-C03, RN-14, RN-L03, RN-L04, RN-L06 | Programa de origen; selector preseleccionado o vacío | CA-37, CA-38, CA-39, CA-40 | `spec-landing-oferta-academica` |
| `uc-asesora-atiende-solicitud-lista` | P-07 a P-10 | RN-V01, RN-V02, RN-V03, RN-V04, RN-V05, RN-V06, RN-V07, RN-V08, RN-V09, RN-V10, RN-V11, RN-V12 | Estado de la solicitud (reversible), sesión de rol «ventas» de 8 horas, lista, filtro y actualización manual, retención | CA-V01 a CA-V21 | `spec-ventas-lista-solicitudes` (aprobada) |
| `uc-atencion-solicitud-nueva-asesora` — **reemplazado** (`superseded`) | Sin proceso | Sin reglas | Reemplazado de forma reducida por `uc-asesora-atiende-solicitud-lista` | Sin criterios | Sin especificación vigente |
| `uc-metricas-captacion-vivo` — **fuera de alcance de la v1** | Sin proceso en la v1 | Sin reglas en la v1 | Requeriría un rol de supervisor y agregación de datos | Sin criterios evaluables en la v1 | Sin especificación vigente: el caso está `superseded` |

Las dos últimas filas se incluyen solo para dejar explícito el límite: el caso reemplazado y el de métricas no tienen procesos, reglas ni criterios evaluables en esta versión. El caso y la especificación de ventas fueron aprobados el 2026-12-04; sus identificadores, propuestos por el builder, quedaron aprobados con ellos.

## 20. Cambios respecto de la primera entrega

| Qué cambió | Cómo se describía antes | Decisión actual | Por qué cambió | Documentos afectados |
|---|---|---|---|---|
| Número de casos | Tres casos: A, B y C | Tres casos: landing, formulario y asesora de ventas (reducido); el B original y C en `superseded` | El 2026-12-04 el backend y la persistencia entran en la v1 (D1 a D3); B vuelve reducido, C sigue fuera | `uc-atencion-solicitud-nueva-asesora`, `uc-metricas-captacion-vivo`, `uc-asesora-atiende-solicitud-lista`, ambas especificaciones |
| Campos del formulario | Ocho campos: nombre, correo, WhatsApp, programa, comentario, ciudad, nivel educativo y "cómo nos conociste" | Cinco campos: nombre completo, correo, teléfono, programa y mensaje; más consentimiento | El PDF define cinco campos y el resto no aportaba a la v1 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Confirmación al interesado | Correo real de confirmación más WhatsApp al interesado | Toast con la confirmación del servidor tras guardar, y Resend PLUS opcional enviado por el servidor | La confirmación en pantalla depende del guardado (D4); Resend no puede condicionar el recorrido (D5) | Ambas especificaciones |
| Aviso al equipo | Aviso por correo y WhatsApp al equipo de ventas al entrar una solicitud | Un correo de aviso aparte al equipo de ventas por Resend, como PLUS opcional con fallo silencioso; sin WhatsApp. Entre el 2026-11-12 y el 2026-12-02 se había excluido todo aviso interno | La estudiante lo recuperó el 2026-12-02 en forma de correo opcional: no exige backend propio ni persistir datos; WhatsApp exigiría un servicio externo nuevo. La dirección de destino es hoy un valor de prueba | Caso B, `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Fallo de los correos | Sin reintento definido | Fallo silencioso; los dos correos son independientes y se envían tras guardar; reintento una sola vez y, si falla, el fallo queda en el registro del servidor | La solicitud queda guardada, por lo que el aviso ya no se pierde (D5) | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Límite del mensaje | El mensaje no se validaba por contenido ni longitud | Límite de 500 palabras, comprobado solo al enviar, sin contador visible; con 500 es válido, con 501 inválido y vacío válido | Decisión de la estudiante del 2026-12-02 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Duración del aviso en pantalla | Duración pendiente de decidir | El toast permanece visible 2 segundos | Decisión de la estudiante del 2026-12-02 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Política de Privacidad | Pregunta abierta: si se enlazaba | El formulario muestra un enlace a la Política de Privacidad; el destino sigue pendiente y no se crea una tercera página | Decisión de la estudiante del 2026-12-02 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Bloqueo durante el envío | En "enviando" se bloqueaba el botón | Se bloquean el botón, los cinco campos y la casilla de consentimiento, con el formulario visible, mientras dura el guardado | Decisión de la estudiante del 2026-12-03: evita que los datos cambien durante el envío | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Errores y foco | Mensajes junto a cada campo, sin foco definido y con textos propuestos | Todos los errores a la vez, foco en el primer campo con error (a la casilla si es el único), el error desaparece al empezar a corregir, mensajes específicos por campo vacío y textos aprobados; el teléfono no se limpia ni normaliza | Decisiones de la estudiante del 2026-12-03 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Registro de la solicitud | Sistema propio con registro y estado «nueva» | Se guarda la solicitud con estado «nueva»; ventas la lista y marca «atendida» | D1 y D3 (2026-12-04) | `uc-solicitud-informacion-interesado`, `uc-asesora-atiende-solicitud-lista`, ambas especificaciones |
| Error de guardado | No existía estado de error de envío | Error visible «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo» junto al botón, formulario con lo escrito, sin toast, espera máxima de 10 segundos | D4 y R6 (2026-12-04) | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Acceso de ventas | Sin autenticación ni roles | Inicio de sesión con cuentas de rol «ventas» creadas por la estudiante, por una dirección propia sin enlace en la landing; sin recuperación automática de contraseña; la sesión vence a las 8 horas y vuelve al inicio de sesión sin perder la página; mensaje único de inicio de sesión fallido y sin bloqueo por intentos en la v1 | D2, R1, R2, R3, R12 y R13 (2026-12-04) | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` |
| Retención y eliminación | Nada se conservaba | Solo datos de prueba; retención pendiente de validación legal y obligatoria antes de datos reales; eliminar o anonimizar tras atender; eliminación por titular manual fuera del producto; constancia del consentimiento con fecha; revisión legal del texto ampliado requisito antes de datos reales | D6, R10 y R11 (2026-12-04) | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` |
| Confirmación en pantalla | Pantalla de confirmación aparte | Aviso breve en la misma página y limpieza del formulario | Mantiene el recorrido en un solo lugar y permite repetir el envío | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Texto de consentimiento LOPDP | Mencionaba WhatsApp, ciudad, nivel educativo y "cómo nos conociste" | Menciona nombre, correo, teléfono, programa y mensaje; se propone ampliarlo para avisar del almacenamiento (por confirmar) | Regularización a los cinco campos reales; el texto anterior describía datos que ya no se piden. La ampliación responde a R10 | `uc-solicitud-informacion-interesado`, `spec-formulario-solicitud-informacion` |
| Lista de ventas, duplicados y validación | Sin definir | Lista con campos y filtro por estado, estado reversible, duplicados aceptados y validación del servidor | R4, R5, R8 y R9 (2026-12-04, ronda 2) | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes`, `spec-formulario-solicitud-informacion` |
| Actualización de la lista y marcado simultáneo | Sin definir | La lista se carga al abrir y se actualiza con el botón «Actualizar», sin actualización automática ni en vivo; en un marcado simultáneo gana el último cambio, sin aviso ni bloqueo | R14 y R15 (2026-12-04, ronda 3) | `uc-asesora-atiende-solicitud-lista`, `spec-ventas-lista-solicitudes` |
| Pantallas del producto | Tres: formulario, bandeja y panel de métricas | Tres: landing, formulario y acceso/lista de ventas | El panel de métricas queda fuera; la lista de ventas es la versión reducida de la bandeja | Este documento, ambas especificaciones |
| Precio, duración y fechas | No se publicaban en la v1 | Se mantiene la exclusión y la pregunta abierta | Siguen sin confirmación para publicación | `spec-landing-oferta-academica` |
| Existencia del entregable de la Fase 1 | Los apartados de estado anunciaban `docs/entregas/fase-01.md` como entregado | El archivo no existía; se reconstruyó el 2026-11-12 | La carpeta `entregas/` no existía y el documento nunca se redactó | `docs/entregas/fase-01.md`, `docs/proceso.md` |

**Naturaleza de los cambios.** Son correcciones de redacción la regularización del texto de consentimiento y el registro de que la Fase 1 no existía; son precisiones de reglas el límite de 9 o 10 dígitos del teléfono, la definición de los escenarios de Resend, la distinción entre estados temporales y estados del producto, el toast de 2 segundos, el bloqueo del botón, los campos y la casilla durante el guardado, y el foco, la desaparición del error al corregir y los textos de error aprobados; son modificaciones de alcance anteriores el paso de tres casos a dos, el paso de ocho campos a cinco, el aviso en la misma página en lugar de una pantalla aparte, el límite de 500 palabras y el enlace a la Política de Privacidad. Son modificaciones de alcance del 2026-12-04 (D1 a D6) el guardado de las solicitudes en lugar del envío simulado, el acceso de ventas con cuentas de rol «ventas», la lista con estados «nueva» y «atendida», el error visible de guardado, el envío de los correos desde el servidor tras guardar y la retención de datos de prueba. Son precisiones de la segunda ronda (R1 a R11) el acceso por dirección propia, las cuentas creadas por la estudiante, la sesión que vence, el estado reversible, los campos y el filtro de la lista, el texto y los 10 segundos del error de guardado, la regla de no enviar correos sin guardado, los duplicados aceptados, la validación del servidor, la constancia del consentimiento y la eliminación manual por titular; superan la ausencia de persistencia, el envío simulado y la exclusión de la bandeja y de la autenticación. Son precisiones de la tercera ronda (R12 a R15) el vencimiento de la sesión a las 8 horas, el mensaje único de inicio de sesión fallido sin bloqueo por intentos en la v1, la actualización manual de la lista y el criterio de que gana el último cambio en un marcado simultáneo; resuelven los cuatro «por definir» de la versión 3.1.

<!-- AHK-LEARNING-CHECKPOINT: F2-SINTESIS documento acumulativo preparado el 2026-11-12 y actualizado el 2026-12-04 (v3.2); revisión de la estudiante pendiente -->
