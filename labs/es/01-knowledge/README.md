[Taller](../../../README.es.md) · [English](../../en/01-knowledge/README.md)

# BRI-01 · Cómo contrastar una respuesta de BCQuality con el código AL

En una revisión de AL surgen dos dudas sobre un contador de Business Central. ¿Hay que declarar cómo se clasifican sus datos? ¿Por qué sigue contando incidencias resueltas? Vas a comprobar hasta dónde llega la respuesta de al-knowledge y qué debes investigar en la fórmula.

## Cómo consultar una regla de AL con BCQuality

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

La skill al-knowledge busca una respuesta en los artículos de BCQuality y cita la regla que la respalda. Para saber si la regla se aplica a tu campo, comprueba cómo está declarado en AL. Para saber qué valor devuelve, tendrás que leer la fórmula.

**Pregunta concreta → Artículo y alcance → Respuesta con fuentes**

La skill recibe el texto exacto de tu pregunta como knowledge-query. Busca la regla, lee el artículo completo y devuelve una respuesta con sus fuentes. Si la colección no cubre la duda, conserva ese límite. La investigación del código empieza después, contigo.

## Por qué un FlowField puede contar incidencias ya resueltas

Barista es una extensión de Business Central para gestionar averías. David marca una incidencia como resuelta, pero el contador «Mis incidencias abiertas» sigue en tres. El contador es un FlowField, un campo que calcula su valor al consultarlo. Lee su fórmula en AL. ¿Qué estados admite y a qué técnico deben pertenecer las incidencias?

**Antes de reproducir** · El agente no encuentra una regla que explique qué técnico ve cada incidencia. Para comprobar qué sí puede contestar BCQuality, el ponente pregunta si el campo calculado necesita declarar DataClassification. Ahí aparece el artículo de Privacy. ¿Qué permite concluir esa cita?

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

Después de leer la respuesta, abre BRIIncidentCue y BRIIncidentActivities. Sigue el campo desde CalcFormula hasta OnOpenPage. Anota qué valor necesitaría User ID Filter para David y dónde podrías observarlo. La consulta del vídeo se reformuló. El prompt retoma la segunda pregunta y añade la revisión de los campos de origen.

<details><summary>Qué ocurrió en el ensayo</summary>

Un FlowField calcula el valor con CalcFormula. Un FlowFilter aporta un filtro temporal a la variable de registro. La plataforma clasifica ambos como SystemMetadata. Si la fórmula lee datos personales, revisa la clasificación del campo almacenado. Para explicar el recuento, sigue Assigned To hasta el código de técnico y comprueba el filtro efectivo antes de CalcFields.

La primera consulta no encuentra una regla que identifique al usuario efectivo. Al preguntar por DataClassification sí aparece una cita. La fórmula excluye Closed y Cancelled, de modo que Resolved supera la condición de estado. OnOpenPage no asigna explícitamente el filtro. Aún hay que comprobar la correspondencia entre usuario y técnico en dos sesiones.

</details>

## Cómo detectar un filtro incorrecto aunque el total coincida

Barista es una extensión de Business Central para gestionar averías. El equipo de soporte usa el contador «Incidencias sin asignar» para repartir el trabajo. Si falta una incidencia, puede quedarse sin atender. Vas a comparar tres filtros de AL y proponer una condición que cumpla el requisito de Soporte.

### Qué datos necesitas para validar el recuento

Imagina que hay siete incidencias sin asignar. El contador marca siete y al abrirlo aparecen siete filas. ¿Qué comparación detectaría que se ha incluido una incidencia equivocada?

- A. Comparar la cifra del contador con el número de filas de la lista.
- B. Comparar los identificadores de la lista con los que cumplen el requisito de Soporte.

### Tu ejercicio

Soporte pide contar las filas sin técnico en New, In Progress, Pending Customer o Pending Internal. Usa solo estas cinco filas y ningún filtro adicional. Primero anota los IDs que espera Soporte. Después contrasta la fórmula actual y dos propuestas.

| ID | Estado | Assigned To |
| --- | --- | --- |
| U1 | New | Vacío |
| U2 | Pending Internal | Vacío |
| U3 | New | T01 |
| U4 | Closed | Vacío |
| U5 | Resolved | Vacío |

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

**¿Qué filas entrarían en el contador?**

Opciones · U1 / U1, U2 / U1, U3 / U1, U2, U5

1. Fórmula actual de Unassigned Incidents, líneas 24 y 25.<br>
   Predicción y motivo · …
2. Propuesta A. Conservar solo la condición de estado New.<br>
   Predicción y motivo · …
3. Propuesta B. Exigir técnico vacío y copiar la condición de estado de My Open Incidents.<br>
   Predicción y motivo · …

1. Explica qué fila falta en la fórmula actual y por qué. Identifica el cambio que da la cifra correcta con los IDs equivocados.
2. Escribe una condición para Assigned To y otra para Status que cumplan el requisito.
3. Diseña la comprobación al pulsar el indicador. ¿Qué compararías si la lista muestra la cifra esperada?

**Entrega** · Entrega los IDs esperados, tu regla de selección y una prueba de navegación.

**Para profundizar** · En estas cinco filas, ¿qué diferencia hay entre admitir únicamente los cuatro estados acordados y excluir Closed, Cancelled y Resolved? ¿Y si mañana se añade On Hold?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] He evaluado estado y asignación por separado.
- [ ] He citado la condición que excluye una fila que Soporte necesita.
- [ ] Distingo una predicción de una lista observada en Business Central.

[Comparar con una solución](solution.md)

Has separado una regla documentada de una predicción sobre código existente. En Planning cambia el material. Encontrarás una propuesta escrita y tendrás que decidir si sus pruebas descubrirían un fallo.

[Siguiente · al-plan-guidance](../02-planning/README.md)
