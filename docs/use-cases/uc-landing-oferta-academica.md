---
slug: "uc-landing-oferta-academica"
title: "Visitante consulta la oferta académica y solicita información"
description: "El visitante recorre la landing con el hero, las tres tarjetas de programa, los beneficios institucionales y el CTA final, y llega al formulario con el programa preseleccionado si vino desde una tarjeta."
spec_kind: use-case
status: approved
created_at: "2026-11-12T15:43:14.178Z"
last_updated: "2026-11-13T18:57:09.556Z"
---
## Actor, goal, and trigger

- **Actor principal:** visitante del sitio (persona que llega a la landing sin autenticarse).
- **Objetivo:** conocer la oferta de los tres bootcamps y llegar al formulario de solicitud de información.
- **Disparador:** el visitante abre el sitio.

## Preconditions and main flow

**Condiciones previas**

- El sitio está publicado y accesible desde un navegador.
- La lista de programas es fija: tres programas, sin pantalla de administración.
- El contenido académico de cada tarjeta proviene del sitio oficial https://bootcamps.espol.edu.ec/ y no se inventa.

**Recorrido principal**

1. El visitante abre la landing y ve el hero: nombre y logotipo de Coding Bootcamps ESPOL, título, descripción de la formación en tecnología, recurso visual y CTA "Solicita información".
2. El visitante recorre la sección de programas, con una tarjeta por programa. Cada tarjeta muestra descripción general, qué aprenderás, módulos o tecnologías, habilidades y el botón "Solicitar información".
3. El visitante lee la sección de beneficios institucionales.
4. El visitante llega al CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información".
5. Al activar cualquiera de los cinco puntos de entrada —el CTA del hero, el botón de cada una de las tres tarjetas y el CTA final—, el visitante navega a la página del formulario.
6. Si el visitante entró por el botón "Solicitar información" de una tarjeta, el programa de esa tarjeta llega preseleccionado en el selector del formulario.

## Alternatives, failures, and rules

- **El visitante llega directo a la página del formulario sin pasar por una tarjeta:** el selector de programa queda vacío y el visitante debe elegirlo antes de enviar.
- **Un contenido de programa no está publicado oficialmente:** la tarjeta no lo inventa y lo declara pendiente.
- **Regla:** la lista de programas es fija (tres programas).
- **Regla:** el contenido académico de cada tarjeta proviene del sitio oficial y no se inventa.
- **Regla:** la landing no promete resultados ni condiciones de admisión.
- **Regla:** la landing no tiene autenticación ni pantalla de administración. Desde 2026-12-04 el producto tiene una tercera pantalla de acceso y lista de ventas (D2); si la landing enlaza a ella está por definir y no se asume.
- **Regla:** los cinco puntos de entrada (el CTA del hero, el botón de cada tarjeta y el CTA final) llevan a la misma página de formulario.
- **Regla:** la navegación entre la landing y la página del formulario es explícita y siempre está disponible.
- **Límite:** el envío del formulario, su validación y su confirmación pertenecen al caso "Interesado envía una solicitud de información y recibe confirmación", no a este caso.

## Observable outcome and acceptance criteria

**Resultado observable**

- El visitante puede recorrer la oferta completa de los tres programas en una sola página.
- Cualquiera de los cinco puntos de entrada lo lleva a la página del formulario.
- Si vino desde la tarjeta de un programa, el formulario abre con ese programa preseleccionado.

**Criterios de aceptación**

1. La landing muestra un hero con nombre y logotipo de Coding Bootcamps ESPOL, título, descripción de la formación en tecnología, un recurso visual y el CTA "Solicita información".
2. La sección de programas muestra exactamente tres tarjetas, una por programa.
3. Cada tarjeta incluye descripción general, qué aprenderás, módulos o tecnologías, habilidades y el botón "Solicitar información".
4. La landing incluye una sección de beneficios institucionales.
5. La landing incluye el CTA final "¿Listo para impulsar tu futuro en tecnología?" con el botón "Quiero más información".
6. Los cinco puntos de entrada llevan a la misma página del formulario.
7. Al entrar desde el botón de una tarjeta, el selector de programa del formulario aparece preseleccionado con el programa de esa tarjeta.
8. Al entrar directo a la página del formulario, el selector de programa aparece vacío.
9. La navegación entre la landing y la página del formulario es explícita y está disponible en ambas páginas.
10. La landing no muestra autenticación ni opciones de administración de programas.

## Decisions and open questions

**Confirmado por la estudiante (2026-11-12)**

1. El PDF "Desarrollo de una Landing Page y Formulario de Inscripción para Coding Bootcamps ESPOL" es la fuente de verdad del producto.
2. El producto son dos páginas (landing y página de formulario). El formulario tiene cinco campos más el consentimiento LOPDP. El envío es simulado en el frontend, sin backend ni base de datos. **Superada por D1 (2026-12-04):** el producto son tres pantallas (landing, formulario y acceso/lista de ventas) y la solicitud se guarda.
3. Los casos B (bandeja de asesora) y C (métricas en vivo) quedan fuera del alcance de la v1 y pasan a mejoras futuras.
4. Resend es la vía del correo de confirmación, como PLUS opcional: si no hay clave configurada o el envío falla, el flujo del usuario continúa igual.
5. Los campos del formulario son nombre completo, correo electrónico, número de teléfono, programa de interés (desplegable) y mensaje. Son obligatorios los cuatro primeros; el mensaje es opcional. El consentimiento LOPDP es obligatorio en una casilla no premarcada.
6. El envío pasa por estos estados: con datos, en validación, enviando (botón bloqueado) y luego error de validación o envío exitoso. La simulación dura aproximadamente 1.5 s. Tras el éxito se muestra un toast y se limpian los cinco campos y el consentimiento. No existe estado de error de envío porque no hay backend. **Superado por D1 y D4 (2026-12-04):** existen guardado real y estado de error de guardado; ver `uc-solicitud-informacion-interesado`.
7. La lista de programas es fija, con tres programas y sin pantalla de administración. Las etiquetas visibles son las del PDF: "Full Stack Developer", "Data Science" y "Business Data Analytics / Business Intelligence".
8. El sitio oficial de contenido es https://bootcamps.espol.edu.ec/, cuyos nombres oficiales reales son "Full Stack Development + Applied AI Tools", "Data Science + Applied AI Tools" y "Business Data Analytics + Applied AI Tools".

**Supuesto por validar**

- Se usan las etiquetas del PDF como texto visible y los nombres oficiales del sitio oficial dentro del contenido de cada tarjeta; falta confirmación de la estudiante.

**Preguntas abiertas**

- ¿Se publican en la landing la duración, el precio y las fechas de cohorte de cada programa?
- ¿Se enlaza la Política de Privacidad desde la landing?
