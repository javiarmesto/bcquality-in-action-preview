# BRI-02 · Qué debe cambiar en el historial al aceptar o cancelar una nota

El plan permite escribir una nota desde una ficha de incidencia. Contrasta cada prueba con el historial original de las dos incidencias. Comprueba qué fila cambió, quién la escribió y en qué momento.

## Una solución posible

**¿Qué prueba cada resultado hipotético?**

1. **Faltan datos**. Podría haberse modificado otra nota. No conoces las claves, el autor ni los valores anteriores después del cambio.
2. **Incumple el requisito**. El historial ha cambiado aunque el número de filas y sus textos coincidan.
3. **Cumple lo pedido**. GetNextLineNo busca la última línea de I1 y suma 10000. La línea 10000 de I2 pertenece a otra clave.

| Acción sobre I1 | I1 | I2 | Total |
| --- | --- | --- | --- |
| Aceptar | Original + nueva | Original | 3 |
| Cancelar | Original | Original | 2 |
| Fallo al aceptar | Original | Original + nueva | 3 |

Solo Aceptar puede añadir una fila y solo en I1. Las originales deben conservar sus propiedades. La clave combina incidencia y línea. Una nota nueva en I2 también daría tres filas en total.

Dado el estado inicial, cuando Ana confirma «Falta una junta» en I1 y reabre ambas fichas, entonces I1 conserva su nota y contiene una nueva línea de tipo User con ese texto, Ana y una fecha y hora del intervalo de la prueba. I2 conserva su única fila original. Sin concurrencia, GetNextLineNo predice la clave (I1, 20000).

Dadas las mismas dos filas iniciales, cuando Ana cancela la edición en I1 y reabre ambas fichas, entonces ambas colecciones coinciden campo por campo con el punto de partida. SubPageLink permite verlas. La llamada a AddComment decide dónde se escribe. Ambas pruebas quedan pendientes.

## Para profundizar

Dos sesiones añaden una nota a I1. Ambas leen 10000 como última línea antes de insertar. ¿Qué pasaría si solo comprobaras el número final de filas? ¿Cómo probarías la colisión sin darla por demostrada?

Con ese orden, ambas calcularían la clave (I1, 20000). La clave primaria impide dos filas iguales. En una prueba controlada usa dos textos diferentes, registra éxito o error por sesión y contrasta cada confirmación con su fila. Comprueba si hay bloqueo, error o reintento. El fragmento por sí solo no demuestra qué orden permitirá el entorno.

Respuesta a la pregunta de control · **A**. SubPageLink filtra la vista. AddComment recibe la incidencia y pasa su número a InsertComment. Una captura de la ficha por sí sola no distingue una escritura equivocada de un filtro equivocado.

Evidencia · [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143) · [Testing](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

[Volver](README.md)
