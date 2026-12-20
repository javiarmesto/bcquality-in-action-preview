# BRI-02 · Cómo probar que una nota se guarda en la incidencia correcta

al-plan-guidance

Barista gestiona incidencias de servicio técnico en Business Central. Se quiere añadir una nota desde la ficha de cada incidencia. El plan comprueba que la nota se ve al reabrir la ficha. Para saber si se guardó donde corresponde, vas a comparar lo que muestra el panel con las filas que se escriben en la tabla de comentarios.

Ana escribe «Falta una junta» en I1 a las 10:00. I2 es otra incidencia del mismo cliente. Al aceptar se debe añadir una sola nota de tipo User a I1. Al cancelar, ambas deben quedar intactas. En cada ensayo parte de estas dos notas de tipo User del mismo día, sin otras sesiones activas.

Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.

| Incidencia | Línea | Nota inicial | Autor | Hora |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Llamada | Ana | 09:00 |
| I2 | 10000 | Revisión | Luis | 09:05 |

Material para consultar · [BRI-02](README.md)

**¿Qué prueba cada resultado hipotético?**

Opciones · Cumple lo pedido / Incumple el requisito / Faltan datos

1. Aceptar. Ves el texto nuevo en I1 y hay tres filas en total. Solo dispones de esa información.<br>
   Predicción y motivo · …
2. Cancelar. Se conservan las dos claves y los textos. La hora de I1 ahora es 10:00.<br>
   Predicción y motivo · …
3. Aceptar. Siguen intactas ambas filas. Solo se añade (I1, 20000), tipo User, texto solicitado, Ana, 10:00. Al reabrir, cada ficha muestra sus filas.<br>
   Predicción y motivo · …

## 1. Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?

…

## 2. Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.

…

## 3. Añade un paso 5 al plan. Comprueba Aceptar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?

…

Ampliación opcional · Dos sesiones añaden una nota a I1. Ambas leen 10000 como última línea antes de insertar. ¿Qué pasaría si solo comprobaras el número final de filas? ¿Cómo probarías la colisión sin darla por demostrada?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Compruebo las dos incidencias por separado.
- [ ] Comparo contenido e identidad además del total.
- [ ] Distingo el enlace de lectura de la ruta de escritura.
