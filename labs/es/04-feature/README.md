[Taller](../../../README.es.md) · [English](../../en/04-feature/README.md)

# BRI-04 · ¿Quién se hace cargo de la llamada?

¿Qué necesita decidir el equipo cuando todavía no hay plan ni código para una mejora?

## Diseñar una mejora

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

al-feature-design parte de una petición y del repositorio. Propone qué objetos necesitarías, cómo cambiarían los datos y qué decisiones siguen abiertas. La grabación usa un piloto experimental separado de BCQuality 1.11. El resultado es una propuesta para discutir antes de planificar.

**Petición del usuario → Objetos y estados → Diseño y decisiones abiertas**

## Demostración guiada

David termina su turno y el cliente espera una llamada. Hoy AssignIncident cambia de técnico al instante. Soporte quiere que David siga a cargo hasta que otra persona acepte. Elige a quién se ofrece el relevo y piensa qué debería rechazar el servidor.

AssignIncident verifica que el código de destino pertenezca a un técnico activo. El procedimiento no vincula por sí mismo al usuario conectado con el destinatario. ResolveIncident cambia el estado de la incidencia. La solicitud de relevo sería un registro nuevo. La guía de Data Modeling trata de qué hacer con registros dependientes al borrar su propietario. No determina los permisos ni resuelve la concurrencia.

**Antes de reproducir** · Elige una grabación. En A observa a quién se permite aceptar. En B observa qué pasa si dos personas autorizadas lo intentan a la vez. Ninguna de las dos funciones está implementada.

- BRI-04-A · 01:03 · ¿Qué se propone para Bob?
- BRI-04-A · 01:27 · ¿Se confunden diseño y código?
- BRI-04-A · 01:36 · ¿Qué rectifica el agente?
- BRI-04-B · 00:53 · ¿Qué se crearía al pedir el relevo?
- BRI-04-B · 01:00 · ¿Qué debería ocurrir una sola vez?

[Petición](ticket.md)

- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [BRIIncidentManagement.Codeunit.al · L57–68](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L57-L68)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

- A · Solo Carmen puede aceptar · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.es.vtt)
- B · Puede aceptar cualquier técnico autorizado del turno · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

En el vídeo A, la repregunta final corrige una confusión entre reasignar hoy y aceptar en el diseño. En B, la prueba propuesta exige una sola aceptación y un comentario de asignación. Queda por implementar y comprobar el comportamiento en ambas sesiones.

</details>

## De la demo al ejercicio

Barista permite reasignar una incidencia al instante. El nuevo requisito separa pedir un relevo de aceptarlo. Da igual si la petición se ofrece solo a Carmen o a todo el turno. En este ejercicio ella puede aceptarla siempre que siga pendiente.

¿Basta con comprobar que Carmen es una técnica activa?

- A. Sí, demuestra quién ha pulsado Aceptar.
- B. Falta comprobar que quien pulsa puede aceptar esa solicitud.

## Tu ejercicio

Usa un caso válido para las dos variantes. David está a cargo y Carmen está autorizada. Ella abre la petición pendiente. Antes de que pulse Aceptar, David resuelve la incidencia. La pantalla de Carmen todavía muestra la petición abierta. ¿Qué debe ocurrir al confirmar?

1. Separa los estados de la incidencia y del relevo. Para cada transición indica la acción, la condición y el responsable. Incluye qué pasa si nadie acepta.
2. Compara dos órdenes. Primero se confirma la resolución y luego la aceptación. Después parte del mismo estado inicial e invierte el orden. ¿Qué datos necesita releer el servidor en cada caso?
3. Escribe dos pruebas con el historial esperado y una pregunta para Soporte. Distingue tu política de lo que ya hace Barista.

**Entrega** · Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.

**Para profundizar** · ¿Podría alguien eludir tu regla usando la acción de reasignación que ya existe? Explica dónde aplicarías la misma política y cómo probarías las dos rutas.

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Distingo asignar de aceptar.
- [ ] Incluyo una decisión del servidor ante una pantalla obsoleta.
- [ ] Separo mi política propuesta de lo que hace Barista hoy.

[Comparar con una solución](solution.md)

Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.

[Volver al inicio](../../../README.es.md)
