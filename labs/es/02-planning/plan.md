# BRI-02 · Propuesta de implementación de Add Comment

Borrador para revisar antes de desarrollar. Partimos de la ficha 50913 de una incidencia que ya existe.

1. Sustituir el mensaje de la acción AddComment de la ficha por una ventana de entrada. El técnico podrá escribir una nota de hasta 2.048 caracteres y confirmar con Aceptar.
2. Al aceptar, entregar el registro actual y el texto a BRI Incident Management.AddComment. Mantener el formato que ya usa la tabla de comentarios para identificar al autor y la fecha.
3. Actualizar la ficha al volver del diálogo para que aparezca la nota en el panel Comments. Conservar su vínculo con el número de incidencia.
4. Compilar la extensión. En una empresa de pruebas, abrir «Grinder not working» con el usuario del taller, escribir «El cliente espera el repuesto» y confirmar. Comprobar que la nota aparece en la ficha y sigue ahí después de volver a abrirla.

Consideraremos terminado el cambio cuando un técnico pueda registrar la llamada sin salir de la ficha.
