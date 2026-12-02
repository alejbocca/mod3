---
slug: "spec-tech-landing-oferta-academica"
title: "Especificación técnica — Landing de la oferta académica"
description: "Diseño técnico de la landing: rutas, consulta del catálogo, estado del modal con Zustand y límites de evidencia."
spec_kind: spec-tech
status: approved
created_at: "2026-11-13T21:16:15.974Z"
last_updated: "2026-11-13T21:20:02.405Z"
source_spec: spec-landing-oferta-academica
---
# Especificación técnica — Landing de la oferta académica

## Fuente y evidencia actual

- **Especificación funcional de origen:** `spec-landing-oferta-academica` (estado `approved`).
- **Caso de uso de origen:** `uc-landing-oferta-academica` (estado `approved`).
- **Procesos cubiertos:** P-05 recorrer la oferta académica, P-06 llegar al formulario desde la landing.
- **Reglas cubiertas:** RN-C01 a RN-C04, RN-L01 a RN-L08 y RN-14 como referencia cruzada.
- **Criterios cubiertos:** CA-20 a CA-31.
- **Estado real de la base:** plantilla de Vite sin personalizar; sin react-router, @tanstack/react-query, zustand ni Mantine instalados. Todo lo de este documento es diseño.
- **Documentación consultada (Context7, 2026-11-13):** React Router `/remix-run/react-router` (BrowserRouter, Routes, Route, ruta comodín `*`), TanStack Query `/tanstack/query` (useQuery, estados y refetch), Zustand `/pmndrs/zustand` (create y selección por rebanada), Mantine `/mantinedev/mantine` (Modal: closeOnClickOutside, closeOnEscape, trapFocus, returnFocus).

## Límites, contratos y diseño

### Rutas (modo declarativo, sin loaders ni actions)

| Ruta | Pantalla | Propósito | Parámetros | Casos de uso |
|---|---|---|---|---|
| `/` | `LandingPage` | Recorrer hero, tres tarjetas, beneficios y CTA final | Ninguno | `uc-landing-oferta-academica` |
| `/solicitud` | `SolicitudPage` | Formulario de solicitud | `?programa=<slug>` opcional | `uc-solicitud-informacion-interesado` |
| `*` | `NotFoundPage` | Ruta desconocida: mensaje y enlace al inicio | Ninguno | Ninguno (transversal) |

- Árbol: `<BrowserRouter><Routes><Route element={<RootLayout/>}><Route index element={<LandingPage/>}/><Route path="solicitud" element={<SolicitudPage/>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes></BrowserRouter>`.
- `RootLayout` aporta encabezado y pie mínimos y monta **una sola vez** el host del modal.
- Los cinco puntos de entrada (CTA del hero, botón de cada tarjeta y CTA final) navegan a la misma ruta; los de tarjeta añaden `?programa=<slug>` (RN-C03, RN-14).
- Al abrir o recargar una URL directamente, el servidor estático devuelve `index.html` y el router resuelve: la landing y `/solicitud` funcionan; una ruta inexistente cae en `*`. Esto exige configurar el fallback del alojamiento estático; queda como requisito de publicación.

### Árbol de carpetas propuesto (plan, no archivos creados)

```text
src/
  app/
    main.tsx                 createRoot + providers
    router.tsx               BrowserRouter y Routes
    query-client.ts          QueryClient único
  layouts/
    root-layout.tsx          Outlet + host del modal
  pages/
    landing/landing-page.tsx
    solicitud/solicitud-page.tsx
    not-found/not-found-page.tsx
  features/programas/
    components/programas-section.tsx
    components/programa-card.tsx
    components/programa-modal.tsx
    components/programa-modal-host.tsx
    hooks/use-programas-query.ts
    services/programas-service.ts
    schemas/programa-schema.ts
  stores/
    programa-modal-store.ts
  features/solicitud/...     (ver especificación técnica del formulario)
```

### Consulta remota del catálogo (TanStack Query)

- `const { data, isPending, isError, refetch } = useQuery({ queryKey: ["programas"], queryFn: fetchProgramas, staleTime: 5 * 60_000 })`.
- `fetchProgramas`: `GET /data/programas.json`, valida la respuesta con `programaSchema.array()` y devuelve el modelo de tarjeta.
- **Qué datos devuelve:** por programa, `slug`, `etiqueta` (texto visible del PDF), `nombreOficial`, `descripcion`, `queAprenderas[]`, `modulos[]`, `habilidades[]`.
- **Identidad de la consulta:** `["programas"]`; sin parámetros, porque el catálogo es único. Si mañana se filtra por programa, la clave incorporaría el filtro.
- **Estados que representa la interfaz:** carga → esqueletos de tres tarjetas; error → aviso con botón "Reintentar" que llama a `refetch`; vacío → mensaje de "contenido pendiente" (RN-L05); éxito → tres tarjetas.
- **La consulta no aporta la lista de programas.** Los tres slugs y las etiquetas visibles siguen siendo la lista fija aprobada por RN-C01, también en el selector del formulario (decisión D2). El JSON aporta solo el contenido de las tarjetas; así la lista fija no se disfraza de estado remoto.

### Estado compartido con Zustand (justificación)

- **Qué guarda:** `programaIdAbierto: string | null` y las acciones `abrirPrograma(id)` y `cerrarPrograma()`.
- **Quién lo modifica:** las tres tarjetas (botón "Ver programa completo").
- **Quién lo consume:** `ProgramaModalHost`, montado en `RootLayout`, fuera del subárbol de las tarjetas.
- **Por qué global y no local:** el disparador (tarjeta) y el contenedor (modal en el layout) no comparten padre; elevarlo obligaría a re-renderizar la landing entera o a perforar props por tres niveles.
- **Qué NO guarda:** ni el catálogo (eso es de Query), ni los valores del formulario (Mantine Form), ni el programa elegido para enviar (URL, D4), ni el estado del envío (local). Nada se persiste en `localStorage`.

### Modal de Mantine

- Propósito: mostrar el detalle completo de un programa sin sacar al visitante de la landing.
- Se abre desde el botón de cada tarjeta; el contenido se toma del catálogo ya consultado (no hace una segunda petición).
- Se cierra con la X, con clic en el overlay y con Escape (comportamiento por defecto: `closeOnClickOutside` y `closeOnEscape` en `true`).
- Al cerrar no se conserva nada: el store vuelve a `null`.
- Contiene un botón "Solicitar información" que navega a `/solicitud?programa=<slug>` y cierra el modal.
- No hay acción remota dentro del modal, así que no hay estados de éxito o error propios; si el programa no está en el catálogo cargado, el host no abre nada y registra el caso como contenido no disponible.

### Componentes y props

| Componente | Props | Responsabilidad |
|---|---|---|
| `LandingPage` | — | Ordena hero, programas, beneficios y cierre |
| `ProgramasSection` | — | Ejecuta la consulta y decide carga, error, vacío o datos |
| `ProgramaCard` | `programa` | Muestra el contenido de una tarjeta y sus dos acciones |
| `ProgramaModalHost` | — | Lee el store y monta el `Modal` con el programa abierto |
| `ProgramaModal` | `programa`, `onClose` | Contenido del detalle y botón de navegación |

## Dependencias, despliegue, riesgos y validación

### Dependencias propuestas (no instaladas)

| Paquete | Versión | Uso |
|---|---|---|
| `react-router` | 8.3.1 | Rutas, `Link`, `useSearchParams`, ruta comodín |
| `@tanstack/react-query` | 5.102.8 | Consulta del catálogo |
| `zustand` | 5.0.15 | Estado del modal |
| `@mantine/core` | 9.4.1 | `Modal`, contenedores, tipografía |
| `vitest` | la de la cohorte | Pruebas puras del mapeo del catálogo |

### Validación prevista

| Comprobación | Cómo | Qué demuestra | Límite |
|---|---|---|---|
| Mapeo del JSON al modelo de tarjeta | Vitest con un JSON de ejemplo | Que el contenido se valida y se proyecta | No demuestra el fetch real |
| `programaSchema` rechaza un catálogo malformado | Vitest, `safeParse` | Que un JSON inválido no rompe la interfaz | — |
| Estados de la consulta | Navegador, cuando exista implementación | Carga, error con reintento y éxito | Hoy no hay código: no se declara ejecutado |
| Modal | Navegador | Apertura, cierre por X, overlay y Escape | Pendiente de implementación |
| Ruta desconocida | Navegador | Que `*` muestra el 404 | Pendiente |

### Requisito de publicación

- El alojamiento debe servir `/data/programas.json` y devolver `index.html` en rutas desconocidas. Sin eso, recargar `/solicitud` falla aunque el router esté bien.

### Riesgos

1. **React Router 8.3.1 por encima de la documentación indexada (7.13):** verificar el contrato declarativo antes de implementar.
2. **Dos fuentes de programas:** si alguien llena las tarjetas con el JSON y el selector con otra lista, se rompe D2. La lista aprobada es única.
3. **JSON publicado a mano:** un error de edición afecta a la landing; el schema lo detecta y la interfaz muestra error en lugar de inventar contenido.
4. **Modal y accesibilidad:** si se monta fuera del layout, se pierde el foco al cerrar; se usa el comportamiento por defecto de Mantine (`trapFocus`, `returnFocus`).

## Decisiones y preguntas abiertas

- **D1/D2:** catálogo remoto solo para contenido; lista de tres programas intacta.
- **D3:** el modal es de detalle de programa, no de confirmación de envío.
- **D4:** el programa viaja por parámetro de consulta.
- **Pendiente:** ruta y nombre definitivos del JSON (`/data/programas.json` propuesto).
- **Pendiente:** contenido real de cada programa, que depende de confirmación editorial y no se inventa.
