# BRI-02 · ¿Aprobarías este plan?

El paso 4 pide ver la nota después de confirmar. En AL hay dos recorridos distintos. SubPageLink relaciona el panel de comentarios con la ficha. AddComment recibe el registro en el que guardar la nota. Investiga qué puede fallar aunque el panel esté bien configurado.

Ahora hay dos incidencias del mismo cliente. Escribe «Falta una junta» en I1. El historial de I2 debe permanecer intacto. Empieza cada prueba con las dos filas ficticias de la tabla. Las dos son de tipo User y las horas corresponden al mismo día.

Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.

| Incidencia | Línea | Nota inicial | Autor | Hora |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Llamada | Ana | 09:00 |
| I2 | 10000 | Revisión | Luis | 09:05 |

## 1. Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?

…

## 2. Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.

…

## 3. Añade un paso 5 al plan. Comprueba Confirmar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?

…

Ampliación opcional · Si al cancelar se borra una nota antigua y se inserta otra, el total no cambia. ¿Qué comparación de claves y valores lo detecta aunque se reutilice el número de línea?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Compruebo las dos incidencias por separado.
- [ ] Comparo contenido e identidad además del total.
- [ ] Distingo el enlace de lectura de la ruta de escritura.
