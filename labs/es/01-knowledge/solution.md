# BRI-01 · ¿Qué cuenta «Mis incidencias abiertas»?

## Una solución posible

| ID | Soporte | AL | Motivo |
| --- | --- | --- | --- |
| U1 | Sí | Sí | New sin técnico |
| U2 | Sí | No | Pending Internal no es New |
| U3 | No | No | T01 asignado |
| U4 | No | No | Closed |

Soporte espera U1 y U2 (2). La fórmula predice solo U1 (1). En BRIIncidentCue.Table.al, L24 exige Assigned To vacío y L25 limita el estado a New. U2 falla por estado, U3 por técnico y U4 por estado. La guía de Privacy no decide qué estados debería incluir Soporte.

Con las cuatro filas aisladas, abriría el indicador y anotaría la cifra, los filtros y los IDs de la lista. Compararía la lista primero con {U1} y luego con {U1, U2}. DrillDownPageId identifica la página de destino. Falta comprobar sus filtros al abrirla.

## Para profundizar

Dos usuarios obtienen el mismo total. ¿Cómo demostrarías con dos conjuntos de IDs diferentes que esa coincidencia no basta para deducir que falta el filtro?

Dos listas con {U1, U2} y {U3, U4} tienen el mismo total. Las cifras no demuestran que los filtros sean iguales. Registra el código de técnico esperado para cada usuario y compara las filas devueltas con esa predicción.

Respuesta a la pregunta de control · **B**. El nombre de un campo no lo rellena. Assigned To guarda un código de técnico. Compara los identificadores, además de las cifras, en dos sesiones.

Evidencia · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Volver](README.md)
