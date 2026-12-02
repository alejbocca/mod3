---
slug: "uc-atencion-solicitud-nueva-asesora"
title: "Asesora de ventas recibe y atiende una solicitud nueva"
description: "La asesora recibe un aviso inmediato de una solicitud nueva, la atiende desde una bandeja compartida y la marca como atendida sin descargar el archivo completo."
spec_kind: use-case
status: superseded
created_at: "2026-11-06T20:47:35.135Z"
last_updated: "2026-11-12T15:43:22.390Z"
---
## Actor, goal, and trigger

- **Actor principal:** asesora de ventas del equipo comercial del bootcamp.
- **Objetivo:** enterarse de inmediato de una solicitud nueva y atenderla sin revisar el archivo del día anterior.
- **Disparador:** un interesado envía una solicitud de información (caso A) y queda registrada como nueva.

## Preconditions and main flow

**Condiciones previas**

- Existe al menos una asesora y un supervisor con acceso a la bandeja.
- La solicitud está registrada como "nueva" con identificador, programa, fecha y datos de contacto.
- Los servicios de correo y WhatsApp están operativos.

**Situación actual (aportada por la estudiante, 2026-11-06)**

- Hoy no existe ningún canal que avise a las asesoras de una solicitud nueva.
- La asesora descarga el archivo completo (Excel/CSV), revisa manualmente qué es nuevo y contacta al interesado al día siguiente o varios días después.
- El aviso por correo y WhatsApp es la mejora que introduce este caso de uso.

**Recorrido principal**

1. El interesado envía una solicitud (caso A).
2. El sistema registra la solicitud con estado "nueva".
3. El sistema envía un aviso inmediato por correo electrónico y por WhatsApp al equipo de ventas, con referencia a la solicitud, y programa un recordatorio a las 24 horas si sigue sin atenderse.
4. La asesora abre la bandeja compartida y ve la solicitud como nueva, con nombre, programa, fecha y hora y datos de contacto.
5. La asesora filtra por programa o estado si lo necesita.
6. La asesora toma la solicitud; queda asignada a ella.
7. La asesora contacta al interesado por WhatsApp o por llamada.
8. La asesora registra una nota del contacto.
9. La asesora marca la solicitud como atendida y deja de aparecer como nueva en la bandeja.

## Alternatives, failures, and rules

- **Falla el aviso por correo o por WhatsApp:** la solicitud permanece visible como nueva en la bandeja; el sistema reintenta el aviso y alerta al equipo por el otro canal.
- **La solicitud sigue nueva tras 24 horas:** el sistema reenvía el aviso por correo y por WhatsApp al equipo de ventas.
- **Dos asesoras intentan tomar la misma solicitud:** solo una lo consigue; la otra ve que ya está asignada y no puede duplicar la atención.
- **Nadie atiende la solicitud:** permanece como nueva y visible en la bandeja compartida, con recordatorios cada 24 horas.
- **Falla al guardar la nota o el cambio de estado:** el sistema no pierde la solicitud e informa el problema para reintentar.
- **Regla:** la bandeja es compartida; la primera asesora que toma la solicitud la atiende.
- **Regla:** una solicitud atendida no se elimina; deja de listarse como nueva pero permanece en el historial.
- **Regla:** cada solicitud corresponde a un solo programa y a una sola asesora asignada.
- **Regla:** el supervisor puede ver todas las solicitudes y reasignarlas, pero no atenderlas en nombre de otra asesora.
- **Límite:** el proveedor de WhatsApp se decide en la fase técnica; el aviso automático por WhatsApp sí forma parte del alcance de la versión inicial. No se define la asignación automática por programa.

## Observable outcome and acceptance criteria

**Resultado observable**

- El equipo de ventas recibe el aviso por correo y por WhatsApp poco después del envío del interesado.
- La solicitud nueva aparece en la bandeja compartida sin descargar ningún archivo.
- Al terminar, la solicitud queda asignada a una asesora, con nota y estado "atendida".

**Criterios de aceptación**

1. Al registrarse una solicitud nueva, se envía un aviso por correo y otro por WhatsApp al equipo de ventas en un tiempo breve.
2. La solicitud nueva aparece en la bandeja compartida con nombre, programa, fecha y hora y datos de contacto.
3. La bandeja permite filtrar por programa y por estado.
4. La asesora puede tomar la solicitud y queda asignada a ella.
5. Si dos asesoras intentan tomarla, solo una lo consigue y la otra ve la asignación existente.
6. La asesora puede registrar una nota y marcar la solicitud como atendida; entonces deja de listarse como nueva.
7. Si falla un aviso, la solicitud sigue visible como nueva y el sistema reintenta o alerta.
8. La asesora puede ver las solicitudes nuevas sin descargar el archivo completo.
9. Si una solicitud sigue nueva a las 24 horas, se reenvía el aviso por correo y WhatsApp.

## Decisions and open questions

**Confirmado por la estudiante**

- La bandeja es compartida: todas las asesoras ven las solicitudes nuevas y la primera que la toma la atiende.
- El aviso se propone por correo electrónico y WhatsApp. Hoy no existe ningún aviso.
- "Atender" significa tomar la solicitud, registrar una nota y marcarla como atendida.
- La bandeja muestra las solicitudes nuevas con filtros por programa y estado.
- Si la solicitud sigue nueva a las 24 horas, se envía un recordatorio automático al equipo.
- Acceso: asesoras ven y atienden; el supervisor ve todas y puede reasignar, sin atender en nombre de otra.
- La integración real de WhatsApp forma parte del alcance de la versión inicial; el proveedor se decide en la fase técnica.
- Este es el único aviso interno; el caso A no envía copia al bootcamp.

**Supuestos por validar**

- El aviso incluye nombre y programa, pero no todos los datos personales del interesado.
- La nota del contacto es texto libre.
- La asesora contacta al interesado fuera del sistema (WhatsApp o teléfono) y solo registra el resultado.

**Preguntas abiertas**

- ¿Qué se registra si el interesado no responde?
- ¿Los recordatorios se repiten cada 24 horas sin límite o se detienen tras varios intentos?
