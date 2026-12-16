[Taller](../../../README.es.md) · [English](../../en/01-knowledge/README.md)

# BRI-01 · ¿Qué cuenta «Mis incidencias abiertas»?

¿Puede una guía explicar por qué David sigue viendo una incidencia resuelta en su contador?

## Consultar una regla

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

Con al-knowledge haces una consulta concreta sobre AL y pides el artículo que respalda la respuesta. Aquí hay dos preguntas distintas. Una trata de cómo se clasifica un campo calculado. La otra depende de la fórmula de Barista y del usuario que abre la página.

**Pregunta sobre AL → Artículo aplicable → Cita y límite de la respuesta**

## Demostración guiada

Soporte quiere contar solo incidencias pendientes del técnico conectado. David resuelve una y el contador no baja. Lee la fórmula de My Open Incidents. Resolved y Closed son estados distintos. ¿Cuál de los dos queda fuera?

Un FlowField calcula un valor mediante CalcFormula. El FlowFilter llamado User ID Filter aporta un criterio temporal. La clasificación automática SystemMetadata describe ambos campos. No identifica al técnico. En OnOpenPage busca si se fija ese filtro antes de CalcFields.

**Antes de reproducir** · En el vídeo, busca por qué se reformula la consulta. La guía de Privacy explica la clasificación del campo. Para saber qué filas cuenta, hay que leer AL.

- BRI-01 · 01:14 · ¿Basta con comparar los totales?
- BRI-01 · 01:38 · ¿Qué respalda la cita?

[Petición](ticket.md)

- [BRIIncidentCue.Table.al · L13–19](../../../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19)
- [BRIIncidentActivities.Page.al · L70–84](../../../app/src/Pages/BRIIncidentActivities.Page.al#L70-L84)
- [BRIIncidentCue.Table.al · L34–38](../../../app/src/DataModel/BRIIncidentCue.Table.al#L34-L38)
- [BRIIncidentStatus.Enum.al · L6–12](../../../app/src/DataModel/BRIIncidentStatus.Enum.al#L6-L12)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentList.Page.al · L66–71](../../../app/src/Pages/BRIIncidentList.Page.al#L66-L71)
- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRIIncidentActivities.Page.al · L22–27](../../../app/src/Pages/BRIIncidentActivities.Page.al#L22-L27)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-01.mp4) · [VTT](../../../recordings/BRI-01.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

La primera consulta no encuentra una regla que identifique al usuario efectivo. Al preguntar por DataClassification sí aparece una cita. La fórmula excluye Closed y Cancelled, de modo que Resolved supera la condición de estado. OnOpenPage no asigna explícitamente el filtro. Aún hay que comprobar la correspondencia entre usuario y técnico en dos sesiones.

</details>

## De la demo al ejercicio

La demo investigaba «Mis incidencias abiertas». Para averiguar qué registros entran leímos la fórmula. El artículo de Privacy respondía a otra pregunta, cómo se clasifican los campos calculados. Ahora vas a aplicar esa distinción a un segundo contador.

¿Serviría el artículo de Privacy para saber qué técnico ve David?

- A. Sí, porque el nombre del filtro es User ID Filter.
- B. Solo documenta la clasificación. Hay que comprobar el filtro efectivo.

## Tu ejercicio

Aplica la misma lectura a Unassigned Incidents. Para Soporte deben contar las incidencias sin técnico en New, In Progress, Pending Customer o Pending Internal. Trabaja solo con las cuatro filas de abajo. Cada una tiene un identificador ficticio.

| ID | Estado | Assigned To |
| --- | --- | --- |
| U1 | New | Vacío |
| U2 | Pending Internal | Vacío |
| U3 | New | T01 |
| U4 | Closed | Vacío |

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

1. Anota dos columnas por ID. Primero aplica el requisito de Soporte sin mirar AL. Luego aplica las dos condiciones de la fórmula.
2. Predice el total de cada columna y cita la línea que explica cada desacuerdo.
3. El contador solo muestra una cifra. Predice qué IDs deberían aparecer al pulsarlo y cómo compararías esa lista con las filas que calculaste.

**Entrega** · Cuatro predicciones justificadas, dos totales y una prueba de navegación pendiente.

**Para profundizar** · Dos usuarios obtienen el mismo total. ¿Cómo demostrarías con dos conjuntos de IDs diferentes que esa coincidencia no basta para deducir que falta el filtro?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] He evaluado estado y asignación por separado.
- [ ] He citado la condición que excluye una fila que Soporte necesita.
- [ ] Distingo una predicción de una lista observada en Business Central.

[Comparar con una solución](solution.md)

Has separado una regla documentada de una predicción sobre código existente. En Planning cambia el material. Encontrarás una propuesta escrita y tendrás que decidir si sus pruebas descubrirían un fallo.

[Siguiente · al-plan-guidance](../02-planning/README.md)
