# BRI-01 · Por qué dos filtros de AL pueden dar el mismo total

El equipo de soporte quiere ver las incidencias que siguen pendientes y aún no tienen técnico. Compara los identificadores que devuelve cada filtro. Esa comparación permite detectar una incidencia que falta aunque la cifra parezca correcta.

## Una solución posible

**¿Qué filas entrarían en el contador?**

1. **U1**. U2 y U5 están libres, pero el estado exigido es New. U3 tiene técnico.
2. **U1, U3**. Al eliminar la condición sobre Assigned To entra U3. El total coincide con el de Soporte por casualidad.
3. **U1, U2, U5**. La exclusión de Closed y Cancelled deja pasar U5. Soporte ya no considera pendiente una incidencia Resolved.

| ID | Soporte | AL | Motivo |
| --- | --- | --- | --- |
| U1 | Sí | Sí | New sin técnico |
| U2 | Sí | No | Pending Internal no es New |
| U3 | No | No | T01 asignado |
| U4 | No | No | Closed |
| U5 | No | No | Resolved |

Soporte espera U1 y U2 (2). La fórmula predice solo U1 (1). En BRIIncidentCue.Table.al, L24 exige Assigned To vacío y L25 limita el estado a New. U2 falla por estado, U3 por técnico y tanto U4 como U5 por estado. La guía de Privacy no decide qué estados debería incluir Soporte.

Exigiría Assigned To vacío y uno de los cuatro estados acordados. Con las cinco filas aisladas, abriría el indicador y compararía sus filtros y los IDs de la lista con {U1, U2}. La propuesta A devuelve {U1, U3}. Ambas cifras son 2. DrillDownPageId identifica la página, pero hay que comprobar los filtros que recibe.

## Para profundizar

En estas cinco filas, ¿qué diferencia hay entre admitir únicamente los cuatro estados acordados y excluir Closed, Cancelled y Resolved? ¿Y si mañana se añade On Hold?

Ambas condiciones dan el mismo resultado hoy. La lista de exclusión admitiría On Hold automáticamente. Añade U6 sin técnico con ese estado hipotético y acuerda con Soporte si debe contar antes de cambiar la regla.

Respuesta a la pregunta de control · **B**. El contador y la lista podrían compartir el mismo filtro equivocado. Calcula por separado qué filas deben entrar según el estado y la asignación. Después contrasta sus identificadores.

Evidencia · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Volver](README.md)
