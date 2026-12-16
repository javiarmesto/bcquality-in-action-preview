# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

## Una solución posible

| Afirmación | Evidencia | Estado |
| --- | --- | --- |
| Se propone Text[250] | Diff, campo 50901 | Comprobable |
| La tabla es global | Símbolos y valor predeterminado | Refutada |
| Comparten una cuenta | Contrato del proveedor | Pendiente |

Comentario de PR. Solicito cambios en BRISalesSetupExt.TableExt.al, línea 11 propuesta, campo 50901. Ocultar el control no protege el dato almacenado. CustomerContent lo clasifica. Según el artículo de Security sobre secretos, usaría IsolatedStorage en lugar de Text[250]. ¿Cada empresa rota su clave por separado o comparten la cuenta? Confirmemos eso antes de elegir el ámbito.

Prueba propuesta. Con cuentas separadas, prepara valores ficticios distintos en A y B. Ejecuta la lectura de fondo bajo la identidad prevista en ambas empresas y compara internamente con su valor esperado. Retira el de A en los datos de prueba. A debe informar de que falta configuración y B seguir igual. Registra solo éxito o fallo.

Si la cuenta es común, acuerda qué empresas están autorizadas y verifica el alcance de la rotación. La tabla por empresa no impone una política al proveedor. No se ha ejecutado ningún envío.

## Para profundizar

El administrador rota la clave y la cola se ejecuta con otra identidad. ¿Qué fallaría si el almacenamiento estuviera ligado solo al usuario que la introdujo?

La tarea de fondo podría no encontrar el valor del administrador. Prueba captura, lectura y rotación con identidades distintas, manteniendo el ámbito acordado y verificando también un acceso que debería fallar.

Respuesta a la pregunta de control · **B**. La propiedad de la tabla describe cómo se separan sus filas. El contrato con el proveedor determina el alcance que debe tener el secreto.

Evidencia · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Volver](README.md)
