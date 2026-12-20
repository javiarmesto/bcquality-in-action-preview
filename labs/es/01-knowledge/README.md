[Taller](../../../README.es.md) · [English](../../en/01-knowledge/README.md)

# BRI-01 · ¿Qué cuenta «Mis incidencias abiertas»?

¿Por qué aparece un artículo sobre privacidad cuando preguntas por un contador?

## Consultar una regla

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

al-knowledge responde a una pregunta de desarrollo a partir de los artículos disponibles. Prueba a preguntar si un campo calculado necesita una clasificación de datos explícita. Luego abre la cita. ¿Te permite explicar también el valor que ve un usuario?

**Pregunta concreta → Artículo y alcance → Respuesta con fuentes**

La skill recibe el texto exacto de tu pregunta como knowledge-query. Busca la regla, lee el artículo completo y devuelve una respuesta con sus fuentes. Si la colección no cubre la duda, conserva ese límite. La investigación del código empieza después, contigo.

## Demostración guiada

En Barista, David acaba de resolver la avería de una cafetera. Soporte espera que desaparezca de «Mis incidencias abiertas». La cifra sigue igual. Antes de buscar un fallo en la página, lee las dos condiciones que usa My Open Incidents para contar una fila.

**Antes de reproducir** · Busca el momento en que cambia la pregunta. Antes de leer la respuesta, di qué dato necesitarías observar para identificar al técnico conectado.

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

## De la demo al ejercicio

Cambia de indicador. En «Incidencias sin asignar», Soporte quiere saber qué trabajo sigue esperando técnico. Una corrección puede dar la cifra esperada y seguir ocultando una incidencia urgente.

Dos sesiones muestran un total de 2 en My Open Incidents. ¿Qué comprobarías para saber si el filtro distingue a los técnicos?

- A. Recalcular el total tras actualizar ambas páginas.
- B. Comparar los códigos esperados, el filtro efectivo y los IDs incluidos.

## Tu ejercicio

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
