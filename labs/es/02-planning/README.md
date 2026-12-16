[Taller](../../../README.es.md) · [English](../../en/02-planning/README.md)

# BRI-02 · ¿Aprobarías este plan?

¿Cómo detectarías un fallo en un diálogo que aún no se ha programado?

## Revisar un plan

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

al-plan-guidance revisa un plan escrito antes de desarrollar. En esta versión está en vista previa. Compara cada requisito con una comprobación observable. Una restricción dice qué debe conservarse. Una prueba describe cómo descubrirías que se ha incumplido.

**Plan existente → Requisito y guías → Restricción y prueba**

## Demostración guiada

En Barista, Add Comment solo muestra un mensaje. Un desarrollador propone que el técnico pueda escribir una nota, guardarla con Aceptar o descartarla con Cancelar. El paso 4 es toda la prueba funcional que propone para este cambio.

El artículo de Testing recomienda comprobar el efecto de la acción. El ticket define el efecto que importa. SubPageLink filtra las notas que ves. AddComment recibe la incidencia en la que se escribe. Que el panel muestre las notas correctas no garantiza que la nueva se guarde en el sitio correcto.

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
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

El agente encuentra el enlace del panel y detecta que falta Cancelar. Advierte que el informe es parcial. Solo leyó parte de las instrucciones del arquitecto. El diálogo sigue en el plan. Guardar al cancelar es un posible defecto que la prueba dejaría pasar.

</details>

## De la demo al ejercicio

El paso 4 pide ver la nota después de confirmar. En AL hay dos recorridos distintos. SubPageLink relaciona el panel de comentarios con la ficha. AddComment recibe el registro en el que guardar la nota. Investiga qué puede fallar aunque el panel esté bien configurado.

¿Qué garantiza SubPageLink en la ficha?

- A. Qué comentarios se muestran al abrir la incidencia.
- B. Qué incidencia recibirá siempre la nueva nota.

## Tu ejercicio

Ahora hay dos incidencias del mismo cliente. Escribe «Falta una junta» en I1. El historial de I2 debe permanecer intacto. Empieza cada prueba con las dos filas ficticias de la tabla. Las dos son de tipo User y las horas corresponden al mismo día.

| Incidencia | Línea | Nota inicial | Autor | Hora |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Llamada | Ana | 09:00 |
| I2 | 10000 | Revisión | Luis | 09:05 |

1. Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?
2. Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.
3. Añade un paso 5 al plan. Comprueba Confirmar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?

**Entrega** · Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.

**Para profundizar** · Si al cancelar se borra una nota antigua y se inserta otra, el total no cambia. ¿Qué comparación de claves y valores lo detecta aunque se reutilice el número de línea?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Compruebo las dos incidencias por separado.
- [ ] Comparo contenido e identidad además del total.
- [ ] Distingo el enlace de lectura de la ruta de escritura.

[Comparar con una solución](solution.md)

Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.

[Siguiente · al-code-review](../03-review/README.md)
