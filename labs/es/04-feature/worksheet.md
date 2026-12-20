# BRI-04 · Cómo evitar conflictos al actualizar una incidencia desde dos sesiones

al-feature-design

En Barista, una extensión para gestionar averías, David pide a otro técnico que se haga cargo de una incidencia. Mientras Carmen tiene abierta la solicitud, David resuelve la avería. ¿Qué debe comprobar el servidor cuando Carmen pulsa Aceptar en una pantalla que aún muestra la incidencia abierta?

Parte de una incidencia In Progress asignada a David, con un relevo pendiente que Carmen está autorizada a aceptar. Para este ejercicio Soporte propone dos reglas. Solo quien está a cargo puede resolver y resolver cancela cualquier relevo pendiente. David tiene un resumen de resolución válido. Ambos abrieron la ficha antes del primer cambio. Reinicia el caso en cada ensayo.

Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.

Material para consultar · [BRI-04](README.md)

**¿Qué debería ocurrir con la segunda operación?**

Opciones · Aceptar la operación / Rechazarla / Falta decidir una regla

1. David resuelve con ResolveIncident. Carmen intenta aceptar desde la ficha antigua.<br>
   Predicción y motivo · …
2. Carmen acepta. Después David intenta resolver desde su ficha antigua.<br>
   Predicción y motivo · …
3. Carmen acepta y a continuación ella misma resuelve con un resumen válido.<br>
   Predicción y motivo · …
4. Nadie responde y vence el plazo de guardia. Un supervisor intenta forzar la reasignación.<br>
   Predicción y motivo · …

## 1. Separa estado de incidencia y estado de relevo. Dibuja las transiciones con actor, condición, responsable y rastro que queda.

…

## 2. Invierte el orden de aceptación y resolución. Indica qué releer y cómo evitar que dos sesiones confirmen basándose en el mismo estado anterior.

…

## 3. Escribe dos pruebas. Predice los tipos de comentario de cada una siguiendo AssignIncident, ResolveIncident y UpdateStatus. Deja una decisión abierta a Soporte.

…

Ampliación opcional · Busca las acciones Resolve y ChangeStatus en la ficha 50913. Si solo modificas ResolveIncident, ¿qué recorrido podría dejar un relevo pendiente en una incidencia resuelta?

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Distingo asignar de aceptar.
- [ ] Incluyo una decisión del servidor ante una pantalla obsoleta.
- [ ] Separo mi política propuesta de lo que hace Barista hoy.
