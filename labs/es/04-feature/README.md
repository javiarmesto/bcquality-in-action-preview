[Taller](../../../README.es.md) · [English](../../en/04-feature/README.md)

# BRI-04 · ¿Quién se hace cargo de la llamada?

El equipo quiere que alguien acepte el relevo. ¿Qué necesitas decidir antes de estimar el cambio?

## Diseñar una mejora

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

al-feature-design parte de una petición y del repositorio. Propone objetos AL, cambios de estado, flujo de datos y pruebas. Señala preguntas que debe responder el equipo. La grabación utiliza el piloto experimental de la PR 293, aparte de la revisión de BCQuality 1.11 que usamos para las otras demos.

**Petición del usuario → Objetos y estados → Diseño y decisiones abiertas**

Busca en el diseño quién conserva el estado, qué operación puede cambiarlo y qué se registra al confirmar. Anota qué decisiones se apoyan en una fuente y cuáles necesitan acuerdo del equipo. Un diseño aprobado serviría para preparar el plan que revisarías con Planning.

## Demostración guiada

David termina su turno y el cliente espera una llamada. Hoy AssignIncident cambia de técnico al instante. Soporte quiere que David siga a cargo hasta que otra persona acepte. Elige a quién se ofrece el relevo y piensa qué debería rechazar el servidor.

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

## De la demo al ejercicio

Hoy AssignIncident cambia al responsable en el acto. Soporte quiere que David siga a cargo hasta que otra persona acepte. En la variante A solo puede aceptar Carmen. En B puede hacerlo cualquier técnico autorizado del turno, incluidos Carmen y Bob.

Variante A. Bob envía el código de Carmen, que está activa. ¿Qué validación le impediría aceptar en su nombre?

- A. Buscar el código en BRI Support Technician y comprobar Active.
- B. Obtener el técnico de la sesión mediante un vínculo fiable y contrastarlo con el destinatario.

## Tu ejercicio

Parte de una incidencia In Progress asignada a David, con un relevo pendiente que Carmen puede aceptar en ambas variantes. Para este ejercicio Soporte propone dos reglas. Solo quien está a cargo puede resolver y resolver cancela cualquier relevo pendiente. David tiene un resumen de resolución válido. Ambos abrieron la ficha antes del primer cambio. Reinicia el caso en cada ensayo.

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
