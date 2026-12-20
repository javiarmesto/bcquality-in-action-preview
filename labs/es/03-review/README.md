[Taller](../../../README.es.md) · [English](../../en/03-review/README.md)

# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

El asistente pide bloquear una propuesta de cambio. ¿Cómo decidirías si tiene razón?

## Revisar el código

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

al-code-review contrasta un cambio en AL con las prácticas aplicables. Una pull request (PR) propone integrar código. Su diff muestra qué líneas añade o elimina. Para defender un hallazgo, identifica la línea, explica el efecto y comprueba la regla citada.

**Diff de la PR → Línea y regla aplicable → Hallazgo que puedes verificar**

Delimita el encargo. Con pr-diff entregas el cambio concreto. Con file-path o folder-path pides revisar un archivo o una carpeta. Si el agente infiere algo de una tabla que no está en el diff, pídele la definición de esa tabla y la versión de sus símbolos antes de aceptar esa parte del informe.

## Demostración guiada

Barista necesita enviar incidencias a un proveedor. Esta propuesta de cambio (PR) guardaría su clave de API en la configuración de ventas. El envío aún no existe. Estas cinco líneas son todo el cambio. ¿Qué puedes demostrar al leerlas?

**Antes de reproducir** · En la grabación, separa dos afirmaciones del agente. Cuestiona el lugar donde se guardaría la clave y afirma que todas las empresas verían el mismo dato. ¿Qué evidencia necesita cada una?

- BRI-03 · 00:35 · ¿Qué prueba que la tabla es global?
- BRI-03 · 00:49 · ¿Quién aporta la evidencia?
- BRI-03 · 00:56 · ¿Cambiarías el dictamen?

[Petición](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

Comprueba por separado la recomendación de almacenamiento y el alcance por empresa. La ficha de evidencia de esta demo resume los símbolos de la tabla 311. El paquete de símbolos no se distribuye con el taller.

<details><summary>Qué ocurrió en el ensayo</summary>

BRISalesSetupExt amplía la tabla 311. En los símbolos consultados de Base Application 29.0.54011.55644, Sales & Receivables Setup omite DataPerCompany. El valor predeterminado es true. Sus filas se separan por empresa. Eso corrige una afirmación del agente. Sigue en pie la recomendación de Security de usar IsolatedStorage para credenciales. CustomerContent clasifica el dato.

[DataScope](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/datascope/datascope-option) · [DataPerCompany](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/properties/devenv-datapercompany-property) · [IsolatedStorage](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-isolated-storage)

El agente acierta al cuestionar el campo y se equivoca al llamar global a la tabla. El ponente aporta los símbolos de BC 29. El agente rectifica. Cambia la explicación de a quién afectaría el riesgo. Sigue siendo necesario revisar dónde se guarda la clave.

</details>

## De la demo al ejercicio

Esta PR propone guardar la clave de API del proveedor en un campo Text[250]. El autor sugiere ocultar el control de la página y mantener CustomerContent. El agente cuestiona el almacenamiento y dice que la tabla comparte filas entre empresas. Los símbolos de BC 29 contradicen esa última afirmación.

Si eliminamos del informe la afirmación «la tabla es global», ¿qué cambia en la revisión?

- A. Podemos aceptar el campo si cada empresa tiene una cuenta.
- B. Cambia la explicación del alcance. Se mantiene la objeción al campo.

## Tu ejercicio

Nueva información para el ejercicio. A y B rotan sus claves por separado. Ana configura solo A. La tarea en segundo plano de Job Queue se ejecuta como Luis y debe poder leer la configuración de su empresa. Compara tres diseños de IsolatedStorage en el mismo módulo, con la misma clave lógica y un valor ficticio. Supón que ambos usuarios tienen permiso para ejecutar la prueba y que cada diseño parte de un almacén vacío.

| DataScope | Qué separa dentro del módulo |
| --- | --- |
| Company | Empresa |
| CompanyAndUser | Empresa y usuario |
| Module | Ni empresa ni usuario |

**¿Dónde encontraría Luis el valor que Ana guardó en A?**

Opciones · Solo en A / En A y B / En ninguna

1. Escritura y lectura con CompanyAndUser.<br>
   Predicción y motivo · …
2. Escritura y lectura con Module.<br>
   Predicción y motivo · …
3. Escritura y lectura con Company.<br>
   Predicción y motivo · …

1. Localiza el campo en la línea 11 propuesta. Responde a quien ofrece ocultar el control y mantener CustomerContent.
2. Elige un ámbito con los nuevos requisitos. Explica qué romperían las otras dos opciones. Separa el ámbito de los permisos para rotar la clave.
3. Diseña la prueba sin imprimir valores ni llamar al proveedor. Empieza sin clave en B. Después configura B, rota A y verifica ambas lecturas en segundo plano.

**Entrega** · Redacta un comentario de PR de hasta 100 palabras con decisión, ubicación, regla y alternativa. Añade la prueba por separado.

**Para profundizar** · El proveedor ofrece una cuenta común para A y B. Mañana se añade una empresa C sin contrato. ¿Qué prueba impediría elegir Module por comodidad?

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Identifico el campo y el riesgo sin afirmar que hubo una filtración.
- [ ] Distingo clasificación, almacenamiento y ámbito.
- [ ] La prueba comprueba qué recupera el proceso sin mostrar secretos.

[Comparar con una solución](solution.md)

Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.

[Siguiente · al-feature-design](../04-feature/README.md)
