# BRI-03 · Cómo compartir una credencial entre usuarios de una sola empresa

Una persona configura la clave de API de una empresa y otra la necesita en segundo plano. Verifica qué ámbitos permiten esa lectura sin que la clave esté disponible en la otra empresa.

## Una solución posible

**¿Dónde encontraría Luis el valor que Ana guardó en A?**

1. **En ninguna**. Incluso en A, Luis consulta su propio espacio de usuario. Ana escribió en el suyo.
2. **En A y B**. La misma clave lógica se resuelve en todo el módulo. B podría recibir la configuración de A.
3. **Solo en A**. La empresa delimita el valor. Al cambiar la identidad dentro de A se conserva el ámbito. En B falta configuración.

| Ámbito | Luis en A | Luis en B | Decisión |
| --- | --- | --- | --- |
| CompanyAndUser | Falta | Falta | Falla en A |
| Module | Valor A | Valor A | Mezcla empresas |
| Company | Valor A | Falta | Cumple |

Pediría cambios en BRISalesSetupExt.TableExt.al, línea 11 propuesta, campo 50901. Ocultar el control afecta a la interfaz y CustomerContent clasifica el dato. El artículo de Security recomienda IsolatedStorage para credenciales. Con rotación independiente y lectura por otra identidad usaría DataScope::Company. Restringiría la operación de rotación a personal autorizado.

Prueba propuesta. Con A configurada y B vacía, Luis debe recuperar el valor ficticio esperado en A y detectar la falta de configuración en B. Tras configurar B y rotar A, comprobar internamente que A devuelve el valor nuevo y B conserva el suyo. Registrar solo el resultado de cada comparación. No se ha ejecutado ningún envío.

## Para profundizar

El proveedor ofrece una cuenta común para A y B. Mañana se añade una empresa C sin contrato. ¿Qué prueba impediría elegir Module por comodidad?

Ejecuta la misma operación desde C. Debe rechazarse antes de usar la credencial. Module por sí solo no distingue C de A o B. Define la autorización de las empresas y verifica también quién puede rotar la credencial común.

Respuesta a la pregunta de control · **B**. Una tabla por empresa separa registros. Aún hay que justificar cómo se almacena una credencial y qué identidad puede recuperarla.

Evidencia · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Volver](README.md)
