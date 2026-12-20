# BRI-01 · Cómo detectar un filtro incorrecto aunque el total coincida

al-knowledge

Barista es una extensión de Business Central para gestionar averías. El equipo de soporte usa el contador «Incidencias sin asignar» para repartir el trabajo. Si falta una incidencia, puede quedarse sin atender. Vas a comparar tres filtros de AL y proponer una condición que cumpla el requisito de Soporte.

Soporte pide contar las filas sin técnico en New, In Progress, Pending Customer o Pending Internal. Usa solo estas cinco filas y ningún filtro adicional. Primero anota los IDs que espera Soporte. Después contrasta la fórmula actual y dos propuestas.

Entrega los IDs esperados, tu regla de selección y una prueba de navegación.

| ID | Estado | Assigned To |
| --- | --- | --- |
| U1 | New | Vacío |
| U2 | Pending Internal | Vacío |
| U3 | New | T01 |
| U4 | Closed | Vacío |
| U5 | Resolved | Vacío |

Material para consultar · [BRI-01](README.md)

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

**¿Qué filas entrarían en el contador?**

Opciones · U1 / U1, U2 / U1, U3 / U1, U2, U5

1. Fórmula actual de Unassigned Incidents, líneas 24 y 25.<br>
   Predicción y motivo · …
2. Propuesta A. Conservar solo la condición de estado New.<br>
   Predicción y motivo · …
3. Propuesta B. Exigir técnico vacío y copiar la condición de estado de My Open Incidents.<br>
   Predicción y motivo · …

## 1. Explica qué fila falta en la fórmula actual y por qué. Identifica el cambio que da la cifra correcta con los IDs equivocados.

…

## 2. Escribe una condición para Assigned To y otra para Status que cumplan el requisito.

…

## 3. Diseña la comprobación al pulsar el indicador. ¿Qué compararías si la lista muestra la cifra esperada?

…

Ampliación opcional · En estas cinco filas, ¿qué diferencia hay entre admitir únicamente los cuatro estados acordados y excluir Closed, Cancelled y Resolved? ¿Y si mañana se añade On Hold?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] He evaluado estado y asignación por separado.
- [ ] He citado la condición que excluye una fila que Soporte necesita.
- [ ] Distingo una predicción de una lista observada en Business Central.
