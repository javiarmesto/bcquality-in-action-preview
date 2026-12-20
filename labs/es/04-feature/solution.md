# BRI-04 · Qué debe comprobar el servidor al aceptar un relevo o resolver una incidencia

David y Carmen abren la misma incidencia en sesiones distintas. Él intenta resolverla y ella aceptar el relevo. Compara los dos órdenes posibles y revisa quién queda a cargo y qué historial se conserva.

## Una solución posible

**¿Qué debería ocurrir con la segunda operación?**

1. **Rechazarla**. La resolución ya canceló el relevo. La pantalla de Carmen no representa el estado vigente.
2. **Rechazarla**. David ya no está a cargo. Hay que volver a comprobar la asignación también al resolver.
3. **Aceptar la operación**. Es la responsable actual. La aceptación previa debe quedar registrada.
4. **Falta decidir una regla**. Falta acordar si existe una excepción, qué permiso exige y qué rastro debe dejar.

| Acción | Incidencia | Relevo | Responsable |
| --- | --- | --- | --- |
| David solicita | In Progress | Pendiente | David |
| Carmen acepta primero | In Progress | Aceptado | Carmen |
| David resuelve primero | Resolved | Cancelado | David |
| Se rechaza la segunda acción obsoleta | Sin cambio | Sin cambio | Sin cambio |

Propuesta. Guardaría una solicitud con la incidencia, el responsable inicial, el destino, el estado, las identidades y las fechas. Al confirmar, dentro de una transacción corta, protegería y releería primero la incidencia y después la solicitud, siempre en ese orden. Validaría actor, estado y responsable antes de actualizar ambos registros y el historial. Si algo falla, se revierte el conjunto. No mantendría bloqueos mientras alguien lee el diálogo.

David resuelve primero. ResolveIncident llama a UpdateStatus. Esperamos un comentario Status Change y otro Resolution. La solicitud pasa a Cancelado en el diseño. La aceptación tardía de Carmen no añade Assignment.

Carmen acepta primero. La solicitud pasa a Aceptado y AssignIncident registra un único Assignment. David ya no puede resolver. No se añade Status Change ni Resolution. Si el relevo se ofrece a todo el turno y otro técnico también intenta aceptar, solo la primera aceptación válida debe tener efecto.

La política de resolución es un supuesto del ejercicio. Consultaría a Soporte quién puede intervenir si nadie responde. Estas pruebas describen el diseño propuesto.

## Para profundizar

Busca las acciones Resolve y ChangeStatus en la ficha 50913. Si solo modificas ResolveIncident, ¿qué recorrido podría dejar un relevo pendiente en una incidencia resuelta?

ChangeStatus permite elegir Resolved y llama directamente a UpdateStatus. Desde In Progress la transición es válida. Centraliza la condición en una operación común o redirige esa opción al flujo de resolución. Prueba ambas entradas y verifica también que haya resumen y un solo comentario de cada tipo previsto.

Respuesta a la pregunta de control · **B**. AssignIncident ya hace la primera comprobación. El diseño debe explicar cómo asociar al usuario autenticado con un técnico y qué hacer si falta el vínculo.

Evidencia · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/business-state-must-have-a-domain-owner.md)

[Volver](README.md)
