# BRI-04 · ¿Quién se hace cargo de la llamada?

Barista permite reasignar una incidencia al instante. El nuevo requisito separa pedir un relevo de aceptarlo. Da igual si la petición se ofrece solo a Carmen o a todo el turno. En este ejercicio ella puede aceptarla siempre que siga pendiente.

Usa un caso válido para las dos variantes. David está a cargo y Carmen está autorizada. Ella abre la petición pendiente. Antes de que pulse Aceptar, David resuelve la incidencia. La pantalla de Carmen todavía muestra la petición abierta. ¿Qué debe ocurrir al confirmar?

Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.

## 1. Separa los estados de la incidencia y del relevo. Para cada transición indica la acción, la condición y el responsable. Incluye qué pasa si nadie acepta.

…

## 2. Compara dos órdenes. Primero se confirma la resolución y luego la aceptación. Después parte del mismo estado inicial e invierte el orden. ¿Qué datos necesita releer el servidor en cada caso?

…

## 3. Escribe dos pruebas con el historial esperado y una pregunta para Soporte. Distingue tu política de lo que ya hace Barista.

…

Ampliación opcional · ¿Podría alguien eludir tu regla usando la acción de reasignación que ya existe? Explica dónde aplicarías la misma política y cómo probarías las dos rutas.

## Fuente, línea y límites

Artículo y sección ·

Archivo AL y línea ·

Lo que falta comprobar ·

- [ ] Distingo asignar de aceptar.
- [ ] Incluyo una decisión del servidor ante una pantalla obsoleta.
- [ ] Separo mi política propuesta de lo que hace Barista hoy.
