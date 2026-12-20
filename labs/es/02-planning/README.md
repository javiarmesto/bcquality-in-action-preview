[Taller](../../../README.es.md) · [English](../../en/02-planning/README.md)

# BRI-02 · ¿Aprobarías el plan de Add Comment?

El desarrollador ha incluido una prueba funcional en el plan. ¿Qué necesitas para dar el visto bueno antes de escribir AL?

## Revisar un plan

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

al-plan-guidance analiza un plan de desarrollo existente. Lee la propuesta completa, busca las prácticas aplicables y señala riesgos y comprobaciones que faltan. En la versión del taller está en vista previa. Tú decides qué cambiar en el plan.

**Plan existente → Requisito y guías → Restricción y prueba**

Entrega el plan completo como development-plan. La carpeta de la aplicación permite distinguir lo que ya existe de lo que se propone. En el informe, busca una restricción que puedas convertir en prueba. Si una regla trata de pruebas automatizadas y el plan propone una prueba manual, explica qué principio puedes trasladar.

## Demostración guiada

En la ficha de Barista, Add Comment muestra un mensaje. Un técnico quiere dejar una nota durante la llamada y poder descartarla si se equivoca. El plan explica cómo guardar la nota con Aceptar. El ticket también pide poder cancelar. Lee el paso 4, la única prueba funcional prevista.

**Antes de reproducir** · Fíjate en dos preguntas distintas. ¿Qué hace ya la ficha? ¿Qué comportamiento se le ha olvidado probar al autor del plan?

- BRI-02 · 01:20 · ¿Qué acción falta en el paso 4?
- BRI-02 · 01:26 · ¿Qué limitación declara el agente?

[1 · Plan](plan.md) → [Petición](ticket.md)

- [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143)
- [BRIIncidentCard.Page.al · L207–226](../../../app/src/Pages/BRIIncidentCard.Page.al#L207-L226)
- [BRIIncidentManagement.Codeunit.al · L52–55](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L52-L55)
- [BRIIncidentComment.Table.al · L43–43](../../../app/src/DataModel/BRIIncidentComment.Table.al#L43-L43)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [BRIIncidentComment.Table.al · L46–50](../../../app/src/DataModel/BRIIncidentComment.Table.al#L46-L50)
- [BRIIncidentManagement.Codeunit.al · L75–83](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L75-L83)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

Lee el paso 4 de nuevo. Busca una implementación que pase la prueba e incumpla el ticket. Si usas ALDC, comprueba en el registro qué instrucciones leyó el arquitecto antes de valorar su informe.

<details><summary>Qué ocurrió en el ensayo</summary>

El artículo de Testing habla de pruebas automatizadas. Un handler simula una interacción con la interfaz. Que se ejecute demuestra que hubo interacción. Para saber si la acción guardó una nota hay que inspeccionar el historial. En nuestra prueba manual aplicamos ese mismo criterio. El comportamiento de Cancelar viene del ticket.

El agente encuentra el enlace del panel y detecta que falta Cancelar. Advierte que el informe es parcial. Solo leyó parte de las instrucciones del arquitecto. El diálogo sigue en el plan. Guardar al cancelar es un posible defecto que la prueba dejaría pasar.

</details>

## De la demo al ejercicio

En el plan de Add Comment, el paso 4 pide ver la nota después de aceptar. En AL hay dos recorridos distintos. SubPageLink relaciona el panel de comentarios con la ficha. AddComment recibe el registro en el que guardar la nota. Investiga qué puede fallar aunque el panel esté bien configurado.

Al reabrir la ficha ves la nueva nota. ¿Qué evidencia separaría un fallo del panel de un error al guardar?

- A. Comparar las filas persistidas por clave con las que muestra el panel.
- B. Actualizar la ficha y comprobar si la nota aparece dos veces.

## Tu ejercicio

Ana escribe «Falta una junta» en I1 a las 10:00. I2 es otra incidencia del mismo cliente. Al aceptar se debe añadir una sola nota de tipo User a I1. Al cancelar, ambas deben quedar intactas. En cada ensayo parte de estas dos notas de tipo User del mismo día, sin otras sesiones activas.

| Incidencia | Línea | Nota inicial | Autor | Hora |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Llamada | Ana | 09:00 |
| I2 | 10000 | Revisión | Luis | 09:05 |

**¿Qué prueba cada resultado hipotético?**

Opciones · Cumple lo pedido / Incumple el requisito / Faltan datos

1. Aceptar. Ves el texto nuevo en I1 y hay tres filas en total. Solo dispones de esa información.<br>
   Predicción y motivo · …
2. Cancelar. Se conservan las dos claves y los textos. La hora de I1 ahora es 10:00.<br>
   Predicción y motivo · …
3. Aceptar. Siguen intactas ambas filas. Solo se añade (I1, 20000), tipo User, texto solicitado, Ana, 10:00. Al reabrir, cada ficha muestra sus filas.<br>
   Predicción y motivo · …

1. Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?
2. Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.
3. Añade un paso 5 al plan. Comprueba Aceptar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?

**Entrega** · Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.

**Para profundizar** · Dos sesiones añaden una nota a I1. Ambas leen 10000 como última línea antes de insertar. ¿Qué pasaría si solo comprobaras el número final de filas? ¿Cómo probarías la colisión sin darla por demostrada?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Compruebo las dos incidencias por separado.
- [ ] Comparo contenido e identidad además del total.
- [ ] Distingo el enlace de lectura de la ruta de escritura.

[Comparar con una solución](solution.md)

Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.

[Siguiente · al-code-review](../03-review/README.md)
