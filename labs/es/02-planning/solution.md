# BRI-02 · ¿Aprobarías este plan?

## Una solución posible

| Acción sobre I1 | I1 | I2 | Total |
| --- | --- | --- | --- |
| Aceptar | Original + nueva | Original | 3 |
| Cancelar | Original | Original | 2 |
| Fallo al aceptar | Original | Original + nueva | 3 |

Restricción. Solo Confirmar puede añadir una fila y solo en I1. Las dos filas existentes deben conservar todas sus propiedades. La clave combina incidencia y línea. Una nota nueva en I2 también daría tres filas en total.

Dado el estado inicial, cuando Ana confirma «Falta una junta» en I1 y reabre ambas fichas, entonces I1 conserva su nota y contiene una nueva línea de tipo User con ese texto, Ana y una fecha y hora del intervalo de la prueba. I2 conserva su única fila original.

Dadas las mismas dos filas iniciales, cuando Ana cancela la edición en I1 y reabre ambas fichas, entonces ambas colecciones coinciden campo por campo con el punto de partida. SubPageLink permite verlas. La llamada a AddComment decide dónde se escribe. Ambas pruebas quedan pendientes.

## Para profundizar

Si al cancelar se borra una nota antigua y se inserta otra, el total no cambia. ¿Qué comparación de claves y valores lo detecta aunque se reutilice el número de línea?

Conserva una copia de cada fila por su clave compuesta y compara todos los valores. Si necesitas detectar un borrado seguido de una reinserción idéntica, comprueba también la identidad de sistema del registro o registra las operaciones durante la prueba.

Respuesta a la pregunta de control · **A**. El panel filtra por Incident No. Para comprobar la escritura sigue el registro que se entrega a AddComment.

Evidencia · [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143) · [Testing](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

[Volver](README.md)
