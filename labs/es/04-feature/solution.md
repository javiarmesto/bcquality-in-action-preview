# BRI-04 · ¿Quién se hace cargo de la llamada?

## Una solución posible

| Inicio | Acción y condición | Relevo resultante | Responsable |
| --- | --- | --- | --- |
| Sin solicitud | David pide relevo | Pendiente | David |
| Pendiente | Aceptación válida | Aceptado | Carmen |
| Pendiente | David resuelve | Cancelado | David al cierre |
| Cancelado | Aceptación tardía | Cancelado | Sin cambio |
| Pendiente | Se agota el plazo | Escalado | David hasta sustitución |

Política propuesta. La solicitud conserva a David como responsable y registra quién pide el cambio. Al confirmar, el servidor debe validar conjuntamente el estado vigente, la identidad y los permisos. Una segunda sesión no puede confirmar la misma transición.

Prueba 1. David resuelve primero. El relevo queda cancelado y se conserva la resolución. La aceptación tardía de Carmen informa del cambio. No reasigna ni crea un comentario de aceptación.

Prueba 2. Carmen acepta primero. Se registra una aceptación y un cambio de técnico. En esta propuesta solo quien está a cargo puede resolver. Al releer la incidencia, el servidor rechaza la resolución de David y conserva la asignación a Carmen. Soporte debe confirmar esa política y el plazo para escalar un relevo sin respuesta.

## Para profundizar

¿Podría alguien eludir tu regla usando la acción de reasignación que ya existe? Explica dónde aplicarías la misma política y cómo probarías las dos rutas.

Centraliza la condición en la lógica de negocio que autoriza el cambio. Intenta reasignar desde la acción existente con una petición pendiente y verifica que se aplique la misma decisión, o una excepción autorizada que deje rastro.

Respuesta a la pregunta de control · **B**. Validar al técnico de destino y autorizar al usuario conectado son comprobaciones distintas. En B también hay que impedir una segunda aceptación.

Evidencia · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

[Volver](README.md)
