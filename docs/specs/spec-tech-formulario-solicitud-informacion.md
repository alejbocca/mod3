---
slug: "spec-tech-formulario-solicitud-informacion"
title: "Especificación técnica — Formulario de solicitud de información"
description: "Diseño técnico del formulario: schema Zod, Mantine Form con schemaResolver, envío simulado, mutación silenciosa del correo y límites de evidencia."
spec_kind: spec-tech
status: needs-reconciliation
created_at: "2026-11-13T21:15:50.791Z"
last_updated: "2026-12-04T20:37:34.312Z"
source_spec: spec-formulario-solicitud-informacion
---
# Especificación técnica — Formulario de solicitud de información

## Fuente y evidencia actual

- **Especificación funcional de origen:** `spec-formulario-solicitud-informacion` (estado `approved`).
- **Caso de uso de origen:** `uc-solicitud-informacion-interesado` (estado `approved`).
- **Procesos cubiertos:** P-01 enviar una solicitud, P-02 validar el formulario, P-03 confirmar y limpiar, P-04 correo de confirmación (PLUS opcional).
- **Reglas cubiertas:** RN-01 a RN-14 y RN-C01.
- **Criterios de aceptación cubiertos:** CA-01 a CA-19.
- **Estado real de la base:** `src/` sigue siendo la plantilla de Vite + React 19.2.8 + TypeScript. No hay dependencias instaladas de React Router, TanStack Query, Zustand, Zod ni Mantine. Esta especificación es un plan, no una implementación.
- **Documentación consultada (Context7, 2026-11-13):** TanStack Query `/tanstack/query` (useQuery, useMutation, invalidateQueries), Zod `/colinhacks/zod` (schema, safeParse, z.infer), Mantine `/mantinedev/mantine` (schemaResolver con Zod v4, Modal), Zustand `/pmndrs/zustand` (create y selectores). Versiones del índice inferiores a las fijadas por la cohorte; ver "Riesgos".

## Límites, contratos y diseño

### Frontera de la página

- Ruta: `/solicitud`. Componente `SolicitudPage`.
- Lee el parámetro de consulta `programa` y lo usa **solo** como valor inicial del formulario (RN-14, RN-L04).
- No persiste nada: al recargar, el formulario vuelve vacío salvo el programa que venga en la URL (RN-10).

### Responsabilidad del estado (quién administra cada dato)

| Dato | Propietario | Por qué |
|---|---|---|
| Los cinco valores del formulario y el consentimiento | Mantine Form (`useForm`) | Son valores de formulario con errores por campo; no son estado remoto ni compartido. |
| Errores de validación | Mantine Form, alimentado por el schema Zod | `schemaResolver` traduce el resultado del schema a errores de campo. |
| Estado del envío simulado (inactivo, enviando) | Estado local de React en `SolicitudForm` | Dura 1,5 s, lo consume un solo componente y no se comparte. |
| Programa inicial | URL (`?programa=`) | Compartible y recargable; no se duplica en un store (decisión D4). |
| Respuesta del correo opcional | TanStack Query (mutación) | Es una escritura remota; su estado no se muestra al usuario (decisión D5). |
| Catálogo de programas (contenido de tarjetas) | TanStack Query (consulta) | No lo consume este formulario; se documenta en la especificación técnica de la landing. |

### Componentes previstos

```text
src/
  features/solicitud/
    components/solicitud-form.tsx        Formulario: campos, mensajes, botón
    components/solicitud-exitosa.tsx     Aviso de confirmación
    hooks/use-solicitud-form.ts          Une useForm + schemaResolver + valores iniciales
    hooks/use-confirmacion-mutation.ts   Mutación de Resend (silenciosa)
    services/confirmacion-service.ts     POST a /api/confirmacion
    schemas/solicitud-schema.ts          Schema Zod y tipo inferido
    lib/programa-param.ts                Lee y valida ?programa=
```

### Contrato del schema Zod

```ts
import { z } from "zod/v4";

export const programaSchema = z.enum([
  "full-stack-developer",
  "data-science",
  "business-data-analytics",
]);

export const solicitudSchema = z.object({
  nombre: z.string().trim().min(1, { error: "Ingresa tu nombre completo." }),
  correo: z.email({ error: "Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com." }),
  telefono: z
    .string()
    .regex(/^\d{9,10}$/, { error: "El teléfono debe tener solo números, con 9 o 10 dígitos." }),
  programa: programaSchema,
  mensaje: z.string().optional().default(""),
  consentimiento: z.literal(true, {
    error: "Debes aceptar el tratamiento de tus datos personales para enviar la solicitud.",
  }),
});

export type Solicitud = z.infer<typeof solicitudSchema>;
```

- Correspondencia regla → schema: RN-01 nombre no vacío; RN-02 una sola "@" y dominio con punto; RN-03 solo dígitos y 9 o 10; RN-04 programa de la lista; RN-05 mensaje opcional; RN-06 selección única; RN-07 consentimiento obligatorio y nunca premarcado.
- `z.infer` solo deriva el tipo estático: **no valida en ejecución**. La validación ocurre cuando se ejecuta `schemaResolver` al enviar.
- El schema es la única fuente de las reglas del formulario: la copia en `spec-formulario-solicitud-informacion` manda y este archivo la refleja, no la amplía.

### Cadena regla → schema → Mantine Form → respuesta visible

1. La persona escribe y Mantine Form actualiza valores (sin validar todavía).
2. Al pulsar enviar, `useForm({ validate: schemaResolver(solicitudSchema, { sync: true }) })` ejecuta el schema.
3. Si falla, Mantine Form pinta el mensaje junto a cada campo y **conserva lo escrito** (P-02, §17).
4. Si pasa, el componente pasa a `enviando`, bloquea el botón, muestra la señal de carga y espera 1,5 s.
5. Al terminar, muestra el aviso de confirmación, limpia los cinco campos y desmarca el consentimiento (RN-08, RN-09).
6. En paralelo y sin condicionar nada, se dispara la mutación de confirmación (RN-11 a RN-13).

### Mutación del correo (PLUS opcional)

- `useMutation({ mutationKey: ["confirmacion"], mutationFn: enviarConfirmacion })`.
- `enviarConfirmacion` hace `POST /api/confirmacion` con nombre, correo y programa.
- **Ese endpoint no existe en la v1**: es una función intermedia que guardaría la clave privada de Resend. Queda declarado como dependencia externa pendiente (decisión D8); el navegador nunca contiene la clave.
- `onError` solo registra en consola; la interfaz no cambia (silencio total, RN-13).
- No invalida la consulta del catálogo ni ninguna otra: el correo no modifica datos que la interfaz lea.
- Si no hay función ni clave, el comportamiento es exactamente RN-12: se omite el correo y el recorrido sigue igual.

### Navegación y salida

- Enlace explícito de vuelta a la landing (RN-L06).
- Al enviar con éxito no se navega: el aviso aparece en la misma página (P-03).
- Rutas: la página vive bajo `RootLayout`; la landing y el formulario comparten layout y host del modal.

## Dependencias, despliegue, riesgos y validación

### Dependencias propuestas (no instaladas)

| Paquete | Versión fijada | Uso en este documento |
|---|---|---|
| `react` / `react-dom` | 19.2.8 | Componentes y estado local |
| `react-router` | 8.3.1 | Ruta `/solicitud` y lectura de `useSearchParams` |
| `@tanstack/react-query` | 5.102.8 | Mutación de confirmación |
| `zod` | 4.4.3 | Schema del formulario |
| `@mantine/core` | 9.4.1 | Campos, botón, aviso |
| `@mantine/form` | 9.4.1 | Valores, errores y `schemaResolver` |
| `vitest` | la de la cohorte | Pruebas puras del schema |
| `zustand` | 5.0.15 | No lo usa este documento; se justifica en la landing |

### Validación prevista y límite de evidencia

| Comprobación | Cómo | Qué demuestra | Límite |
|---|---|---|---|
| Schema con entradas válidas e inválidas | Vitest, `safeParse` | Que las reglas RN-01 a RN-07 están expresadas y se ejecutan | No demuestra la interfaz ni la integración con Mantine |
| Programa inicial desde la URL | Vitest sobre `programa-param` | Que `?programa=` válido se acepta y uno ajeno se descarta | No demuestra navegación real |
| Envío simulado y limpieza | Navegador, cuando exista implementación | El recorrido completo | Hoy no existe el código: no se declara ejecutado |
| Correo con Resend | Nada | — | Bloqueado: no hay función intermedia ni clave |

### Riesgos

1. **Versiones por encima de la documentación disponible:** Context7 llega a React Router 7.13 y Mantine 9.0.0; la cohorte fija 8.3.1 y 9.4.1. Antes de implementar hay que verificar el contrato de esas versiones.
2. **Endpoint inexistente:** `/api/confirmacion` bloquea el correo real; el resto del recorrido no depende de él.
3. **Doble responsabilidad del programa:** si alguien copia el programa al store, se rompe D4. El programa solo vive en la URL y en el formulario.
4. **Silencio del correo:** al no mostrar errores, un fallo puede pasar inadvertido; se mitiga con el registro en consola y con el límite declarado.

## Decisiones y preguntas abiertas

- **D4:** el programa viaja por `?programa=` y solo se usa como valor inicial.
- **D5:** el correo se modela como mutación silenciosa, sin invalidaciones.
- **D8:** la clave de Resend vive en una función intermedia que no se construye en esta fase.
- **A (error de validación):** se conserva lo escrito y se muestra el mensaje con la pista de formato; no se limpian los campos.
- **Pendiente:** endpoint real de la función intermedia, remitente del correo y texto exacto del mensaje de confirmación.
- **Pendiente:** literalidad de los mensajes de error y duración del aviso, ya declaradas como preguntas abiertas en la especificación funcional.
