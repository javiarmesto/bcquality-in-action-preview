[Taller](../../../README.es.md) · [English](../../en/04-feature/README.md)

# BRI-04 · Cómo diseñar una mejora en AL antes de escribir el plan

Con la skill experimental al-feature-design decidirás dónde guardar una solicitud de relevo y quién puede aceptarla. Después pondrás a prueba el diseño con dos usuarios que actúan sobre la misma incidencia desde sesiones distintas.

## Cómo pasar de un requisito a un diseño en AL

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

La skill experimental al-feature-design lee la petición de mejora y el código existente. Propone objetos AL, cambios de estado y pruebas, y señala decisiones que debe tomar el equipo. La grabación usa el piloto de la PR 293, separado de la revisión de BCQuality 1.11 de las otras demos.

**Petición del usuario → Objetos y estados → Diseño y decisiones abiertas**

Busca en el diseño quién conserva el estado, qué operación puede cambiarlo y qué se registra al confirmar. Anota qué decisiones se apoyan en una fuente y cuáles necesitan acuerdo del equipo. Un diseño aprobado serviría para preparar el plan que revisarías con Planning.

## Cómo mantener un responsable durante un cambio de turno

Barista gestiona averías en Business Central. Ahora la función AssignIncident cambia al técnico de inmediato. David termina su turno y un cliente espera su llamada. Soporte quiere que David siga a cargo hasta que otra persona acepte el relevo. Elige quién puede aceptarlo y compara esa política con la propuesta del agente.

**Antes de reproducir** · El agente propone un diseño que aún no se ha implementado. En la variante A comprueba cómo identificaría a la única persona autorizada para aceptar. En B busca qué impediría que dos técnicos aceptaran el mismo relevo.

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
- [BRIIncidentManagement.Codeunit.al · L18–31](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L18-L31)
- [BRIIncidentManagement.Codeunit.al · L99–115](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L99-L115)
- [BRIIncidentCard.Page.al · L163–184](../../../app/src/Pages/BRIIncidentCard.Page.al#L163-L184)
- [BRIIncidentCard.Page.al · L227–246](../../../app/src/Pages/BRIIncidentCard.Page.al#L227-L246)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/business-state-must-have-a-domain-owner.md)

- A · Solo Carmen puede aceptar · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.es.vtt)
- B · Puede aceptar cualquier técnico autorizado del turno · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

Traza la operación desde la ficha hasta la codeunit. Comprueba si el informe atribuye a AssignIncident una validación de identidad que no aparece en su código. Después compara la política elegida con la otra variante.

<details><summary>Qué ocurrió en el ensayo</summary>

AssignIncident comprueba que el técnico de destino existe y está activo. El fragmento no vincula ese código con el usuario conectado. El artículo de Data Modeling usa el ejemplo de una tarea de Job Queue que puede desaparecer al terminar. Aplicamos esa idea al aviso de turno. Su eliminación no debería decidir el estado del relevo. La autorización y el control de concurrencia requieren decisiones propias.

En el vídeo A, la repregunta final corrige una confusión entre reasignar hoy y aceptar en el diseño. En B, la prueba propuesta exige una sola aceptación y un comentario de asignación. Queda por implementar y comprobar el comportamiento en ambas sesiones.

</details>

## Cómo evitar conflictos al actualizar una incidencia desde dos sesiones

En Barista, una extensión para gestionar averías, David pide a otro técnico que se haga cargo de una incidencia. Mientras Carmen tiene abierta la solicitud, David resuelve la avería. ¿Qué debe comprobar el servidor cuando Carmen pulsa Aceptar en una pantalla que aún muestra la incidencia abierta?

### Cómo comprobar quién intenta aceptar un relevo

David ofrece el relevo solo a Carmen. Bob, otro técnico, envía el código de Carmen, que está activa. ¿Qué validación impediría que Bob aceptara en su nombre?

- A. Buscar el código en BRI Support Technician y comprobar Active.
- B. Obtener el técnico de la sesión mediante un vínculo fiable y contrastarlo con el destinatario.

### Tu ejercicio

Parte de una incidencia In Progress asignada a David, con un relevo pendiente que Carmen está autorizada a aceptar. Para este ejercicio Soporte propone dos reglas. Solo quien está a cargo puede resolver y resolver cancela cualquier relevo pendiente. David tiene un resumen de resolución válido. Ambos abrieron la ficha antes del primer cambio. Reinicia el caso en cada ensayo.

**¿Qué debería ocurrir con la segunda operación?**

Opciones · Aceptar la operación / Rechazarla / Falta decidir una regla

1. David resuelve con ResolveIncident. Carmen intenta aceptar desde la ficha antigua.<br>
   Predicción y motivo · …
2. Carmen acepta. Después David intenta resolver desde su ficha antigua.<br>
   Predicción y motivo · …
3. Carmen acepta y a continuación ella misma resuelve con un resumen válido.<br>
   Predicción y motivo · …
4. Nadie responde y vence el plazo de guardia. Un supervisor intenta forzar la reasignación.<br>
   Predicción y motivo · …

1. Separa estado de incidencia y estado de relevo. Dibuja las transiciones con actor, condición, responsable y rastro que queda.
2. Invierte el orden de aceptación y resolución. Indica qué releer y cómo evitar que dos sesiones confirmen basándose en el mismo estado anterior.
3. Escribe dos pruebas. Predice los tipos de comentario de cada una siguiendo AssignIncident, ResolveIncident y UpdateStatus. Deja una decisión abierta a Soporte.

**Entrega** · Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.

**Para profundizar** · Busca las acciones Resolve y ChangeStatus en la ficha 50913. Si solo modificas ResolveIncident, ¿qué recorrido podría dejar un relevo pendiente en una incidencia resuelta?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Distingo asignar de aceptar.
- [ ] Incluyo una decisión del servidor ante una pantalla obsoleta.
- [ ] Separo mi política propuesta de lo que hace Barista hoy.

[Comparar con una solución](solution.md)

Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.

[Volver al inicio](../../../README.es.md)
