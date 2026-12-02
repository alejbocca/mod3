---
slug: "uc-metricas-captacion-vivo"
title: "Supervisor consulta métricas de captación en vivo"
description: "El supervisor consulta en un panel actualizado automáticamente las solicitudes por programa, fecha y estado, la tasa de atención y el rendimiento por asesora."
spec_kind: use-case
status: superseded
created_at: "2026-11-06T20:52:06.252Z"
last_updated: "2026-11-12T15:43:22.408Z"
---
## Actor, goal, and trigger

- **Actor principal:** supervisor del equipo comercial del bootcamp.
- **Objetivo:** medir y analizar la captación y la atención de solicitudes en vivo, sin depender de archivos descargados.
- **Disparador:** el supervisor necesita revisar el desempeño de la captación o del equipo de ventas.

## Preconditions and main flow

**Condiciones previas**

- Existen solicitudes registradas por el caso A y estados de atención generados por el caso B.
- El supervisor tiene acceso al panel.
- Los datos de solicitudes y de atención están disponibles y actualizados.

**Situación actual (aportada por la estudiante, 2026-11-06)**

- Hoy no existe un panel de métricas en vivo.
- La información se revisa manualmente sobre el archivo completo (Excel/CSV) que se descarga a diario.
- No hay una medida automática de cuántas solicitudes se atienden ni del rendimiento por asesora.

**Recorrido principal**

1. El supervisor abre el panel de métricas; por defecto se muestran los últimos 30 días.
2. El sistema muestra las solicitudes agrupadas por programa, por fecha y por estado.
3. El sistema muestra la tasa de atención del periodo.
4. El sistema muestra el rendimiento por asesora.
5. El supervisor cambia el rango de fechas o el programa si lo necesita.
6. El panel se actualiza automáticamente cuando entra una solicitud nueva o cambia el estado de una existente, sin recargar la página.
7. El supervisor interpreta la información y decide; el panel no modifica solicitudes ni muestra el detalle personal.

## Alternatives, failures, and rules

- **No hay datos en el periodo o filtro:** el panel muestra un estado vacío claro, sin cifras inventadas.
- **Falla la actualización automática:** el panel indica la fecha y hora de la última actualización disponible.
- **Datos incompletos o inconsistentes:** el panel muestra lo disponible y no bloquea la consulta.
- **El supervisor necesita el detalle de una solicitud:** el panel no lo muestra; el detalle se consulta en la bandeja del caso B.
- **Regla:** solo el supervisor accede al panel; una asesora sin ese rol no puede verlo.
- **Regla:** las métricas se calculan a partir de las solicitudes registradas y de sus estados; no se editan a mano.
- **Regla:** el panel es de solo lectura.
- **Regla:** el panel muestra solo datos agregados y no expone datos personales de los interesados.
- **Regla:** el rango por defecto es de 30 días.
- **Límite:** no se define aquí la tecnología de actualización en vivo, ni la exportación de datos, ni reportes en PDF en esta fase.

## Observable outcome and acceptance criteria

**Resultado observable**

- El supervisor ve en un solo panel las solicitudes por programa, fecha y estado.
- Ve la tasa de atención y el rendimiento por asesora del periodo.
- Las cifras cambian solas cuando entra o se atiende una solicitud.

**Criterios de aceptación**

1. El supervisor accede al panel y ve el total de solicitudes por programa, por fecha y por estado.
2. El panel muestra la tasa de atención del periodo consultado.
3. El panel muestra cuántas solicitudes atendió cada asesora.
4. El supervisor puede filtrar por rango de fechas y por programa.
5. Al registrarse una solicitud nueva o cambiar un estado, las cifras se actualizan sin recargar la página.
6. Si no hay datos para el filtro, se muestra un estado vacío claro.
7. Una asesora sin rol de supervisor no puede acceder al panel.
8. El supervisor obtiene la información sin descargar ningún archivo.
9. Al abrir el panel se muestran por defecto los últimos 30 días.
10. El panel no muestra datos personales ni permite abrir el detalle de una solicitud.

## Decisions and open questions

**Confirmado por la estudiante**

- El actor es el supervisor del equipo comercial.
- El panel muestra solicitudes por programa, por fecha y por estado, además de la tasa de atención y el rendimiento por asesora.
- La actualización es automática en tiempo real, sin recargar la página.
- No se incluye exportación de datos en esta fase.
- El rango por defecto es de 30 días.
- El panel es solo agregado: no expone datos personales ni abre el detalle de una solicitud.

**Supuestos por validar**

- La tasa de atención es la proporción de solicitudes atendidas sobre las nuevas del periodo.
- El rendimiento por asesora cuenta las solicitudes marcadas como atendidas por cada una.

**Preguntas abiertas**

- ¿La tasa de atención y el rendimiento deben medirse con otra fórmula (por ejemplo, contactos realizados y no solo solicitudes atendidas)?
