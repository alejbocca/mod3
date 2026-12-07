---
slug: "spec-landing-oferta-academica"
title: "Recorrido del visitante por la oferta académica"
description: "Especificación funcional de la landing de Coding Bootcamps ESPOL: hero, tres tarjetas de programa, beneficios institucionales, CTA final y navegación al formulario con preselección del programa."
spec_kind: spec
status: approved
created_at: "2026-11-12T16:03:27.263Z"
last_updated: "2026-11-13T18:57:04.176Z"
source_use_cases:
  - uc-landing-oferta-academica
related_specs:
  - slug: spec-formulario-solicitud-informacion
    relationship: required-by
---
## Upstream use cases and scope

### Fuente

- Caso de uso origen: `uc-landing-oferta-academica` — "Visitante consulta la oferta académica y solicita información", estado `approved` desde el 2026-11-12, revisión 2026-11-12T15:43:14.178Z.
- Para el envío del formulario y su validación se remite a `spec-formulario-solicitud-informacion`.
- Fuente de contenido académico: https://bootcamps.espol.edu.ec/ (consulta 2026-11-12).

### Alcance

Esta especificación cubre:

- El hero de la landing: nombre y logotipo de Coding Bootcamps ESPOL, título, descripción de la formación en tecnología, recurso visual y CTA "Solicita información".
- La sección de programas con una tarjeta por programa: exactamente tres tarjetas.
- El contenido de cada tarjeta: descripción general, qué aprenderás, módulos o tecnologías, habilidades y botón "Solicitar información".
- La sección de beneficios institucionales.
- El CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información".
- La navegación desde los cinco puntos de entrada —el CTA del hero, los tres botones de las tarjetas de programa y el CTA final— hacia la página del formulario.
- La preselección del programa en el formulario cuando el visitante entra desde el botón de una tarjeta.

### Exclusiones

Quedan fuera de esta especificación:

- Todo lo relativo al formulario: campos, validación, guardado de la solicitud, toast, limpieza y correo de Resend. Se especifica en `spec-formulario-solicitud-informacion`.
- La autenticación, el inicio de sesión y los roles dentro de la landing: el acceso de ventas pertenece a `spec-ventas-lista-solicitudes` (D2, 2026-12-04).
- La administración de programas: la lista es fija y no existe pantalla de administración.
- La publicación de precios, duración o fechas de cohorte mientras no estén confirmadas.
- Las métricas en vivo y el aviso por WhatsApp. La lista de ventas pasa a `spec-ventas-lista-solicitudes` (D3, 2026-12-04).
- Cualquier promesa de empleabilidad, resultados o condiciones de admisión.

### Procesos

#### P-05 Recorrer la oferta académica

- **Identificador:** P-05.
- **Caso relacionado:** `uc-landing-oferta-academica`.
- **Actor:** visitante del sitio (persona que llega sin autenticarse).
- **Inicio / disparador:** el visitante abre la landing.
- **Condiciones previas:**
  - El sitio está publicado y es accesible desde un navegador.
  - La lista de programas es fija: tres programas, sin pantalla de administración.
  - El contenido académico proviene del sitio oficial y no se inventa.
- **Datos de entrada:** ninguno aportado por el visitante; solo su recorrido de lectura.
- **Pasos:**
  1. El visitante abre la landing y ve el hero con nombre y logotipo, título, descripción de la formación en tecnología, recurso visual y CTA "Solicita información". (producto / usuario)
  2. El visitante se desplaza a la sección de programas y encuentra una tarjeta por programa. (usuario)
  3. El visitante lee en cada tarjeta la descripción general, qué aprenderás, los módulos o tecnologías, las habilidades y el botón "Solicitar información". (usuario)
  4. El visitante lee la sección de beneficios institucionales. (usuario)
  5. El visitante llega al CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información". (producto / usuario)
  6. El visitante decide si navega al formulario o sigue leyendo la landing. (usuario)
- **Decisiones:**
  - El visitante puede recorrer la landing en cualquier orden mediante desplazamiento; no hay pasos obligatorios.
  - Si falta un contenido de programa, la tarjeta no lo inventa y lo declara pendiente (RN-L05).
  - La landing no exige autenticación ni ningún dato para recorrerse.
- **Reglas aplicables:** RN-C01, RN-C02, RN-C03, RN-C04, RN-L01, RN-L02, RN-L03, RN-L04, RN-L05, RN-L07, RN-L08.
- **Resultado observable:** el visitante ve la oferta completa de los tres programas en una sola página, con hero, tarjetas, beneficios y CTA final.
- **Fallo o cancelación:** si el recurso visual del hero no carga, el texto del hero y el CTA siguen visibles y utilizables. Si un contenido académico no está publicado, se declara pendiente en lugar de rellenarse con texto inventado. El visitante puede abandonar la página en cualquier momento sin dejar datos.

#### P-06 Llegar al formulario desde la landing

- **Identificador:** P-06.
- **Caso relacionado:** `uc-landing-oferta-academica`; el envío posterior corresponde a `uc-solicitud-informacion-interesado`.
- **Actor:** visitante del sitio.
- **Inicio / disparador:** el visitante activa cualquiera de los cinco puntos de entrada de la landing: el CTA del hero, los tres botones de las tarjetas de programa o el CTA final.
- **Condiciones previas:**
  - La landing muestra el CTA del hero, los botones de las tres tarjetas y el botón del CTA final.
  - Existe una página de formulario publicada.
- **Datos de entrada:** el programa de la tarjeta desde la que se navega, cuando el origen es el botón de una tarjeta.
- **Pasos:**
  1. El visitante activa el CTA del hero, el botón de una tarjeta o el botón del CTA final. (usuario)
  2. El producto navega a la página del formulario; los cinco puntos de entrada (el CTA del hero, los botones de las tres tarjetas y el CTA del cierre) llevan a la misma página. (producto)
  3. Si el origen es el botón de una tarjeta, el producto abre el selector de programa con el programa de esa tarjeta preseleccionado. (producto)
  4. Si el origen es el CTA del hero o el CTA final, el producto abre el selector de programa vacío. (producto)
  5. El visitante continúa en el formulario, que se rige por `spec-formulario-solicitud-informacion`. (usuario)
- **Decisiones:**
  - El programa preseleccionado es un valor inicial, no un valor fijo: el visitante puede cambiarlo en el formulario.
  - La navegación de vuelta a la landing está disponible desde la página del formulario.
- **Reglas aplicables:** RN-C03, RN-14, RN-L03, RN-L04, RN-L06.
- **Resultado observable:** el visitante está en la página del formulario, con el programa preseleccionado si vino de una tarjeta y con el selector vacío si vino del hero o del CTA final.
- **Fallo o cancelación:** si el visitante abandona la navegación, permanece donde estaba y no se envía nada. No existe estado de error de navegación propio de la landing.

## Rules, exclusions, and acceptance criteria

### Reglas compartidas

| ID | Condición | Comportamiento exigido | Motivo |
|---|---|---|---|
| RN-C01 | Se define la oferta de programas en la landing y en el selector del formulario. | La lista es fija y tiene exactamente tres programas con las etiquetas del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence". No existe pantalla de administración de programas. | La v1 no incluye administración y las etiquetas del PDF son el texto visible acordado. |
| RN-C02 | Se redacta el contenido académico de las tarjetas. | Todo el contenido proviene del sitio oficial https://bootcamps.espol.edu.ec/ y no se inventa; lo que no está publicado se declara pendiente. | Evita afirmar datos falsos sobre la oferta. |
| RN-C03 | El visitante activa un punto de entrada de la landing. | El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario. | Un solo destino evita rutas alternativas y mantiene el recorrido simple. |
| RN-C04 | Se redactan textos de beneficios o resultados. | La landing no promete resultados, empleabilidad ni condiciones de admisión; las cifras institucionales se citan solo como declaración de la institución y con su fuente. | Protege a la institución y al visitante de expectativas no comprometidas. |

### Reglas propias de la landing

| ID | Condición | Comportamiento exigido | Motivo |
|---|---|---|---|
| RN-L01 | Se maqueta la sección de programas. | Se muestra exactamente una tarjeta por programa: tres tarjetas en total. | Cada programa debe poder compararse de forma aislada. |
| RN-L02 | Se compone el contenido de cada tarjeta. | Cada tarjeta incluye descripción general, qué aprenderás, módulos o tecnologías, habilidades y el botón "Solicitar información". | El PDF exige esos cinco elementos por programa. |
| RN-L03 | Se preselecciona el programa al llegar desde una tarjeta. | Remite a RN-14 de `spec-formulario-solicitud-informacion`: el selector llega preseleccionado cuando el visitante entra desde la tarjeta de un programa; la regla canónica es RN-14. | Cada regla se escribe una sola vez; RN-14 es la canónica. |
| RN-L04 | El visitante entra directo a la página del formulario. | El selector de programa aparece vacío y el visitante debe elegir uno antes de enviar. | Evita enviar una solicitud con un programa supuesto. |
| RN-L05 | Un contenido de programa no está publicado oficialmente. | La tarjeta no lo inventa y lo declara pendiente. | Coherencia con RN-C02. |
| RN-L06 | El visitante está en la página del formulario. | Existe un enlace explícito de vuelta a la landing, siempre disponible. | La navegación de vuelta debe ser explícita y no depender solo del botón del navegador. |
| RN-L07 | Se compone el hero. | El hero muestra nombre y logotipo de Coding Bootcamps ESPOL, título, descripción de la formación en tecnología, recurso visual y CTA "Solicita información". | Es el primer punto de contacto y debe identificar a la institución. |
| RN-L08 | Se compone el cierre de la página. | El CTA final muestra el texto "¿Listo para impulsar tu futuro en tecnología?" y el botón "Quiero más información". | Cierra el recorrido con una última oportunidad de conversión. |

### Datos necesarios

| Información que se muestra | Dónde aparece | Origen del dato | ¿Incluye datos personales? |
|---|---|---|---|
| Nombre y logotipo de Coding Bootcamps ESPOL | Hero y encabezado. | Identidad institucional del sitio oficial. | No |
| Título y descripción de la formación en tecnología | Hero. | Sitio oficial https://bootcamps.espol.edu.ec/. | No |
| Recurso visual del hero | Hero. | Material gráfico del sitio oficial o sustituto propio. | No |
| Etiqueta visible de cada programa | Tarjeta y selector del formulario. | Etiquetas del PDF (RN-C01). | No |
| Descripción general del programa | Tarjeta. | Sitio oficial. | No |
| Qué aprenderás | Tarjeta. | Sitio oficial. | No |
| Módulos o tecnologías | Tarjeta. | Sitio oficial. | No |
| Habilidades | Tarjeta. | Sitio oficial. | No |
| Beneficios institucionales | Sección de beneficios. | Sitio oficial; cifras citadas como declaración de la institución con su fuente. | No |
| Textos de los CTA | Hero, tarjetas y cierre. | Decisión de producto (ver reglas RN-L07 y RN-L08). | No |

La landing no pide, no muestra ni conserva datos personales. Los únicos datos personales del producto se capturan en la página del formulario; desde D1 (2026-12-04) se guardan con la solicitud y los ve ventas.

### Validaciones y mensajes

| Elemento | Condición que se comprueba | Qué ve el usuario | Puede corregir y reintentar |
|---|---|---|---|
| Contenido de tarjeta | Que no haya texto inventado y que lo no publicado se declare pendiente. | Una nota de contenido pendiente en lugar del texto faltante. | No aplica: es una revisión editorial, no una acción del visitante. |
| Recurso visual del hero | Que la imagen cargue. | Si no carga, el texto del hero y el CTA siguen visibles; no se muestra un mensaje de error al visitante. | No aplica. |
| Enlace de cada CTA | Que el CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— apunten a la misma página del formulario. | Navegación directa al formulario, sin mensajes intermedios. | No aplica. |
| Selector de programa del formulario | Que llegue preseleccionado si el origen fue una tarjeta y vacío si el origen fue el hero o el CTA final. | El selector con el programa de la tarjeta o vacío, según el origen. | Sí: el visitante puede cambiar la selección en el formulario (RN-14, RN-L04). |

La landing no tiene formularios propios ni campos que validar; por lo tanto no muestra mensajes de validación al visitante.

### Estados

| Estado | Cómo se entra | Qué ve el visitante | Qué cambia | Cómo se sale |
|---|---|---|---|---|
| Landing en reposo | Al abrir el sitio. | Hero, tres tarjetas, beneficios y CTA final, con la navegación disponible. | Nada. | Al desplazarse, al activar un CTA o al salir del sitio. |
| Lectura de una tarjeta | Al desplazarse hasta la sección de programas. | El contenido completo de las tres tarjetas. | Nada; el contenido ya está presente. | Al seguir desplazándose o al activar el botón de la tarjeta. |
| Navegación al formulario | Al activar cualquiera de los cinco puntos de entrada —el CTA del hero, los tres botones de las tarjetas de programa o el CTA final—. | La página del formulario, con el programa preseleccionado o el selector vacío según el origen. | Se cambia de página. | Al enviar el formulario o al volver a la landing con el enlace de navegación. |
| Contenido pendiente | Cuando un dato académico no está publicado. | Una nota que declara el contenido pendiente en esa tarjeta. | Se sustituye el texto faltante por la nota, sin inventar contenido. | Al publicarse el contenido oficial y actualizarse la tarjeta. |

### Cálculos

**No aplica.** La landing solo presenta contenido informativo: no hay importes, tasas, descuentos, promedios ni agregados que calcular. Las cifras institucionales que se citan son declaraciones publicadas por la institución y se muestran tal cual, con su fuente.

### Alternativas, errores y recuperación

- **El visitante llega directo a la página del formulario sin pasar por una tarjeta:** el selector de programa queda vacío y el visitante debe elegirlo antes de enviar (RN-L04).
- **Un contenido de programa no está publicado oficialmente:** la tarjeta lo declara pendiente y no lo inventa (RN-L05).
- **El recurso visual del hero no carga:** el texto del hero y el CTA siguen visibles y utilizables; no se bloquea el recorrido.
- **El visitante no encuentra el programa que busca:** los tres programas de la lista fija están siempre visibles; no hay buscador ni filtros en este alcance.
- **El visitante abandona antes de llegar al formulario:** no se envía nada y no queda ningún dato, porque la landing no captura datos personales.
- **El visitante vuelve a la landing desde el formulario:** el enlace de navegación está disponible en ambas páginas y no se pierde contenido ni estado.
- **El visitante quiere información de un programa concreto:** el botón de esa tarjeta lo lleva al formulario con ese programa ya seleccionado.

### Criterios de aceptación

| ID | Condición inicial | Acción | Resultado esperado | Proceso | Reglas |
|---|---|---|---|---|---|
| CA-20 | Landing abierta. | Observar el hero. | Se ven el nombre y el logotipo de Coding Bootcamps ESPOL, un título, una descripción de la formación en tecnología, un recurso visual y el CTA "Solicita información". | P-05 | RN-L07 |
| CA-21 | Landing abierta. | Observar la sección de programas. | Se ven exactamente tres tarjetas, una por programa, con las etiquetas "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence". | P-05 | RN-C01, RN-L01 |
| CA-22 | Landing abierta. | Revisar cada tarjeta. | Cada una incluye descripción general, qué aprenderás, módulos o tecnologías, habilidades y el botón "Solicitar información". | P-05 | RN-L02 |
| CA-23 | Landing abierta. | Observar la sección de beneficios. | Se muestra una sección de beneficios institucionales cuya información proviene del sitio oficial y cuyas cifras se citan con su fuente. | P-05 | RN-C02, RN-C04 |
| CA-24 | Landing abierta. | Observar el final de la página. | Aparece el CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información". | P-05 | RN-L08 |
| CA-25 | Landing abierta. | Activar el CTA del hero "Solicita información". | Se navega a la página del formulario y el selector de programa aparece vacío. | P-06 | RN-C03, RN-L04 |
| CA-26 | Landing abierta. | Activar el botón "Solicitar información" de la tarjeta "Data Science". | Se navega a la página del formulario y el selector aparece preseleccionado con "Data Science". | P-06 | RN-C03, RN-14, RN-L03 |
| CA-27 | Landing abierta. | Activar el botón "Quiero más información" del CTA final. | Se navega a la misma página del formulario que los demás puntos de entrada. | P-06 | RN-C03 |
| CA-28 | Página del formulario abierta. | Activar el enlace de navegación de vuelta. | Se regresa a la landing sin perder el contenido de la oferta. | P-06 | RN-L06 |
| CA-29 | Un contenido académico no está publicado en la fuente oficial. | Revisar la tarjeta correspondiente. | La tarjeta muestra una nota de contenido pendiente y no contiene texto inventado. | P-05 | RN-C02, RN-L05 |
| CA-30 | Landing abierta. | Buscar autenticación, administración de programas o enlaces a precios y fechas. | No existe inicio de sesión, ni pantalla de administración, ni publicación de precios o fechas no confirmadas. | P-05 | RN-C01, RN-C04 |
| CA-31 | Landing abierta. | Revisar los textos de beneficios y de programas. | No hay promesas de resultados, empleabilidad ni condiciones de admisión, y las cifras institucionales aparecen atribuidas a la institución. | P-05 | RN-C04 |

## Decisions and open questions

### Decisiones confirmadas

Todas confirmadas por la estudiante el 2026-11-12.

1. El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto.
2. El producto son dos páginas: landing y página de formulario. **Superada por 2026-12-04:** son tres pantallas, con acceso/lista de ventas.
3. Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera del alcance de la v1. **Superada en parte por D3 (2026-12-04):** B vuelve de forma reducida como `uc-asesora-atiende-solicitud-lista`; C sigue fuera.
4. La lista de programas es fija, con tres programas y sin pantalla de administración; las etiquetas visibles son las del PDF.
5. El contenido académico proviene de https://bootcamps.espol.edu.ec/ y no se inventa; los nombres oficiales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools".
6. El CTA del hero, los tres botones de las tarjetas de programa y el CTA final —cinco puntos de entrada— llevan a la misma página del formulario.
7. La navegación entre las dos páginas es explícita y está disponible en ambas.
8. El caso `uc-landing-oferta-academica` fue aprobado explícitamente en la revisión del 2026-11-12T15:43:14.178Z.
9. Cifras institucionales que se pueden citar como declaración de la institución: "300+ horas", "20+ instructores", Macro Credencial ESPOL, aprendizaje basado en proyectos y Campus Gustavo Galindo.
10. Datos no encontrados en la fuente oficial: fechas de cohorte 2026, duración total en semanas de Business Data Analytics y número de cupos.

### Supuestos por validar

- Se usan las etiquetas del PDF como texto visible de las tarjetas y del selector, y los nombres oficiales del sitio oficial dentro del contenido de cada tarjeta; falta confirmación de la estudiante.
- Se asume que los textos "Solicita información", "Solicitar información" y "Quiero más información" se mantienen literalmente como en el PDF y en el caso de uso.
- Se asume que el recurso visual del hero puede ser una imagen del sitio oficial o una pieza propia mientras no haya material definido.
- Se asume que la landing es una sola página con secciones y no una página por programa.

### Preguntas abiertas

- ¿Se publican en la landing la duración, el precio y las fechas de cohorte de cada programa?
- ¿Se enlaza la Política de Privacidad desde la landing?
- ¿La landing debe mostrar el correo de contacto o algún canal de atención además del formulario?
- ¿Se requiere un aviso de cookies o de tratamiento de datos en la landing?
- ¿El contenido de cada tarjeta necesita un enlace al brochure oficial de cada programa?