# Guía de estudio para la evaluación oral del MVP

> Esta guía es solo material de estudio. No es una especificación aprobada ni reemplaza a los documentos de `docs/specs`, `docs/use-cases` o `docs/entregas`. Todo lo que dice aquí se verificó leyendo el código y probando la app; si el código cambia, hay que releer el archivo, no fiarse de esta guía.

## 1. Cómo es la evaluación

El profesor hace 3 o 4 preguntas sobre lo que se ve en pantalla. Yo muestro el código y explico con mis palabras. La rúbrica tiene 4 criterios de 25 puntos cada uno:

1. **Pantalla y código**: dado un elemento que me señalan, digo qué componente lo dibuja y en qué fragmento está.
2. **Explicar una acción**: acción del usuario, función que se ejecuta, cambio visible.
3. **Seguir un dato**: de dónde viene, dónde se guarda y cómo llega al componente.
4. **Explicar una regla o predecir un resultado**: qué condición del código hace que algo se acepte, se rechace o se cancele.

Los datos de prueba valen si digo que son de prueba y explico de dónde salen. No se necesita backend.

## 2. Resumen del proyecto y del MVP

Coding Bootcamps ESPOL: una página con tres programas de formación. Desde cada programa se puede ir a un formulario para solicitar información.

Lo que hace el MVP:

- Pantalla de inicio con tres tarjetas de programas (`/`).
- Formulario "Solicitar información" (`/solicitud`) con validación en pantalla y un mensaje de confirmación.
- Página "no encontrada" para cualquier otra ruta.

Lo que **a propósito no hace** (fuera del alcance del MVP):

- No hay API ni backend: el formulario no envía nada a ningún sitio.
- No se guarda nada: ni base de datos, ni `localStorage`. Si recargo la página, se pierde lo escrito.
- No hay pantalla de venta o de pago ni de inscripción.
- No se envían correos (aunque el texto de consentimiento menciona comunicaciones, en el MVP no sale ninguno).

## 3. Mapa de archivos

| Archivo | Qué hace | Qué señalar |
|---|---|---|
| `src/main.tsx` | Punto de entrada. Monta React en la página y envuelve todo con `MantineProvider` (estilos de Mantine) y `BrowserRouter` (rutas). | `createRoot(...).render(...)` |
| `src/App.tsx` | Tabla de rutas: `/` muestra `LandingPage`, `/solicitud` muestra `RequestInformationPage`, cualquier otra (`*`) muestra `NotFoundPage`. | Componente `App` y sus tres `<Route>` |
| `src/data/programs.ts` | Datos locales de prueba: la lista `PROGRAMS` (slug, label, officialName) de los tres programas. También `PROGRAM_SLUGS` y la función `findProgramSlug`. | `PROGRAMS`, `findProgramSlug` |
| `src/components/ProgramCard.tsx` | Dibuja UNA tarjeta de programa: el nombre oficial y el botón "Solicitar información" que lleva a `/solicitud?programa=<slug>`. | Componente `ProgramCard`, el `<Button component={Link} to=...>` |
| `src/pages/LandingPage.tsx` | Pantalla de inicio: el título y la cuadrícula de tarjetas. Repite `ProgramCard` una vez por cada elemento de `PROGRAMS`. | `PROGRAMS.map(...)` dentro de `LandingPage` |
| `src/pages/RequestInformationPage.tsx` | Pantalla del formulario: campos, validación, errores, confirmación y limpieza. | `RequestInformationPage`, `useForm(...)`, `handleValid`, `handleInvalid`, `<form onSubmit=...>` |
| `src/pages/NotFoundPage.tsx` | Mensaje "Página no encontrada" con enlace para volver al inicio. | Componente `NotFoundPage` |
| `src/features/info-request/schema.ts` | Las reglas del formulario con Zod (`infoRequestSchema`), los textos de error (`MESSAGES`), el tipo `InfoRequestValues` y `FIELD_ORDER` (orden de los campos). | `infoRequestSchema`, `MESSAGES`, `FIELD_ORDER` |

Dentro de `RequestInformationPage.tsx`, para señalar elementos de la pantalla:

- Campo "Nombre completo", "Correo", "Teléfono": los tres `<TextInput>`.
- "Programa de interés": el `<Select>`; sus opciones vienen de `PROGRAM_OPTIONS`, que se arma con `PROGRAMS.map`.
- "Mensaje (opcional)" y su contador `n/500`: el `<Textarea>`, con `description` y el estado `messageLength`.
- Casilla de consentimiento: el `<Checkbox>`, cuyo texto es la constante `CONSENT_LABEL`.
- Mensaje verde de confirmación: el `<Alert>` que solo aparece si `confirmationVisible` es verdadero; su texto es `CONFIRMATION_TEXT`.

## 4. Flujo de los datos

**Origen de los programas.** `src/data/programs.ts` es una lista local escrita a mano: son datos de prueba (no vienen de ninguna API ni base de datos). De esa única lista salen tres cosas:

1. Las tarjetas: `LandingPage` recorre `PROGRAMS` y pasa cada programa a `ProgramCard` como prop `program`.
2. Las opciones del Select: `PROGRAM_OPTIONS` en `RequestInformationPage` se arma con `PROGRAMS.map` (`value` = slug, `label` = label).
3. La validación: `PROGRAM_SLUGS` se usa en `schema.ts` en `z.enum(PROGRAM_SLUGS, ...)`, así que solo se acepta como programa uno de esos tres slugs.

**El parámetro `?programa=`.** Al pulsar el botón de una tarjeta, el navegador va a `/solicitud?programa=data-science` (por ejemplo). En `RequestInformationPage`, `useSearchParams` lee la URL y `findProgramSlug(searchParams.get('programa'))` devuelve el slug si es uno de los tres, o `null` si no existe o no viene. Ese resultado (`preselectedProgram`) se usa en `initialValues` de `useForm`, así que el Select aparece ya con el programa elegido.

**Dónde viven los valores del formulario.** Solo en memoria, dentro de `useForm`. No se envían ni se guardan. Si recargo la página o salgo y vuelvo, el formulario empieza vacío (o con el programa de la URL).

**Contador del mensaje.** `onValuesChange` en `useForm` actualiza el estado `messageLength` con el largo del mensaje, y ese número se muestra en `description` del Textarea.

## 5. Flujos de acciones paso a paso

### 5.1 Clic en el botón de una tarjeta

1. Hago clic en "Solicitar información" de una tarjeta (botón en `ProgramCard`).
2. Es un `Link` de react-router con `to={`/solicitud?programa=${program.slug}`}`: cambia la URL sin recargar la página.
3. `App` ve la ruta `/solicitud` y dibuja `RequestInformationPage`.
4. `findProgramSlug` convierte el valor de la URL en un slug válido y `initialValues` lo pone en el campo `programa`.
5. Cambio visible: se abre el formulario con ese programa ya seleccionado.

### 5.2 Validación al salir de un campo (blur) y al cambiar

- En `useForm` está `validateInputOnBlur: true`: al salir de cualquier campo se valida con el schema de Zod, y si falla se muestra el mensaje de `MESSAGES` bajo ese campo.
- Además, `validateInputOnChange: ['programa', 'consentimiento']`: el Select y la casilla también se validan en el momento en que cambian, no solo al salir. Por eso, si desmarco el consentimiento, el error aparece de inmediato.
- Como ejemplo, escribo `abc` en el correo y salgo del campo: aparece "Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com", que es `MESSAGES.emailInvalid`, aplicado por el `.regex(EMAIL_PATTERN, ...)` del campo `correo`.

### 5.3 Envío válido (`handleValid`)

1. Pulso "Enviar solicitud" (`<Button type="submit">`).
2. El `<form>` ejecuta `form.onSubmit(handleValid, handleInvalid)`, que valida todo el formulario.
3. Si todo es válido, se ejecuta `handleValid`: pone los valores vacíos (`EMPTY_VALUES`), reinicia dirty/touched, borra los errores (`clearErrors`) y pone `confirmationVisible` en `true`.
4. Cambio visible: el formulario se vacía, sin errores, y aparece el mensaje verde de confirmación.
5. Un `useEffect` con `setTimeout` lo oculta pasados `CONFIRMATION_VISIBLE_MS` (2000 ms = 2 segundos).
6. No se envía nada: el comentario del código lo dice ("nada se envía ni se guarda").

### 5.4 Envío inválido (`handleInvalid`)

1. Pulso "Enviar solicitud" con algún campo mal.
2. `form.onSubmit` llama a `handleInvalid(errors)` en vez de `handleValid`.
3. `handleInvalid` busca en `FIELD_ORDER` el primer campo que tiene error, e intenta ponerle el foco con `form.getInputNode(firstInvalid)?.focus()`. También oculta la confirmación (`setConfirmationVisible(false)`).
4. Cambio visible: se muestran los errores bajo los campos y el cursor va al primer campo con error, en el orden de `FIELD_ORDER` (nombre, correo, teléfono, programa, mensaje, consentimiento).
5. No sale el mensaje de confirmación y no se borra nada de lo escrito.

### 5.5 Consentimiento sin marcar

La regla está en `schema.ts`, campo `consentimiento`: `z.boolean().refine((value) => value === true, ...)`. Si la casilla está sin marcar, el valor es `false`, la regla falla y se muestra `MESSAGES.consentRequired`: "Debes aceptar la Política de Privacidad para continuar". El formulario no se acepta aunque todo lo demás esté bien. Esto lo vi funcionando: al desmarcar la casilla, el error aparece al instante.

## 6. Respuestas modelo (primera persona)

**Pregunta 1 (pantalla y código): "¿Qué componente dibuja esta tarjeta y dónde está?"**
"Esta tarjeta la dibuja el componente `ProgramCard`, en `src/components/ProgramCard.tsx`. Se repite tres veces porque en `LandingPage.tsx` hago `PROGRAMS.map(...)` y por cada programa pinto un `ProgramCard`. El título de la tarjeta es `program.officialName` y el botón es el `Button` que usa `Link`."

**Pregunta 2 (acción): "¿Qué pasa cuando hago clic en 'Enviar solicitud'?"**
"El botón es de tipo submit, así que se dispara el `onSubmit` del formulario, que es `form.onSubmit(handleValid, handleInvalid)`. Mantine valida todo con el schema de Zod. Si todo está bien, corre `handleValid`: vacía el formulario, borra los errores y muestra el mensaje verde, que se oculta solo a los 2 segundos. Si algo está mal, corre `handleInvalid`: los errores se quedan visibles y pongo el foco en el primer campo con error."

**Pregunta 3 (datos): "¿De dónde sale el programa que aparece seleccionado?"**
"Viene de la URL. La tarjeta me lleva a `/solicitud?programa=<slug>`. En `RequestInformationPage` leo ese parámetro con `useSearchParams` y lo reviso con `findProgramSlug`, que solo devuelve el slug si está en la lista de `programs.ts`. Ese valor lo uso en `initialValues` de `useForm`. La lista de programas es un archivo local de datos de prueba que escribí a mano; no viene de una API. Lo que escribo en el formulario queda solo en memoria en `useForm`, no se guarda."

**Pregunta 4 (regla): "¿Por qué rechaza este formulario / este teléfono / esta casilla?"**
"Las reglas están en `schema.ts`, en `infoRequestSchema`. Por ejemplo, el teléfono usa `.regex(/^\d{9,10}$/)`: solo dígitos y entre 9 y 10. Si no se cumple, muestra `MESSAGES.phoneInvalid`. El consentimiento tiene un `refine` que exige que el valor sea `true`; si está sin marcar, el formulario se rechaza con 'Debes aceptar la Política de Privacidad para continuar'."

### Preguntas de predicción

- **"Si desmarco el consentimiento, ¿qué veo?"** Aparece de inmediato el error "Debes aceptar la Política de Privacidad para continuar" bajo la casilla, porque `consentimiento` está en `validateInputOnChange`. Y si envío, el formulario no se acepta.
- **"Si el teléfono tiene 8 dígitos, ¿qué veo?"** Error "Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones" (al salir del campo o al enviar), porque `/^\d{9,10}$/` exige 9 o 10 dígitos. Con 9 o 10 dígitos pasa.
- **"Si quito `.trim()` del nombre, ¿qué cambia?"** Hoy, `z.string().trim().min(1, ...)` recorta los espacios antes de contar, así que un nombre con solo espacios queda vacío y se rechaza con "Ingresa tu nombre completo". Sin `.trim()`, unos espacios contarían como texto y el nombre se aceptaría. Esto es por cómo funciona Zod; no lo probé quitando la línea.
- **"Si cambio `CONFIRMATION_VISIBLE_MS` de 2000 a 5000, ¿qué veo?"** El mensaje verde de confirmación se queda 5 segundos en vez de 2 antes de ocultarse. Es el tiempo del `setTimeout` en el `useEffect` de `confirmationVisible`.
- **"Si el slug de la URL no existe (`?programa=algo`), ¿qué veo?"** `findProgramSlug` devuelve `null`, y el Select aparece vacío con el texto "Selecciona un programa". No sale ningún error al cargar; el error de "Selecciona un programa" aparece si salgo del campo o si intento enviar sin elegir uno. (Probé esto en el navegador.)
- **"Si cambio la condición de la casilla, ¿qué pasaría?"** Depende de qué cambie: la condición está en `refine((value) => value === true)` de `schema.ts`. Si la cambiara para aceptar siempre, el formulario se enviaría sin consentimiento.
- **"Recargo la página después de enviar, ¿qué pasa?"** Nada se guardó, así que todo vuelve al estado inicial.

## 7. Lista de comprobación para la demostración

1. Abrir `/` y señalar las tres tarjetas (`LandingPage` + `ProgramCard`).
2. Elegir un programa: clic en el botón de una tarjeta. Mostrar en la URL `?programa=...` y el Select ya seleccionado.
3. Decir en voz alta que los datos que voy a escribir son ficticios, de prueba, y que los programas vienen de `programs.ts` (local).
4. Llenar el formulario con datos ficticios (por ejemplo, Ana Prueba, ana@prueba.com, 0991234567), dejando el consentimiento marcado.
5. Enviar y mostrar la confirmación verde (que desaparece sola a los 2 segundos) y el formulario vacío.
6. Volver a probar dejando el consentimiento sin marcar: mostrar el error y explicar la regla en `schema.ts` (`consentimiento`).
7. Opcional: probar un teléfono con 8 dígitos o un correo sin `@`, y mostrar el error y el foco en el primer campo con error.
8. Tener abiertos y listos estos archivos: `LandingPage.tsx`, `ProgramCard.tsx`, `programs.ts`, `RequestInformationPage.tsx`, `schema.ts`.
9. Recordar lo que no está en el alcance: sin API, sin guardado, sin correos, sin pantalla de venta.

## 8. Glosario

- **useForm**: función de Mantine que maneja el estado del formulario (valores, errores, validación, envío). Se usa en `RequestInformationPage`.
- **schema**: descripción de las reglas que deben cumplir los datos (campos requeridos, formatos, etc.). Aquí, `infoRequestSchema` en `schema.ts`.
- **Zod**: librería con la que se escribe el schema (`z.string()`, `z.enum(...)`, `.regex(...)`, `.refine(...)`).
- **props**: datos que un componente recibe de su padre. Ejemplo: `LandingPage` le pasa `program` a `ProgramCard`.
- **state (estado)**: dato que el componente recuerda y que, al cambiar, vuelve a dibujar la pantalla. Ejemplos: `messageLength` y `confirmationVisible` (con `useState`).
- **route (ruta)**: asociación entre una dirección y un componente (en `App.tsx`: `/`, `/solicitud`, `*`).
- **query param (parámetro de consulta)**: la parte `?programa=data-science` de la URL. Se lee con `useSearchParams`.
- **slug**: texto corto que identifica un programa en la URL, por ejemplo `data-science`.
